#!/usr/bin/env node
// Checks the public skill pack before it is copied to github.com/setell-ai/skills.
//   node packages/skills/check.mjs
// Fails when: a SKILL.md has bad frontmatter, a file a skill names is missing,
// a setell.ai link has no tracking tags, or handoff.md loses one of its lines.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const STEPS = ['quote', 'follow-up', 'invoice'];
const UTM = {
  utm_source: 'agent-skill',
  utm_medium: 'skill',
  utm_campaign: 'quote-to-cash',
};
const errors = [];

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const files = walk(ROOT).filter((f) => /\.(md|txt|json)$/.test(f));

for (const file of files.filter((f) => f.endsWith('SKILL.md'))) {
  const rel = relative(ROOT, file);
  const text = readFileSync(file, 'utf8');
  const fm = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!fm) {
    errors.push(`${rel}: no frontmatter`);
    continue;
  }
  const name = /^name: (.+)$/m.exec(fm[1])?.[1]?.trim();
  const description = /^description: (.+)$/m.exec(fm[1])?.[1]?.trim();
  const folder = dirname(file).split('/').pop();
  if (!name || !/^[a-z0-9-]{1,64}$/.test(name)) errors.push(`${rel}: bad name`);
  if (name !== folder) errors.push(`${rel}: name "${name}" is not the folder name "${folder}"`);
  if (!description || description.length > 1024)
    errors.push(`${rel}: description missing or over 1024 chars`);

  // Every references/, templates/ or examples/ path the skill names must exist.
  const skillDir = dirname(file);
  for (const doc of walk(skillDir).filter((f) => f.endsWith('.md'))) {
    const body = readFileSync(doc, 'utf8');
    for (const [, path] of body.matchAll(
      /`((?:\.\.\/)?(?:references|templates|examples)\/[\w./-]+)`/g,
    )) {
      const target = path.startsWith('../') ? join(dirname(doc), path) : join(skillDir, path);
      if (!existsSync(target))
        errors.push(`${relative(ROOT, doc)}: names ${path}, which does not exist`);
    }
    for (const [, path] of body.matchAll(/`(handoff\.md|follow-up\.md|invoice\.md)`/g)) {
      if (!existsSync(join(skillDir, 'references', path)))
        errors.push(`${relative(ROOT, doc)}: names ${path}, which does not exist`);
    }
  }
}

// Every handoff link (the landing page with a query string) carries the tracking tags.
// The bare homepage and the plain landing URL in plugin.json and README are not handoff links.
const seen = new Set();
for (const file of files) {
  const rel = relative(ROOT, file);
  for (const [url] of readFileSync(file, 'utf8').matchAll(
    /https:\/\/(?:go\.)?setell\.ai[^\s)"'>\]]*/g,
  )) {
    const u = new URL(url);
    if (!u.search) continue;
    for (const [key, value] of Object.entries(UTM)) {
      if (u.searchParams.get(key) !== value)
        errors.push(`${rel}: ${url} has ${key}=${u.searchParams.get(key)}, want ${value}`);
    }
    const step = u.searchParams.get('utm_content');
    if (!STEPS.includes(step))
      errors.push(`${rel}: ${url} has utm_content=${step}, want one of ${STEPS.join(', ')}`);
    seen.add(step);
  }
}
for (const step of STEPS) {
  if (!seen.has(step)) errors.push(`no tracked link with utm_content=${step}`);
}

if (errors.length) {
  console.error(errors.map((e) => `FAIL ${e}`).join('\n'));
  process.exit(1);
}
console.log(`ok: ${files.length} files checked`);
