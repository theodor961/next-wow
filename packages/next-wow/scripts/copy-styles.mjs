import { cpSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "src", "styles", "next-wow.css");
const destDir = join(root, "dist", "styles");
const dest = join(destDir, "next-wow.css");

mkdirSync(destDir, { recursive: true });
cpSync(src, dest);
console.log("Copied styles → dist/styles/next-wow.css");
