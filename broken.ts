/**
 * BROKEN: Routes added via server.reload() do NOT get HMR injection
 *
 * Run: bun --hot broken.ts
 * Test: curl http://localhost:4001/app
 *
 * Actual output includes:
 *   src="/../chunk-*.js" (NO HMR scripts, wrong asset paths)
 *
 * Expected (but missing):
 *   src="/_bun/client/app-*.js" data-bun-dev-server-script
 */
import App from "./app.html"

const server = Bun.serve({
  port: 4001,
  fetch() {
    return new Response("not found", { status: 404 })
  },
})

server.reload({
  fetch() {
    return new Response("not found", { status: 404 })
  },
  routes: {
    "/app": App,
  },
})

console.log("Broken server listening on http://localhost:4001")
