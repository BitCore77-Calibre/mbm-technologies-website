// Loaded with `node --import ./scripts/register-cloudflare-shim.mjs` (see package.json "test:only").
import { register } from "node:module";

register(new URL("./cloudflare-workers-hooks.mjs", import.meta.url));
