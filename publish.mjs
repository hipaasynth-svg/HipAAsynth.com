// Copies the built home page to the repo root, which is what GitHub Pages serves.
import { cpSync, rmSync } from "node:fs";

rmSync("assets", { recursive: true, force: true });
cpSync("dist/assets", "assets", { recursive: true });
cpSync("dist/index.html", "index.html");
