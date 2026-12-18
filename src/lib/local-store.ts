import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { cloneCatalog } from "@/lib/catalog";
import type { Bundle } from "@/lib/types";

const file = path.join(process.cwd(), "data", "store.json");

export async function readLocal(): Promise<Bundle> {
  try {
    const raw = await readFile(file, "utf8");
    return JSON.parse(raw) as Bundle;
  } catch {
    return cloneCatalog();
  }
}

export async function writeLocal(bundle: Bundle) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, JSON.stringify(bundle));
}
