import L from "leaflet";
export const tileLayers = [
    { name: "Карта OSM", url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" },
    { name: "Спутниковая карта", url: "http://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}" },
];

export const projections = [
    { name: "Меркатор", crs: L.CRS.EPSG3395, key: "mercator" },
    { name: "Сферический меркатор", crs: L.CRS.EPSG3857, key: "spherical" },
];

export const plusSvgIcon = L.divIcon({
    className: 'plusMarkerIcon',
    html: `
      <svg width="20" height="20" viewBox="0 0 20 20">
        <circle cx="10" cy="10" r="5" fill="#2D78EC" stroke="#FFFFFF" stroke-width="1" />
        <line x1="2" y1="10" x2="18" y2="10" stroke="#000000" stroke-width="1" />
        <line x1="10" y1="2" x2="10" y2="18" stroke="#000000" stroke-width="1" />
      </svg>
    `,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
});