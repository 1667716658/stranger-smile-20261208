import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryText =
  "Somewhere, a dog you've never met just did something ridiculous, and the world is briefly better for it.";
// 优先使用平台提供的输出目录，未设置时回退到默认目录。
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const entryPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, `${entryText}\n`, "utf8");
