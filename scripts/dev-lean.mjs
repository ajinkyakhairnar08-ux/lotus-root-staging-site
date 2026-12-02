// `npm run dev:lean`: next dev with a 2 GB V8 heap cap and Turbopack's on-disk dev cache off
// (next.config.ts reads NEXT_DEV_LEAN). Extra arguments are passed to `next dev`, e.g. `npm run dev:lean -- -p 3001`.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");
const existing = process.env.NODE_OPTIONS ? `${process.env.NODE_OPTIONS} ` : "";
const env = {
  ...process.env,
  NODE_OPTIONS: `${existing}--max-old-space-size=2048`,
  NEXT_DEV_LEAN: "1",
};

const child = spawn(process.execPath, [nextBin, "dev", ...process.argv.slice(2)], { stdio: "inherit", env });
child.on("exit", (code, signal) => process.exit(signal ? 1 : (code ?? 0)));
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => child.kill(sig));
