#!/bin/bash
# For a cell that keeps timing out (for example "roads_20"): fetch it in four quarters and join them.
cd "$(dirname "$0")/.." || exit 1
O=data/raw; name=$1; kind=${name%_*}; i=${name: -2:1}; j=${name: -1}
for q in 0 1 2 3; do [ -s "$O/q_${name}_$q.json" ] && continue
  C=$(python3 -c "i,j,q=$i,$j,$q;s=12.925+i*.029+(q>>1)*.0145;w=77.555+j*.025+(q&1)*.0125;print('%.5f,%.5f,%.5f,%.5f'%(s,w,s+.0145,w+.0125))")
  case $kind in
    roads) Q="way[highway]($C);";;
    land) Q="(way[leisure]($C);relation[leisure]($C);way[natural]($C);relation[natural]($C);way[landuse]($C);node[natural=tree]($C);way[amenity]($C);node[amenity=place_of_worship]($C););";;
    buildings) Q="(way[building]($C);relation[building]($C);way[\"building:part\"]($C););";;
  esac
  scripts/fetch_osm.sh "q_${name}_$q" "[out:json][timeout:90];${Q}out body geom;"
done
python3 -I - "$name" <<'P'
import json,sys,os
n=sys.argv[1]; f=[f'data/raw/q_{n}_{q}.json' for q in range(4)]
if not all(os.path.exists(p) for p in f): sys.exit(n+' still has quarters missing')
m={}
for p in f:
    d=json.load(open(p))
    for e in d['elements']: m.setdefault((e['type'],e['id']),e)
d['elements']=list(m.values()); json.dump(d,open(f'data/raw/{n}.json','w'),ensure_ascii=False,separators=(',',':'))
print(n,'joined',len(m)); [os.remove(p) for p in f]
P
