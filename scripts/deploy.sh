#!/bin/sh
# Push the built site in dist/ to the gh-pages branch. Run through "npm run deploy".
set -e
cd "$(git rev-parse --show-toplevel)"
rm -f dist/map/base.bin dist/map/calib.json  # used by the scripts and tests only
touch dist/.nojekyll
git fetch -q origin gh-pages 2>/dev/null && parent="-p FETCH_HEAD" || parent=""
index="$(git rev-parse --absolute-git-dir)/deploy-index"; rm -f "$index"
GIT_INDEX_FILE="$index" git --work-tree=dist add -A -f .
tree=$(GIT_INDEX_FILE="$index" git write-tree); rm -f "$index"
commit=$(git commit-tree "$tree" $parent -m "Site built from $(git rev-parse --short HEAD)")
git push -q origin "$commit:refs/heads/gh-pages"
echo "Deployed $(git rev-parse --short HEAD)"
