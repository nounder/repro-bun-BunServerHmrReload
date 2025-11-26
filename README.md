# Bun server.reload() does not inject HMR scripts for HTMLBundle routes

## Issue

When using `bun --hot`, HTMLBundle routes added via `server.reload()` do not receive HMR script injection. Only routes passed to the initial `Bun.serve()` call get proper HMR support.

## Expected Behavior

HTMLBundle routes should have HMR scripts injected regardless of whether they are:
- Passed to initial `Bun.serve({ routes })`
- Added later via `server.reload({ routes })`

## Actual Behavior

- Routes in initial `Bun.serve()` → HMR scripts injected (paths like `/_bun/client/*`)
- Routes added via `server.reload()` → No HMR scripts (paths like `/../chunk-*`)

## Reproduction

```bash
git clone https://github.com/ryangoree/repro-bun-BunServerHmrReload
cd repro-bun-BunServerHmrReload

# Working - HMR scripts present
bun --hot working.ts &
curl http://localhost:4000/app
# Output includes: src="/_bun/client/app-*.js" data-bun-dev-server-script

# Kill the working server
kill %1

# Broken - No HMR scripts
bun --hot broken.ts &
curl http://localhost:4001/app
# Output includes: src="/../chunk-*.js" (no HMR)
```

## Impact

This affects frameworks that need to dynamically configure routes after server initialization.
