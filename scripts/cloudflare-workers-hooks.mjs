/**
 * Node module hooks that stand in for the Workers-only "cloudflare:workers"
 * module, so the built Worker (dist/server/index.js) can be loaded by plain
 * Node for the build check and the automated tests.
 *
 * The real module only exists inside workerd (Cloudflare and `vite preview`).
 * This stub is never bundled into the site.
 */
const stubSource = [
  "export const env = {};",
  "export const tracing = undefined;",
  "export function waitUntil() {}",
  "export class WorkerEntrypoint { constructor(ctx, env) { this.ctx = ctx; this.env = env; } }",
  "export class DurableObject { constructor(ctx, env) { this.ctx = ctx; this.env = env; } }",
].join("\n");

const STUB_URL = `data:text/javascript,${encodeURIComponent(stubSource)}`;

export async function resolve(specifier, context, nextResolve) {
  if (specifier === "cloudflare:workers") return { url: STUB_URL, shortCircuit: true };
  return nextResolve(specifier, context);
}
