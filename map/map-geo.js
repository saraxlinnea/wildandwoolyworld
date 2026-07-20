// Lat/lng → SVG positions on coastline_check.svg (viewBox 500 × 650).
// Y follows a north→south coastal spine; X offsets east/west from the local coast.

const MAP_SVG_W = 500;
const MAP_SVG_H = 650;

// Spine points on the illustrated shore (and a few inland reference points).
// Sorted north → south for lat interpolation.
const MAP_ANCHORS = [
  { lat: 37.9230, lng: -122.5800, x: 192, y: 168, label: 'Mount Tamalpais' },
  { lat: 37.8324, lng: -122.4795, x: 200.5, y: 217.2, label: 'Marin Headlands' },
  { lat: 37.8020, lng: -122.6590, x: 172, y: 232, label: 'Point Bonita' },
  { lat: 37.7880, lng: -122.5100, x: 198, y: 252, label: "Land's End" },
  { lat: 37.7100, lng: -122.5050, x: 197.5, y: 280.6, label: 'Fort Funston' },
  { lat: 37.6100, lng: -122.4600, x: 228, y: 328, label: 'San Pedro Valley' },
  { lat: 37.6035, lng: -122.4930, x: 203.5, y: 335.7, label: 'Pacifica' },
  { lat: 37.5940, lng: -122.5080, x: 194, y: 342, label: 'Mori Point' },
  { lat: 37.5635, lng: -122.5163, x: 191.8, y: 356.4, label: "Devil's Slide" },
  { lat: 37.5420, lng: -122.5160, x: 193, y: 372, label: 'Montara' },
  { lat: 37.5200, lng: -122.5000, x: 200, y: 382, label: 'Miramar' },
  { lat: 37.5041, lng: -122.4686, x: 220, y: 392, label: 'El Granada' },
  { lat: 37.4963, lng: -122.4997, x: 200.2, y: 391.1, label: 'Pillar Point' },
  { lat: 37.4800, lng: -122.4600, x: 218, y: 402, label: 'Half Moon Bay' },
  { lat: 37.4636, lng: -122.4286, x: 238, y: 412, label: 'Half Moon Bay' },
  { lat: 37.4617, lng: -122.4488, x: 225.6, y: 408.9, label: 'Wavecrest' },
  { lat: 37.4710, lng: -122.4010, x: 258, y: 418, label: "Martin's Beach" },
  { lat: 37.4300, lng: -122.4100, x: 252, y: 438, label: 'Half Moon Bay flats' },
  { lat: 37.2700, lng: -122.4100, x: 242, y: 505, label: 'Pescadero Coast' },
  { lat: 37.2554, lng: -122.2270, x: 295, y: 518, label: 'Pescadero Creek' },
  { lat: 37.2200, lng: -122.4100, x: 245, y: 535, label: "Whaler's Cove" },
  { lat: 37.1813, lng: -122.3958, x: 252.1, y: 553.4, label: 'Pigeon Point' },
  { lat: 37.1160, lng: -122.3080, x: 285, y: 590, label: 'Año Nuevo' },
];

// Degrees of longitude → SVG x (east = larger x on this illustration).
const LNG_TO_X = 220;

function clusterOffset(index, total) {
  if (total <= 1) return { dx: 0, dy: 0 };
  const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
  const radius = total <= 3 ? 9 : total <= 6 ? 13 : 17;
  return {
    dx: Math.cos(angle) * radius,
    dy: Math.sin(angle) * radius,
  };
}

function bracketAnchors(lat) {
  const sorted = MAP_ANCHORS.slice().sort((a, b) => b.lat - a.lat);
  if (lat >= sorted[0].lat) return { north: sorted[0], south: sorted[0], t: 0 };
  if (lat <= sorted[sorted.length - 1].lat) {
    const last = sorted[sorted.length - 1];
    return { north: last, south: last, t: 0 };
  }
  for (let i = 0; i < sorted.length - 1; i++) {
    if (lat <= sorted[i].lat && lat >= sorted[i + 1].lat) {
      const north = sorted[i];
      const south = sorted[i + 1];
      const span = north.lat - south.lat;
      const t = span === 0 ? 0 : (north.lat - lat) / span;
      return { north, south, t };
    }
  }
  const mid = sorted[Math.floor(sorted.length / 2)];
  return { north: mid, south: mid, t: 0 };
}

function projectToSvg(lat, lng) {
  const { north, south, t } = bracketAnchors(lat);
  const y = north.y + t * (south.y - north.y);
  const coastX = north.x + t * (south.x - north.x);
  const coastLng = north.lng + t * (south.lng - north.lng);
  const x = coastX + (lng - coastLng) * LNG_TO_X;
  return {
    x: Math.max(12, Math.min(MAP_SVG_W - 12, x)),
    y: Math.max(12, Math.min(MAP_SVG_H - 12, y)),
  };
}

function nearestPlaceLabel(lat, lng) {
  let best = MAP_ANCHORS[0];
  let bestD = Infinity;
  MAP_ANCHORS.forEach(a => {
    const d = Math.hypot(lat - a.lat, (lng - a.lng) * 0.8);
    if (d < bestD) {
      bestD = d;
      best = a;
    }
  });
  return best.label;
}

function buildMapPieces(works) {
  const located = works.filter(w => w.location);
  const groups = {};
  located.forEach(w => {
    const key = w.location.lat.toFixed(4) + ',' + w.location.lng.toFixed(4);
    if (!groups[key]) groups[key] = [];
    groups[key].push(w);
  });

  const pieces = [];
  Object.values(groups).forEach(group => {
    const base = projectToSvg(group[0].location.lat, group[0].location.lng);
    const placeLabel = nearestPlaceLabel(group[0].location.lat, group[0].location.lng);
    group.forEach((w, i) => {
      const off = clusterOffset(i, group.length);
      const x = base.x + off.dx;
      const y = base.y + off.dy;
      const priceLine = w.status === 'sold'
        ? 'Sold'
        : w.price
          ? '$' + w.price.toLocaleString()
          : null;
      pieces.push({
        id: w.image,
        title: w.title,
        location: placeLabel,
        dims: w.dimensions ? w.dimensions + ' in · Needle-felted wool on linen' : 'Needle-felted wool on linen',
        materials: 'Needle-felted wool on linen',
        price: priceLine,
        status: w.status,
        desc: w.description || '',
        imageUrl: '../' + w.imageUrl,
        section: w.section,
        left: (x / MAP_SVG_W) * 100,
        top: (y / MAP_SVG_H) * 100,
        canInquire: w.status !== 'sold',
      });
    });
  });
  return pieces;
}
