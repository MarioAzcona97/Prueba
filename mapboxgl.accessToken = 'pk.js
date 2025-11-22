mapboxgl.accessToken = 'pk.eyJ1IjoiYXpjb25hMjIiLCJhIjoiY21pN2E0bjRvMDg5dzJrczcwYW1tdzhtYiJ9.841RGPozRYeJcYe1n-bVAA';

const map = new mapboxgl.Map({
  container: 'map',
  style: 'mapbox://styles/azcona22/cmiav9mky00ez01s97dxohiqw',
  center: [-4.7142, 41.6542],
  zoom: 15
});

// --- TU GEOJSON ---
const geojson = {
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": {},
      "geometry": {
        "type": "LineString",
        "coordinates": [
          [-4.714256221309938, 41.654241900249616],
          [-4.71432884236134, 41.65404475450168],
          [-4.714786354989485, 41.65413337972885],
          [-4.715662649017787, 41.65499973012194],
          [-4.71623635821058, 41.65472481305301],
          [-4.717783732940774, 41.656938752495506],
          [-4.717241444619873, 41.65714949688646]
        ]
      }
    }
  ]
};

// Obtener la LineString
const coords = geojson.features[0].geometry.coordinates;

// Crear el marcador
let marker;

// Interpolación entre dos coordenadas
function interpolate(start, end, t) {
  return [
    start[0] + (end[0] - start[0]) * t,
    start[1] + (end[1] - start[1]) * t
  ];
}

map.on('load', () => {
  marker = new mapboxgl.Marker()
    .setLngLat(coords[0])
    .addTo(map);

  window.addEventListener('scroll', () => {
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const progress = window.scrollY / maxScroll;

    const totalSegments = coords.length - 1;
    const pos = progress * totalSegments;

    const index = Math.floor(pos);
    const t = pos - index;

    if (index >= totalSegments) {
      marker.setLngLat(coords[totalSegments]);
      return;
    }

    const interpolated = interpolate(
      coords[index],
      coords[index + 1],
      t
    );

    marker.setLngLat(interpolated);
  });
});
