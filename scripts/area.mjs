// What the map covers, south, west, north, east: from Bannerghatta and Electronic City to the airport at Devanahalli, and from Kengeri to Whitefield.
// The north edge is a whole number of 64 m blocks (see the plain houses in build_map.mjs) above the last map's, so those houses keep their ids.
export const BOX = [12.785, 77.455, 13.240513, 77.785];
/** The box of the map before this one. */
export const BEFORE = [12.785, 77.455, 13.115, 77.785];
/** Name of the map these scripts make. Cities remember it. Street numbers change with every new map, so give the next one a new name. */
export const MAP = 'osm-2026-12-22-airport';
/** The inner city of the second map. Its small streets stay in the always-loaded network and its trees are denser. */
export const INNER = [12.925, 77.555, 13.012, 77.655];
export const LON0 = 77.6025, LAT0 = 12.9765, KX = 111320 * Math.cos(LAT0 * Math.PI / 180), KY = 110650;
/** Longitude and latitude to decimetres: x = east, z = south. */
export const P = (lon, lat) => [Math.round((lon - LON0) * KX * 10), Math.round(-(lat - LAT0) * KY * 10)];
export const PBF = 'data/raw/pbf/karnataka.osm.pbf';
