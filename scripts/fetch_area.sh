#!/bin/bash
# Fetches OpenStreetMap data for the detailed area in small cells, two requests at a time. Files already there are kept.
cd "$(dirname "$0")/.." || exit 1
S=12.925; W=77.555; N=13.012; E=77.655; B="$S,$W,$N,$E"; O=data/raw; jobs=()
want(){ [ -s "$O/$1.json" ] || printf '%s\0%s\0' "$1" "$2"; }
{
want metro "[out:json][timeout:90];rel[route=subway](12.75,77.35,13.25,77.85)->.r;.r out geom;node[railway=station](12.75,77.35,13.25,77.85);out body;node[railway=subway_entrance]($B);out body;"
want metro_ways "[out:json][timeout:90];rel[route=subway](12.75,77.35,13.25,77.85);way(r);out tags geom;"
want places "[out:json][timeout:90];(node[place~\"suburb|neighbourhood|quarter|locality|square\"](12.915,77.545,13.022,77.665);nwr[name][tourism]($B);nwr[name][historic]($B);nwr[name][office~\"government|diplomatic\"]($B);nwr[name][amenity~\"place_of_worship|college|university|school|hospital|theatre|cinema|library|police|courthouse|townhall|marketplace|bus_station|arts_centre|post_office|fire_station\"]($B);nwr[name][shop~\"mall|department_store\"]($B);way[name][landuse]($B);way[name][leisure]($B););out body geom;"
for i in 0 1 2; do for j in 0 1 2 3; do
  C=$(python3 -c "print(','.join('%.4f'%v for v in ($S+$i*.029,$W+$j*.025,$S+($i+1)*.029,$W+($j+1)*.025)))")
  want roads_$i$j "[out:json][timeout:120];way[highway]($C);out body geom;"
  want land_$i$j "[out:json][timeout:120];(way[leisure]($C);relation[leisure]($C);way[natural]($C);relation[natural]($C);way[landuse]($C);node[natural=tree]($C);way[amenity]($C);node[amenity=place_of_worship]($C););out body geom;"
  want buildings_$i$j "[out:json][timeout:140];(way[building]($C);relation[building]($C);way[\"building:part\"]($C););out body geom;"
done; done
} | xargs -0 -n 2 -P 2 scripts/fetch_osm.sh
ls $O/{roads,land,buildings}_??.json 2>/dev/null | wc -l
