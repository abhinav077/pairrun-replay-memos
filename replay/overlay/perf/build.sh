#!/usr/bin/env sh
# pairrun's app.build for memos. Picks the tools per commit: pnpm from
# web/package.json's packageManager; Go from go.mod (the workflow installs a
# recent Go 1.27 and Go downloads a newer toolchain itself if go.mod asks for one).
set -eu
pm=$(node -p "(require('./web/package.json').packageManager || 'pnpm@11.0.1').split('+')[0]")
echo "build: $pm, $(go version), go.mod $(sed -n 's/^go //p' go.mod)"
cd web
npx --yes "$pm" install --frozen-lockfile
npx --yes "$pm" release
cd ..
# A fixed version string: otherwise memos derives one from the commit, which differs per side.
CGO_ENABLED=0 GOTOOLCHAIN=auto go build -buildvcs=false -trimpath \
  -ldflags "-X github.com/usememos/memos/internal/version.Version=26.12.0" \
  -o build/memos ./cmd/memos
