// npm run he:edit: starts the edit helper (scripts/he-edit-server.mjs, port
// 3101) and the Hebrew site in development mode (next dev, port 3100) in one
// terminal, and stops both on Ctrl+C. Prints one line when both are ready.
// Both listen on loopback only, so the draft site is not on the local network.
// next dev gets -H localhost, not 127.0.0.1: the middleware rewrites to a URL
// whose host is "localhost", and with any other -H value next dev treats that
// rewrite as external and proxies it, which lands on the English 404.
// he.localhost needs no allowedDevOrigins entry: Next allows *.localhost.
// Pass HE_EDIT_DATA_DIR / HE_EDIT_LOG to edit a copy of data/he instead.
import { spawn } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "http://he.localhost:3100/";
const env = {
  ...process.env,
  HE_HOSTS: "he.localhost:3100",
  NEXT_PUBLIC_HE_EDIT: "1",
  // The booking form must never send mail from an editing session.
  RESEND_API_KEY: "re_dummy_do_not_send",
};

const children = [];
let stopping = false;
const stop = (code = 0) => {
  if (stopping) return;
  stopping = true;
  for (const c of children) if (c.exitCode === null) c.kill("SIGTERM");
  setTimeout(() => process.exit(code), 1500).unref();
};

function run(name, args) {
  const c = spawn(process.execPath, args, { cwd: ROOT, env, stdio: ["ignore", "pipe", "pipe"] });
  children.push(c);
  c.stdout.on("data", (d) => process.stdout.write(d));
  c.stderr.on("data", (d) => process.stderr.write(d));
  c.on("exit", (code) => {
    if (!stopping) {
      console.error(`[he-edit] ${name} stopped (code ${code}); stopping everything.`);
      stop(code ?? 1);
    }
  });
  return c;
}

run("edit helper", [join(ROOT, "scripts/he-edit-server.mjs")]);
run("next dev", [join(ROOT, "node_modules/next/dist/bin/next"), "dev", "-p", "3100", "-H", "localhost"]);

async function ready() {
  const origin = { origin: "http://he.localhost:3100" };
  for (let i = 0; i < 240 && !stopping; i++) {
    try {
      const [a, b] = await Promise.all([
        fetch("http://127.0.0.1:3101/strings", { headers: origin }),
        fetch("http://localhost:3100/"),
      ]);
      if (a.status === 200 && b.status === 200) {
        console.log(`\nEdit the site at ${SITE}\n`);
        return;
      }
    } catch { /* not up yet */ }
    await new Promise((r) => setTimeout(r, 1000));
  }
  if (!stopping) console.error("[he-edit] the site did not come up within 4 minutes.");
}
ready();

process.on("SIGINT", () => stop(0));
process.on("SIGTERM", () => stop(0));
process.on("SIGHUP", () => stop(0));
