// Tunes free-flow speed and trips/hour so modelled travel time per 10 km matches published 2025 Bengaluru figures.
// Published (TomTom Traffic Index 2025): 9h 41.1 min (+94%), 18h 45.5 min (+115%), daily average 36.2 min (+74%). Other hours are our assumptions.
import fs from 'node:fs'; import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { assign, buildArcs, demand, gravity, noMods, HOURS, openNet, runs } from '../src/traffic/engine.ts';
const FREE = 21.1, WD = [5, 45, 94, 75, 80, 115, 85, 25], WE = [6, 15, 40, 65, 65, 85, 85, 35];
const net = openNet(JSON.parse(fs.readFileSync('public/map/net.json', 'utf8')));
if (!isMainThread) {
  const { slot, we, sf } = workerData, A = buildArcs(net, noMods(), sf), D = demand(gravity(net), slot, we), target = FREE * (1 + (we ? WE : WD)[slot] / 100);
  let lo = 0, hi = 0, x = 90000, best: any; for (let k = 0; k < 9; k++) { best = assign(net, A, D, x, best?.v ?? null, 7); if (best.minPer10k < target) { lo = x; x = hi ? (lo + hi) / 2 : x * 1.8; } else { hi = x; x = (lo + hi) / 2; } }
  x = Math.round(x); let r = assign(net, A, D, x, best.v, 30, 2); // short runs overstate delay a little, so correct the trips with longer ones
  for (let k = 0; k < 3 && Math.abs(r.minPer10k / target - 1) > .01; k++) { x = Math.round(x * Math.pow(target / r.minPer10k, .75)); r = assign(net, A, D, x, r.v, 30, 2); } parentPort!.postMessage({ slot, we, trips: x, min: r.minPer10k, target, v: r.v });
} else {
  const D = demand(gravity(net), 0, false); const t = Date.now(), r0 = assign(net, buildArcs(net, noMods(), 1), D, 1, null, 1); console.log('one pass ms', Date.now() - t, 'arcs solved', runs(net, buildArcs(net, noMods(), 1)).m, 'of', net.main! * 2); const sf = +(r0.minPer10k / FREE).toFixed(3); console.log('free-flow min/10km', r0.minPer10k.toFixed(1), 'speed factor', sf, 'unserved', r0.unserved);
  const jobs = [false, true].flatMap(we => HOURS.map((_, slot) => ({ slot, we, sf }))); const res: any[] = [];
  await Promise.all(Array.from({ length: 6 }, async () => { while (jobs.length) { const j = jobs.shift(); res.push(await new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: j }); w.once('message', ok); w.once('error', no); })); } }));
  res.sort((a, b) => +a.we - +b.we || a.slot - b.slot); for (const r of res) console.log(r.we ? 'weekend' : 'weekday', HOURS[r.slot] + 'h', 'trips/h', r.trips, 'min/10km', r.min.toFixed(1), 'target', r.target.toFixed(1));
  // volumes as uint16 vehicles/hour, [weekday slots..., weekend slots...]
  const m = net.main! * 2, V = new Uint16Array(m * 16); res.forEach((r, k) => r.v.subarray(0, m).forEach((x: number, i: number) => V[k * m + i] = Math.min(65535, Math.round(x))));
  fs.writeFileSync('public/map/base.bin', Buffer.from(V.buffer)); fs.writeFileSync('public/map/calib.json', JSON.stringify({ speedFactor: sf, trips: res.map(r => r.trips), min: res.map(r => +r.min.toFixed(2)) }));
}
