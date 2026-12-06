# Makefile — Linux workflow for this Next.js 16.2.6 portfolio.
#
# A thin wrapper around the npm scripts in package.json, so a fresh Linux box
# goes from clone to a served production build with:
#
#     make install && make check && make preview
#
# Run `make` on its own for the target list.
#
# Variables — override on the command line, e.g. `make dev PORT=4000`:
#
#   PORT                  port for dev/start                            [3000]
#   HOST                  bind address; use 0.0.0.0 for LAN or a
#                         container, which is what next.config.mjs's
#                         allowedDevOrigins entries are for        [127.0.0.1]
#   NEXT_PUBLIC_SITE_URL  canonical origin baked into metadata, JSON-LD,
#                         sitemap.xml and robots.txt (see lib/siteConfig.js).
#                         Leave unset to keep the Vercel fallback.

SHELL := /bin/bash
.SHELLFLAGS := -eu -o pipefail -c
.DEFAULT_GOAL := help
.DELETE_ON_ERROR:
.SUFFIXES:
MAKEFLAGS += --no-builtin-rules --no-print-directory

PORT ?= 3000
HOST ?= 127.0.0.1

# node_modules/next/package.json declares engines.node >= 20.9.0. An older Node
# fails in ways that read like application bugs, so targets check it up front.
NODE_MIN := 20.9.0

NEXT   := ./node_modules/.bin/next
ESLINT := ./node_modules/.bin/eslint

# npm rewrites this file on every successful install, so it doubles as the
# install stamp: `make install` is a no-op until package-lock.json changes.
INSTALL_STAMP := node_modules/.package-lock.json

# Written by `next build`; its absence is how `start` detects "never built".
BUILD_ID := .next/BUILD_ID

.PHONY: help doctor node-check install reinstall dev build start preview \
        lint lint-fix check ci verify-assets clean clean-cache distclean

# ---------------------------------------------------------------- meta -------

help: ## Show this help
	@printf '\nPortfolio — make targets\n\n'
	@grep -E '^[a-zA-Z0-9_-]+:.*?## .+$$' $(firstword $(MAKEFILE_LIST)) \
		| sort \
		| awk 'BEGIN {FS = ":.*?## "} {printf "  \033[36m%-14s\033[0m %s\n", $$1, $$2}'
	@printf '\nPORT=%s HOST=%s  (override: make dev PORT=4000 HOST=0.0.0.0)\n\n' '$(PORT)' '$(HOST)'

doctor: ## Print toolchain versions and effective settings
	@printf 'node    %s   (required >= %s)\n' "$$(node -v)" '$(NODE_MIN)'
	@printf 'npm     v%s\n' "$$(npm -v)"
	@printf 'next    %s\n' "$$(node -p 'require("next/package.json").version' 2>/dev/null || echo '(not installed — run make install)')"
	@printf 'serving %s:%s\n' '$(HOST)' '$(PORT)'
	@printf 'siteUrl %s\n' "$${NEXT_PUBLIC_SITE_URL:-(unset — using the lib/siteConfig.js fallback)}"

# Internal guard, deliberately undocumented. Used as an order-only prerequisite
# so it runs every time without ever marking a real file target out of date.
node-check:
	@command -v node >/dev/null 2>&1 || { echo 'Node.js is not installed or not on PATH.'; exit 1; }
	@node -e "const r='$(NODE_MIN)'.split('.').map(Number),c=process.versions.node.split('.').map(Number);const ok=c[0]>r[0]||(c[0]===r[0]&&(c[1]>r[1]||(c[1]===r[1]&&c[2]>=r[2])));if(!ok){console.error('Node '+process.versions.node+' is too old: next 16.2.6 requires Node >= $(NODE_MIN).');process.exit(1)}"

# ------------------------------------------------------------- install -------

install: $(INSTALL_STAMP) ## Install dependencies exactly as locked (npm ci)

$(INSTALL_STAMP): package-lock.json package.json | node-check
	npm ci
	@touch $@

reinstall: ## Delete node_modules and install again from the lockfile
	rm -rf node_modules
	@$(MAKE) install

# --------------------------------------------------------------- build -------

dev: $(INSTALL_STAMP) | node-check ## Start the dev server with HMR
	$(NEXT) dev -p $(PORT) -H $(HOST)

build: $(INSTALL_STAMP) | node-check ## Production build
	$(NEXT) build

start: $(INSTALL_STAMP) | node-check ## Serve an existing production build
	@test -f $(BUILD_ID) || { echo "No build found at $(BUILD_ID). Run 'make build' or 'make preview' first."; exit 1; }
	$(NEXT) start -p $(PORT) -H $(HOST)

# Sequential $(MAKE) calls rather than prerequisites, so `make -j` cannot start
# the server before the build it is meant to serve has finished.
preview: ## Build, then serve the result
	@$(MAKE) build
	@$(MAKE) start

# ---------------------------------------------------------------- lint -------

lint: $(INSTALL_STAMP) | node-check ## Run ESLint
	$(ESLINT) .

lint-fix: $(INSTALL_STAMP) | node-check ## Run ESLint and apply fixes
	$(ESLINT) . --fix

check: ## Lint and build — the pre-push gate
	@$(MAKE) lint
	@$(MAKE) build

ci: ## Clean-room CI run: install from the lockfile, then check
	@$(MAKE) install
	@$(MAKE) check

# --------------------------------------------------------------- audit -------

# Kept out of `check`/`ci` on purpose: it fails today because the two resume
# PDFs referenced by profile.resumes are not in the repo yet. Projects whose
# `image` is null are skipped — that null is the typographic fallback tile,
# not a missing file.
verify-assets: ## Check files referenced by data/profile.json exist in public/
	@node -e "const fs=require('fs'),p=require('./data/profile.json');let n=0;const c=(r,l)=>{if(!r)return;if(!fs.existsSync('public'+r)){console.log('  missing   '+l+'   '+r);n++}};(p.projects||[]).forEach((x,i)=>c(x.image,'project['+i+'] '+x.title));(p.resumes||[]).forEach(x=>c(x.file,'resume '+x.label));console.log(n?n+' referenced file(s) missing from public/':'All files referenced by profile.json are present.');process.exit(n?1:0)"

# --------------------------------------------------------------- clean -------

clean: ## Remove build output
	rm -rf .next out

clean-cache: ## Remove only the Next build cache, keeping the built output
	rm -rf .next/cache

distclean: clean ## Remove build output and node_modules
	rm -rf node_modules
