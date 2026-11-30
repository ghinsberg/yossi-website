// Types for he-edit-server.mjs, so its tests are checked.
import type { Server } from "node:http";
export function createEditServer(opts: { dataDir: string; logPath: string }): Server;
