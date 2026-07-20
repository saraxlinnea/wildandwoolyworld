// Geographic projection for the Places map (d3 v7+).
// Layers: ocean → inland tan → bay water → coast land → labels/pins

var MapProject = (function () {
  const FIT_W = 720;
  const FIT_H = 1280;
  const FIT_PAD = { top: 28, right: 12, bottom: 40, left: 10 };

  const INLAND_WEST = -122.22;
  const INLAND_EAST = -121.82;
  const PIN_MARGIN = { west: 0.12, east: 0.04, south: 0.08, north: 0.08 };

  let projection = null;
  let pathGen = null;
  let landPath = '';
  let inlandPath = '';
  let bayPath = '';
  let mapLabels = [];
  let scaleBar = null;
  let northArrow = null;
  let viewBox = '0 0 720 1280';
  let oceanRect = { x: 0, y: 0, w: 720, h: 1280 };
  let viewCenterX = 360;
  let coastGeo = null;
  let inlandGeo = null;
  let bayGeo = null;
  let ready = false;

  function largestPolygon(feature) {
    if (feature.geometry.type === 'Polygon') return feature;
    if (feature.geometry.type !== 'MultiPolygon') return feature;
    var best = null;
    var bestArea = -1;
    feature.geometry.coordinates.forEach(function (coords) {
      var f = { type: 'Feature', geometry: { type: 'Polygon', coordinates: coords } };
      var area = d3.geoArea(f);
      if (area > bestArea) {
        bestArea = area;
        best = f;
      }
    });
    return best || feature;
  }

  function ringIsLocal(polyCoords) {
    var f = { type: 'Feature', geometry: { type: 'Polygon', coordinates: polyCoords } };
    var b = d3.geoBounds(f);
    return (b[1][0] - b[0][0]) < 8 && (b[1][1] - b[0][1]) < 8 && (b[1][0] - b[0][0]) > 0.001;
  }

  function sanitizeLandFeature(feature) {
    if (!feature || !feature.geometry) return feature;
    if (feature.geometry.type === 'MultiPolygon') {
      var coords = feature.geometry.coordinates.filter(ringIsLocal);
      return { type: 'Feature', properties: feature.properties, geometry: { type: 'MultiPolygon', coordinates: coords } };
    }
    return ringIsLocal(feature.geometry.coordinates) ? feature : null;
  }

  function mergeBounds(a, b) {
    return [
      [Math.min(a[0][0], b[0][0]), Math.min(a[0][1], b[0][1])],
      [Math.max(a[1][0], b[1][0]), Math.max(a[1][1], b[1][1])],
    ];
  }

  function bboxFeature(west, south, east, north) {
    return {
      type: 'Feature',
      geometry: {
        type: 'Polygon',
        coordinates: [[[west, south], [east, south], [east, north], [west, north], [west, south]]],
      },
    };
  }

  function pinFitFeature(works) {
    var located = (works || []).filter(function (w) { return w.location; });
    if (!located.length) return null;

    var minLat = Infinity;
    var maxLat = -Infinity;
    var minLng = Infinity;
    var maxLng = -Infinity;

    located.forEach(function (w) {
      minLat = Math.min(minLat, w.location.lat);
      maxLat = Math.max(maxLat, w.location.lat);
      minLng = Math.min(minLng, w.location.lng);
      maxLng = Math.max(maxLng, w.location.lng);
    });

    return bboxFeature(
      minLng - PIN_MARGIN.west,
      minLat - PIN_MARGIN.south,
      Math.max(maxLng + PIN_MARGIN.east, INLAND_EAST),
      maxLat + PIN_MARGIN.north
    );
  }

  function buildInlandFeature(south, north) {
    return {
      type: 'Feature',
      properties: { name: 'Inland' },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [INLAND_WEST, south],
          [INLAND_EAST, south],
          [INLAND_EAST, north],
          [INLAND_WEST, north],
          [INLAND_WEST, south],
        ]],
      },
    };
  }

  function init(geojson, bayGeojson, works) {
    if (typeof d3 === 'undefined') {
      console.error('MapProject: d3 not loaded');
      return;
    }

    var raw = geojson.features[0];
    var landFeature = sanitizeLandFeature(raw);
    if (!landFeature || !landFeature.geometry.coordinates.length) {
      console.error('MapProject: no valid coast polygons');
      return;
    }

    bayGeo = bayGeojson && bayGeojson.features && bayGeojson.features[0]
      ? bayGeojson.features[0]
      : null;

    var worksList = works || (typeof WORKS !== 'undefined' ? WORKS : []);
    var fitFeature = pinFitFeature(worksList) || landFeature;

    projection = d3.geoMercator().fitExtent(
      [[FIT_PAD.left, FIT_PAD.top], [FIT_W - FIT_PAD.right, FIT_H - FIT_PAD.bottom]],
      fitFeature
    );
    pathGen = d3.geoPath().projection(projection);

    var fitGeo = d3.geoBounds(fitFeature);
    inlandGeo = buildInlandFeature(fitGeo[0][1] - 0.03, fitGeo[1][1] + 0.03);
    coastGeo = landFeature;

    landPath = pathGen(landFeature) || '';
    inlandPath = pathGen(inlandGeo) || '';
    bayPath = bayGeo ? (pathGen(bayGeo) || '') : '';

    mapLabels = [
      label('PACIFIC OCEAN', 37.46, -122.58, {
        size: 12, opacity: 0.5, letterSpacing: 4.5, rotate: -90, font: 'sans',
      }),
      label('SAN FRANCISCO BAY', 37.68, -122.28, {
        size: 10, opacity: 0.6, color: '#2e6b9e', letterSpacing: 2.4, font: 'sans',
      }),
      label('Half Moon Bay', 37.465, -122.428, {
        size: 13, opacity: 0.58, font: 'serif', style: 'italic',
      }),
    ].filter(Boolean);

    var bounds = pathGen.bounds(landFeature);
    bounds = mergeBounds(bounds, pathGen.bounds(inlandGeo));
    if (bayGeo) bounds = mergeBounds(bounds, pathGen.bounds(bayGeo));

    var pad = { top: 56, right: 12, bottom: 72, left: 24 };
    var x0 = Math.floor(bounds[0][0] - pad.left);
    var y0 = Math.floor(bounds[0][1] - pad.top);
    var x1 = Math.ceil(bounds[1][0] + pad.right);
    var y1 = Math.ceil(bounds[1][1] + pad.bottom);
    viewBox = x0 + ' ' + y0 + ' ' + (x1 - x0) + ' ' + (y1 - y0);
    oceanRect = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
    viewCenterX = x0 + (x1 - x0) / 2;

    var lat = 37.5;
    var degLng = 10 / (69 * Math.cos((lat * Math.PI) / 180));
    var a = projection([-122.38, lat]);
    var b = projection([-122.38 + degLng, lat]);
    var barW = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]));
    var barY = y1 - 26;
    scaleBar = {
      x1: Math.round(a[0] - barW / 2),
      y1: barY,
      x2: Math.round(a[0] - barW / 2) + barW,
      y2: barY,
      tickTop: barY - 5,
      tickBot: barY + 5,
      textX: Math.round(a[0]),
      textY: barY + 17,
      label: '10 MILES',
    };

    var nx = x0 + 44;
    var ny = y0 + 48;
    northArrow = {
      x: nx,
      lineY1: ny + 32,
      lineY2: ny + 6,
      tipY: ny,
      tipLeftX: nx - 4,
      tipRightX: nx + 4,
      tipBotY: ny + 10,
      labelY: ny + 48,
    };

    ready = true;
  }

  function label(text, lat, lng, opts) {
    if (!projection) return null;
    var p = projection([lng, lat]);
    if (!p || !isFinite(p[0])) return null;
    var x = Math.round(p[0]);
    var y = Math.round(p[1]);
    return {
      text: text,
      x: x,
      y: y,
      size: opts.size || 10,
      opacity: opts.opacity != null ? opts.opacity : 0.5,
      color: opts.color || '#1a1a18',
      letterSpacing: opts.letterSpacing != null ? opts.letterSpacing : (opts.font === 'serif' ? 0.6 : 2),
      fontFamily: opts.font === 'serif' ? "'Cormorant Garamond', serif" : "'DM Sans', sans-serif",
      fontStyle: opts.style || 'normal',
      fontWeight: opts.font === 'serif' ? 400 : 500,
      transform: opts.rotate ? 'rotate(' + opts.rotate + ' ' + x + ' ' + y + ')' : '',
    };
  }

  function onCoastLand(lat, lng) {
    return coastGeo && d3.geoContains(coastGeo, [lng, lat]);
  }

  function onInland(lat, lng) {
    return inlandGeo && d3.geoContains(inlandGeo, [lng, lat]);
  }

  function containsLand(lat, lng) {
    return onCoastLand(lat, lng) || onInland(lat, lng);
  }

  function snapToLand(lat, lng) {
    if (containsLand(lat, lng)) return { lat: lat, lng: lng };
    var steps = [0.002, 0.004, 0.006, 0.01, 0.015, 0.02, 0.03, 0.05];
    for (var i = 0; i < steps.length; i++) {
      var d = steps[i];
      if (containsLand(lat, lng + d)) return { lat: lat, lng: lng + d };
      if (containsLand(lat, lng - d)) return { lat: lat, lng: lng - d };
      if (containsLand(lat + d, lng)) return { lat: lat + d, lng: lng };
      if (containsLand(lat - d, lng)) return { lat: lat - d, lng: lng };
    }
    return { lat: lat, lng: lng };
  }

  function projectLatLng(lat, lng) {
    if (!ready || !projection) return { x: 360, y: 640 };
    var s = snapToLand(lat, lng);
    var p = projection([s.lng, s.lat]);
    return { x: Math.round(p[0]), y: Math.round(p[1]) };
  }

  return {
    init: init,
    isReady: function () { return ready; },
    containsLand: containsLand,
    snapToLand: snapToLand,
    getLandPath: function () { return landPath; },
    getInlandPath: function () { return inlandPath; },
    getBayPath: function () { return bayPath; },
    getLabels: function () { return mapLabels; },
    getScaleBar: function () { return scaleBar; },
    getNorthArrow: function () { return northArrow; },
    getViewBox: function () { return viewBox; },
    getOceanRect: function () { return oceanRect; },
    getViewCenterX: function () { return viewCenterX; },
    projectLatLng: projectLatLng,
  };
})();
