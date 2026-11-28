#!/usr/bin/env node
/**
 * Обновляет `updatedAt` у статей перед сборкой.
 *
 * Правила:
 *  - файл изменён в рабочем дереве (git status)      → updatedAt = сегодня;
 *  - файл менялся в последнем коммите (git log -1)   → updatedAt = дата коммита,
 *    если в файле стоит более старая дата.
 *
 * Зачем: `dateModified` в BlogPosting должен отражать реальную правку, иначе
 * Google видит «старую» статью, а дата становится фикцией. Скрипт идемпотентен:
 * если дата уже актуальна, файл не трогается.
 *
 * Запускается автоматически из `build` (см. package.json). Без git (или при
 * отсутствии истории) молча ничего не делает — сборка не падает.
 */
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ARTICLES_DIR = "src/data/articles";
const today = new Date().toISOString().slice(0, 10);

function git(args) {
  try {
    return execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return "";
  }
}

let dirty = new Set();
const status = git(["status", "--porcelain", "--", ARTICLES_DIR]);
for (const line of status.split("\n")) {
  if (!line.trim()) continue;
  const file = line.slice(3).trim().replace(/^"|"$/g, "");
  if (file.endsWith(".ts")) dirty.add(file);
}

const files = readdirSync(ARTICLES_DIR).filter(
  (f) => f.endsWith(".ts") && f !== "index.ts" && f !== "types.ts",
);

let changed = 0;
for (const name of files) {
  const path = join(ARTICLES_DIR, name);
  const src = readFileSync(path, "utf8");
  const match = src.match(/updatedAt:\s*"(\d{4}-\d{2}-\d{2})"/);
  if (!match) continue;

  const current = match[1];
  let next = current;

  if (dirty.has(path) || dirty.has(path.replace(/^\.\//, ""))) {
    next = today;
  } else {
    const commitDate = git(["log", "-1", "--format=%cs", "--", path]);
    if (commitDate && commitDate > next) next = commitDate;
  }

  if (next !== current) {
    writeFileSync(path, src.replace(match[0], `updatedAt: "${next}"`));
    console.log(`updatedAt ${current} → ${next}  ${name}`);
    changed += 1;
  }
}

console.log(changed ? `Обновлено статей: ${changed}` : "Даты статей актуальны");
