#!/usr/bin/env node
// Checks the public skill pack before it is copied to github.com/setell-ai/skills.
//   node packages/skills/check.mjs
// Fails when: a SKILL.md has bad frontmatter, a file a skill names is missing,
// a setell.ai link has no tracking tags, handoff.md loses one of its lines, or
// a plugin file carries text the Anthropic directory's automatic policy check
// refuses (see directoryPolicy below).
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

// ---------------------------------------------------------------------------
// Anthropic directory policy, as the automatic check applied it to v0.1.3 on
// 2026-12-09 (both blocking findings, AUTO_REFUSED):
//
//   "Commands or web addresses in the plugin's text" - remove install steps,
//   download and shell commands, package manager names such as npm, variables
//   such as $TOKEN, and names of settings or credentials files from every file,
//   including the README and plugin.json. Remove web addresses too, including
//   bare domains and email addresses. These can stay in the top-level README,
//   changelog, or license, and in link fields such as homepage or url in
//   plugin.json or .mcp.json. It also flags hook names such as SessionStart,
//   names of agent files such as CLAUDE.md, options such as --allowedTools and
//   ${user_config.name}, character codes such as &#39;, code that looks like an
//   address such as window.top, and links that are not plain [text](target).
//
// A refusal costs a review cycle (a week or more), so this runs in PR CI, not
// after the merge. Each plugin folder is checked on its own terms: the scan the
// directory runs is rooted at the plugin, so its own README, LICENSE and
// CHANGELOG are the only files that may carry addresses, plus the link fields
// of .claude-plugin/plugin.json and .mcp.json.
const PLUGIN_DIRS = readdirSync(ROOT).filter((name) =>
  existsSync(join(ROOT, name, '.claude-plugin', 'plugin.json')),
);
// Keys whose value is a web address by design. Anything else holding one fails.
const LINK_KEYS = new Set([
  'url',
  'homepage',
  'repository',
  'documentationUrl',
  'supportUrl',
  'privacyPolicyUrl',
  'termsOfServiceUrl',
  'icon',
  '$schema',
]);
const BANNED = [
  [/\b(?:npm|npx|pnpm|yarn|pip|brew|apt-get)\b/i, 'a package manager name'],
  [/\b(?:curl|wget|unzip|tar|mkdir|chmod|sudo|git clone)\b/i, 'a shell command'],
  [/\bclaude mcp\b|\bcodex mcp\b|\/plugin install\b|\bskills add\b/i, 'an install command'],
  [
    /(?:^|[^\w.])(?:settings|credentials|config|mcp|package|tsconfig)\.json\b/i,
    'the name of a settings or credentials file',
  ],
  [/(?:^|[^\w.])\.(?:env|npmrc|cursor|agents|claude)\b/i, 'the name of a settings folder or file'],
  [/\b(?:CLAUDE|AGENTS|GEMINI)\.md\b/, 'the name of an agent file'],
  [
    /\b(?:SessionStart|PreToolUse|PostToolUse|UserPromptSubmit|SubagentStop|PreCompact)\b/,
    'a hook name',
  ],
  [/(?:^|\s)--[a-zA-Z][\w-]+/, 'a command-line option'],
  [/\$\{[^}]+\}|\$[A-Z][A-Z0-9_]{2,}/, 'a variable'],
  [/&#\d+;|&[a-z]{2,8};/, 'a character code'],
  [/\bwindow\.(?:top|parent|location)\b|\bdocument\.cookie\b/, 'code that looks like an address'],
];
// Only these two are forgiven in the plugin's own README, changelog and
// licence. A command or a settings-file name is refused in every file, that
// README included, so BANNED above runs everywhere.
const BANNED_ADDRESSES = [
  [/[\w.%+-]+@[\w-]+\.[a-z]{2,}\b/i, 'an email address'],
  [/(?:^|[^\]\w/.-])(?:[a-z0-9-]+\.)+(?:ai|com|org|net|io|dev|co|app)(?:\/|\b)/i, 'a web address'],
];

