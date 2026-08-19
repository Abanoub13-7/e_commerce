/**
 * Devoo Enterprise v2 — Cloudflare Worker (Phase 1: Foundation Only)
 *
 * This Worker intentionally does almost nothing yet. Its only job in
 * Phase 1 is to:
 *   1. Serve the existing Vanilla HTML/CSS/JS frontend as Static Assets
 *      (handled automatically by Cloudflare via the "assets" binding
 *      configured in wrangler.jsonc — this file is not involved in that).
 *   2. Expose a minimal, dependency-free health check at GET /api/health
 *      so we can verify the Worker itself is deployed and reachable.
 *
 * Explicitly OUT OF SCOPE for Phase 1 (see project brief):
 *   - No D1 / database access (Phase 2)
 *   - No Authentication / sessions / JWT (Phase 3)
 *   - No R2 / file storage (Phase 4)
 *   - No business logic, no HTML rendering, no API for
 *     products/orders/customers/etc.
 *
 * Any request that is not under /api/* is NOT handled here — the
 * platform's Static Assets layer serves it directly from public/,
 * so index.html, css/, js/, and assets/ continue to work exactly as
 * before, including the existing hash-based routing (#/, #products, ...).
 */

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({
        ok: true,
        service: "devoo-worker",
        phase: 1,
      });
    }

    // Fallback: let Cloudflare's Static Assets handling serve the file.
    // (In practice, with "assets" configured in wrangler.jsonc, requests
    // that don't match a route handled by this Worker are served as
    // static assets automatically. This explicit fallback covers any
    // request that reaches the Worker without a matching static file,
    // e.g. via the assets binding for advanced/manual routing.)
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("Not found", { status: 404 });
  },
};
