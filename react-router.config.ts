import type { Config } from "@react-router/dev/config";

export default {
  // SPA mode — no server required, outputs static files to build/client/
  // All app logic is client-side via Puter.js, so SSR is not needed
  ssr: false,
} satisfies Config;
