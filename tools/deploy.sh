#!/bin/sh
# Puts the last commit online at getstretch.ethembeldagli.dev. Only committed files go up.
set -e
cd "$(dirname "$0")/.."
rm -rf .site; mkdir .site
git archive HEAD | tar -x -C .site
rm -rf .site/tools .site/wrangler.jsonc .site/.gitignore .site/.nojekyll
WRANGLER_SEND_METRICS=false npx --yes wrangler@4 deploy
