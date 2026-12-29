// Project map on the home page. To add a project, add a line to `places`.
import * as maplibregl from './vendor/maplibre-gl.mjs';
maplibregl.setWorkerUrl(new URL('./vendor/maplibre-gl-worker.mjs', import.meta.url).href);

// label, page, longitude, latitude, side the label sits on (r, l, t, b or tl)
const places = [
  ['Flood depth', 'projects/floodwater-mapping.html', -95.37, 29.76, 'b'],
  ['Land cover', 'projects/austin-land-cover.html', -97.74, 30.27, 'l'],
  ['Flood zones', 'projects/denton-flood-risk.html', -97.13, 33.21, 't'],
  ['Hurricane risk', 'projects/hurricane-milton.html', -82.35, 27.95, 'tl'],
  ['Service access', 'projects/out-of-reach.html', -77.04, 38.99, 't'],
  ['Data pipeline', 'projects/dc-geodata-pipeline.html', -77.0, 38.82, 'b'],
];

const map = new maplibregl.Map({
  container: 'map',
  style: 'https://tiles.openfreemap.org/styles/positron',
  bounds: [[-99, 27.5], [-76, 39.5]],
  fitBoundsOptions: { padding: { top: 80, bottom: 60, left: 105, right: 80 } },
  cooperativeGestures: true,
  dragRotate: false,
  attributionControl: { compact: false },
});
map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'bottom-left');

for (const [label, url, lng, lat, side] of places) {
  const a = document.createElement('a');
  a.className = 'pin';
  a.href = url;
  const s = document.createElement('span');
  s.className = side;
  s.textContent = label;
  a.append(s);
  new maplibregl.Marker({ element: a }).setLngLat([lng, lat]).addTo(map);
  a.setAttribute('aria-label', label + ' project');
}
