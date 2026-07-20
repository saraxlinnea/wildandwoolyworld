#!/usr/bin/env node
// Regenerate coast.geojson — west-coast counties only (MultiPolygon, no turf union).
// Run from geo/: npm install d3 && node build-coast.js

const fs = require('fs');
const https = require('https');
const d3 = require('d3');

const URL = 'https://raw.githubusercontent.com/plotly/datasets/master/geojson-counties-fips.json';
// Marin, SF, San Mateo, Santa Cruz — peninsula + coast only
const FIPS = ['06041', '06075', '06081', '06087'];
const MAX_SPAN = 8;

function get(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', (c) => { data += c; });
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

function largestPolygon(feature) {
  if (feature.geometry.type === 'Polygon') return feature;
  let best = null;
  let bestArea = -1;
  feature.geometry.coordinates.forEach((coords) => {
    const poly = { type: 'Feature', geometry: { type: 'Polygon', coordinates: coords } };
    const area = d3.geoArea(poly);
    if (area > bestArea) {
      bestArea = area;
      best = poly;
    }
  });
  return best || feature;
}

function ringIsLocal(polyCoords) {
  const feat = { type: 'Feature', geometry: { type: 'Polygon', coordinates: polyCoords } };
  const b = d3.geoBounds(feat);
  const lngSpan = b[1][0] - b[0][0];
  const latSpan = b[1][1] - b[0][1];
  return lngSpan < MAX_SPAN && latSpan < MAX_SPAN && lngSpan > 0.001;
}

function collectPolygons(features) {
  const coords = [];
  features.forEach((f) => {
    const polys = f.geometry.type === 'Polygon'
      ? [f.geometry.coordinates]
      : f.geometry.coordinates;
    polys.forEach((poly) => {
      if (ringIsLocal(poly)) coords.push(poly);
    });
  });
  return coords;
}

(async () => {
  const raw = await get(URL);
  const gj = JSON.parse(raw);
  const features = gj.features
    .filter((f) => FIPS.includes(String(f.id)))
    .map((f) => (f.properties.NAME === 'San Francisco' ? largestPolygon(f) : f));

  const coordinates = collectPolygons(features);
  const land = {
    type: 'Feature',
    properties: { name: 'Coastside land' },
    geometry: { type: 'MultiPolygon', coordinates },
  };

  fs.writeFileSync('coast.geojson', JSON.stringify({ type: 'FeatureCollection', features: [land] }));

  coordinates.forEach((poly, i) => {
    const b = d3.geoBounds({ type: 'Feature', geometry: { type: 'Polygon', coordinates: poly } });
    console.log('ring', i, 'bounds lng', b[0][0].toFixed(2), '-', b[1][0].toFixed(2),
      'lat', b[0][1].toFixed(2), '-', b[1][1].toFixed(2));
  });
  console.log('Wrote coast.geojson —', coordinates.length, 'polygons');
})();
