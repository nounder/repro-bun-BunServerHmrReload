/**
 * WORKING: Routes passed to initial Bun.serve() get HMR injection
 *
 * Run: bun --hot working.ts
 * Test: curl http://localhost:4000/app
 *
 * Expected output includes:
 *   src="/_bun/client/app-*.js" data-bun-dev-server-script
 *   <script>((a)=>{document.addEventListener('visibilitychange'...
 */
import App from "./app.html"

Bun.serve({
  port: 4000,
  routes: {
    "/app": App,
  },
})

console.log("Working server listening on http://localhost:4000")
