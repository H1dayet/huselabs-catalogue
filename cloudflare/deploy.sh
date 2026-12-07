#!/usr/bin/env sh
# Deploy the catalogue to huselabs.az/. Run from anywhere: sh cloudflare/deploy.sh
set -e
cd "$(dirname "$0")"
rm -rf site && mkdir -p site
cp -r ../index.html ../404.html ../style.css ../script.js ../favicon.svg ../assets site/
npx --yes wrangler@latest deploy