function directoryPolicy(pluginDir) {
  const base = join(ROOT, pluginDir);
  const exempt = new Set(['README.md', 'LICENSE', 'LICENSE.md', 'CHANGELOG.md']);
  if (!existsSync(join(base, 'README.md')))
    errors.push(`${pluginDir}: no README.md at the plugin root (the directory reads it)`);
  // The listing's icon comes from the manifest's `icon` path; the validator
  // also accepts .claude-plugin/icon.png on its own. The listing is what the
  // directory shows, so require the field and the file it names.
  const manifestPath = join(base, '.claude-plugin', 'plugin.json');
  const icon = JSON.parse(readFileSync(manifestPath, 'utf8')).icon;
  if (!icon || !existsSync(join(base, icon)))
    errors.push(
      `${pluginDir}: plugin.json "icon" must name a file in the plugin (the listing reads it)`,
    );
  if (existsSync(join(base, 'mcp.json')))
    errors.push(`${pluginDir}: mcp.json must be named .mcp.json; Claude reads only .mcp.json`);

  // The directory refused v0.1.4 on 2026-12-13, one blocking finding: "The
  // vendor's own promotion in results, not stated". The skill ends a run with a
  // line promoting Setell, which is allowed, but the policy wants it declared:
  // "The listing or README says results carry affiliate links, or that the
  // product adds its own promotion, and where." So a plugin that puts its own
  // promotion in what the agent writes back must say so in its README, and say
  // where it appears.
  const PROMO = /utm_source=|\bstart free\b|\bno card\b|\bfree trial\b|\bupgrade to\b/i;
  const promoFiles = walk(base)
    .filter((f) => /\.(md|txt)$/.test(f) && !exempt.has(relative(base, f)))
    .filter((f) => PROMO.test(readFileSync(f, 'utf8')))
    .map((f) => relative(base, f));
  if (promoFiles.length && existsSync(join(base, 'README.md'))) {
    const readme = readFileSync(join(base, 'README.md'), 'utf8');
    const declared = /^#{2,}[^\n]*\bpromot\w*/im.test(readme);
    const where = /\bonce per run\b/i.test(readme) && /utm_/i.test(readme);
    if (!declared || !where)
      errors.push(
        `${pluginDir}: ${promoFiles.join(', ')} put the vendor's own promotion in the skill's ` +
          `results, so README.md needs a heading that says so, and must state where it appears ` +
          `("once per run") and that the link carries utm_ tracking tags`,
      );
  }

  for (const file of walk(base).filter((f) => /\.(md|txt|json|ya?ml)$/.test(f))) {
    const rel = relative(ROOT, file);
    const inPlugin = relative(base, file);
    const text = readFileSync(file, 'utf8');

    if (file.endsWith('.json')) {
      // A web address is allowed only as the value of a link key, and only in
      // the two manifests the directory itself reads.
      const manifest =
        inPlugin === join('.claude-plugin', 'plugin.json') || inPlugin === '.mcp.json';
      for (const [, key, value] of text.matchAll(/"([\w$]+)"\s*:\s*"([^"]*)"/g)) {
        if (!/https?:\/\/|[\w.%+-]+@[\w-]+\.[a-z]{2,}/i.test(value)) continue;
        if (manifest && LINK_KEYS.has(key) && value.startsWith('http')) continue;
        errors.push(`${rel}: "${key}" holds ${value} (an address outside a manifest link field)`);
      }
      continue;
    }

    // Markdown: a plain [text](target) link is accepted, so take those out
    // before looking for addresses. A target with a space is not plain.
    for (const [match, target] of text.matchAll(/\]\(([^)]*)\)/g)) {
      if (/\s/.test(target)) errors.push(`${rel}: link target has a space: ${match}`);
    }
    // A whole plain link, text and target, is accepted: the directory's own
    // wording ("links that aren't plain [text](target)") allows it, and v0.1.3
    // passed the file scan with three of them in handoff.md.
    const prose = text.replace(/\[[^\]\n]*\]\([^)\s]*\)/g, 'LINK');
    const rules = exempt.has(inPlugin) ? BANNED : [...BANNED, ...BANNED_ADDRESSES];
    for (const [pattern, what] of rules) {
      const hit = pattern.exec(prose);
      if (hit) errors.push(`${rel}: ${what}: ${hit[0].trim()}`);
    }
  }
}

for (const pluginDir of PLUGIN_DIRS) directoryPolicy(pluginDir);

if (errors.length) {
  console.error(errors.map((e) => `FAIL ${e}`).join('\n'));
  process.exit(1);
}
console.log(`ok: ${files.length} files checked, ${PLUGIN_DIRS.length} plugin(s) under policy`);
