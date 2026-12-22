// What Bengaluru is doing right now: clock, where the sun is, and the weather. No drawing here.
export const LAT = 12.9765, LON = 77.6025; const D = Math.PI / 180;
/** Bengaluru's wall clock, whatever the visitor's own time zone. Read it with the getUTC… methods. */
export const local = (ms: number) => new Date(ms + 330 * 6e4);
export const hourOf = (ms: number) => { const d = local(ms); return d.getUTCHours() + d.getUTCMinutes() / 60 + d.getUTCSeconds() / 3600; };
/** Height of the sun above the horizon and its compass direction, in degrees. Good to about a tenth of a degree. */
export function sunAt(ms: number) {
  const n = ms / 864e5 - 10957.5, g = (357.529 + .98560028 * n) * D, q = 280.459 + .98564736 * n, L = (q + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * D, e = 23.439 * D, ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)), dec = Math.asin(Math.sin(e) * Math.sin(L));
  const H = ((18.697374558 + 24.06570982441908 * n) * 15 + LON) * D - ra, el = Math.asin(Math.sin(LAT * D) * Math.sin(dec) + Math.cos(LAT * D) * Math.cos(dec) * Math.cos(H)), az = Math.atan2(-Math.sin(H), Math.tan(dec) * Math.cos(LAT * D) - Math.sin(LAT * D) * Math.cos(H));
  return { el: el / D, az: (az / D + 360) % 360 };
}
/** Sunrise and sunset of that day, as hours. */
export function sunTimes(ms: number) { const d0 = ms - hourOf(ms) * 36e5, up = (h: number) => sunAt(d0 + h * 36e5).el > -.833, find = (a: number, b: number) => { const s = up(a); for (let i = 0; i < 18; i++) { const m = (a + b) / 2; up(m) === s ? a = m : b = m; } return a; }; return { rise: find(3, 12), set: find(12, 21) }; }
export const clockText = (h: number) => { const m = Math.floor(h * 60 + .01), H = Math.floor(m / 60) % 24; return `${H % 12 || 12}:${String(m % 60).padStart(2, '0')} ${H < 12 ? 'am' : 'pm'}`; };
export const dateText = (ms: number) => local(ms).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
export interface Weather { temp: number; feels: number; hum: number; rain: number; code: number; cloud: number; wind: number; from: number; chance: number | null; uv: number | null; aqi: number | null; at: number }
export type Look = 'sun' | 'part' | 'cloud' | 'fog' | 'rain' | 'storm';
export function sayWeather(code: number): [string, Look] { return code === 0 ? ['Clear sky', 'sun'] : code === 1 ? ['Mostly clear', 'sun'] : code === 2 ? ['Partly cloudy', 'part'] : code === 3 ? ['Overcast', 'cloud'] : code < 50 ? ['Fog', 'fog'] : code < 60 ? ['Drizzle', 'rain'] : code < 63 ? ['Light rain', 'rain'] : code < 70 ? ['Rain', 'rain'] : code < 80 ? ['Sleet', 'rain'] : code < 82 ? ['Showers', 'rain'] : code < 90 ? ['Heavy showers', 'rain'] : ['Thunderstorm', 'storm']; }
export const sayAir = (a: number) => a <= 50 ? 'good' : a <= 100 ? 'moderate' : a <= 150 ? 'poor for some' : a <= 200 ? 'unhealthy' : 'very unhealthy';
export const COMPASS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west']; export const compass = (deg: number) => COMPASS[Math.round(deg / 45) % 8];
const get = async (u: string) => { const r = await fetch(u, { signal: AbortSignal.timeout(12000) }); if (!r.ok) throw new Error(String(r.status)); return r.json(); };
/** Current conditions from Open-Meteo (CC BY 4.0). Only Bengaluru's position is sent. Throws when it cannot be reached. */
export async function fetchWeather(): Promise<Weather> {
  const at = `latitude=${LAT}&longitude=${LON}&timezone=GMT`, [w, a] = await Promise.all([get(`https://api.open-meteo.com/v1/forecast?${at}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,uv_index&hourly=precipitation_probability&forecast_hours=6`), get(`https://air-quality-api.open-meteo.com/v1/air-quality?${at}&current=us_aqi`).catch(() => null)]);
  return readWeather(w, a);
}
export function readWeather(w: any, a: any): Weather { const c = w?.current, n = (v: any) => Number.isFinite(v) ? v as number : null; if (!c || ![c.temperature_2m, c.weather_code, c.cloud_cover, c.wind_speed_10m].every(Number.isFinite)) throw new Error('weather'); const p = (w.hourly?.precipitation_probability || []).filter(Number.isFinite); return { temp: c.temperature_2m, feels: n(c.apparent_temperature) ?? c.temperature_2m, hum: n(c.relative_humidity_2m) ?? 0, rain: n(c.precipitation) ?? 0, code: c.weather_code, cloud: c.cloud_cover / 100, wind: c.wind_speed_10m, from: n(c.wind_direction_10m) ?? 0, chance: p.length ? Math.max(...p) : null, uv: n(c.uv_index), aqi: n(a?.current?.us_aqi), at: Date.parse(c.time + 'Z') || Date.now() }; }
