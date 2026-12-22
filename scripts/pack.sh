#!/bin/sh
# Builds dist-pack/: the same site with map tiles grouped nine to a file, for hosts that limit the number of files.
set -e
cd "$(dirname "$0")/.."
VITE_PACK=1 npx vite build --outDir dist-pack >/dev/null
rm -f dist-pack/map/base.bin dist-pack/map/calib.json
node -e '
const fs = require("fs"), d = "dist-pack/map/", P = {};
for (const f of fs.readdirSync(d + "t")) { const [i, j] = f.split(".")[0].split("_").map(Number); (P[Math.floor(i / 3) + "_" + Math.floor(j / 3)] ||= []).push(JSON.stringify(i + "_" + j) + ":" + fs.readFileSync(d + "t/" + f, "utf8")); }
fs.mkdirSync(d + "p"); for (const k in P) fs.writeFileSync(d + "p/" + k + ".json", "{" + P[k].join(",") + "}");
fs.rmSync(d + "t", { recursive: true }); console.log(Object.keys(P).length, "tile files")'
