// What the map covers, south, west, north, east: from Bannerghatta and Electronic City to Yelahanka, and from Kengeri to Whitefield.
export const BOX = [12.785, 77.455, 13.115, 77.785];
/** The inner city of the second map. Its small streets stay in the always-loaded network and its trees are denser. */
export const INNER = [12.925, 77.555, 13.012, 77.655];
export const LON0 = 77.6025, LAT0 = 12.9765, KX = 111320 * Math.cos(LAT0 * Math.PI / 180), KY = 110650;
/** Longitude and latitude to decimetres: x = east, z = south. */
export const P = (lon, lat) => [Math.round((lon - LON0) * KX * 10), Math.round(-(lat - LAT0) * KY * 10)];
export const PBF = 'data/raw/pbf/karnataka.osm.pbf';
