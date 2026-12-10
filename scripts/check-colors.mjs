/**
 * Color Token Guardrail (npm run check:colors)
 *
 * Ensures UI components and pages use surface-aware theme tokens (.tk-* / CSS vars)
 * rather than hard-coded text-white / text-black / text-slate-* / text-gray-* /
 * text-neutral-* / inline hex colors outside token stylesheets, canvas/WebGL effects,
 * SVG illustrations, and explicitly scoped [data-surface="dark"] hardware frames.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC_DIR = path.join(ROOT, 'src');

const EXCLUDED_DIRS = new Set(['festival']);
const EXCLUDED_FILES = new Set([
  'SignaturesSoftwareSimulator.tsx',
  'CosmicCanvas3D.tsx',
  'CurvedCodeWaves.tsx',
  'GlobalScrollVideoBackdrop.tsx',
  'PremiumSpaceBackdrop.tsx',
  'EightPmFloatingBalls.tsx',
  'LuxuryCustomCursor.tsx',
  'CosmicWarpSplash.tsx',
  'EightPmSplash.tsx',
  'OnyxGymSplash.tsx',
  // Unused legacy drafts not mounted in App.tsx router
  'HeroSection.tsx',
  'SelectedWorksSection.tsx',
]);

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!EXCLUDED_DIRS.has(entry.name)) walk(full, out);
    } else if (/\.(tsx|ts)$/.test(entry.name) && !EXCLUDED_FILES.has(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

const FORBIDDEN_TEXT_RE = /(?<!selection:)\b(?:text-white(?:\/\d+)?|text-black(?:\/\d+)?|text-(?:slate|gray|neutral)-(?:50|100|200|300|400|500|600|700|800|900|950)(?:\/\d+)?)\b/g;
const FORBIDDEN_HEX_CLASS_RE = /(?<!selection:)\b(?:text|bg)-\[#[0-9a-fA-F]{3,8}\]/g;
const FORBIDDEN_INLINE_COLOR_RE = /style=\{\{[^}]*\bcolor\s*:\s*['"`](#|rgb|white|black)/i;

const violations = [];

for (const filePath of walk(SRC_DIR)) {
  const rel = path.relative(ROOT, filePath).replace(/\\/g, '/');
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);

  // Track simple tag-depth blocks wrapped in data-surface="dark" or theme-preserve-dark,
  // or inside an <svg ...>...</svg> illustration.
  let darkSurfaceDepth = 0;
  let svgDepth = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Simple SVG tracking
    const svgOpens = (line.match(/<svg\b/g) || []).length;
    const svgCloses = (line.match(/<\/svg>/g) || []).length;
    const insideSvg = svgDepth > 0 || svgOpens > 0;
    svgDepth = Math.max(0, svgDepth + svgOpens - svgCloses);

    // Track explicit dark surface / preserve-dark containers
    if (/\bdata-surface="dark"|\btheme-preserve-dark\b/.test(line)) {
      darkSurfaceDepth += 1;
    }

    const insideDarkScope =
      darkSurfaceDepth > 0 ||
      /\bdata-surface="dark"|\btheme-preserve-dark\b/.test(line);

    // Balance div depth inside dark surface if active
    if (darkSurfaceDepth > 0 && !/\bdata-surface="dark"|\btheme-preserve-dark\b/.test(line)) {
      const divOpens = (line.match(/<div\b/g) || []).length;
      const divCloses = (line.match(/<\/div>/g) || []).length;
      if (divCloses > divOpens && darkSurfaceDepth > 0) {
        // Heuristic: reset on matching closing wrapper section/div
        if (/^\s*<\/div>\s*$/.test(line) && darkSurfaceDepth > 1) {
          darkSurfaceDepth -= 1;
        }
      }
    }
    if (/<\/(section|footer|nav|aside)>\s*$/.test(line) && darkSurfaceDepth > 0) {
      darkSurfaceDepth = 0;
    }

    if (insideSvg || insideDarkScope) continue;

    // Allow adaptive photo/edge scrims toggled explicitly by `isDay ?` or radial grid dots
    const isAdaptiveScrim = /\bisDay\s*\?|radial-gradient\(|linear-gradient\(/.test(line);

    for (const match of line.matchAll(FORBIDDEN_TEXT_RE)) {
      // Allow text-black inside saturated gold/emerald fill buttons when paired on bg-amber/emerald fill
      const m = match[0];
      if (m === 'text-black' && /\bbg-(?:amber|yellow|emerald)-[45]00\b/.test(line)) continue;
      if (m === 'text-white' && /\bbg-(?:sky|blue|emerald|indigo|rose)-[67]00\b/.test(line)) continue;
      violations.push(`${rel}:${i + 1}: hard-coded color class "${m}"`);
    }

    if (!isAdaptiveScrim) {
      for (const match of line.matchAll(FORBIDDEN_HEX_CLASS_RE)) {
        violations.push(`${rel}:${i + 1}: hard-coded hex class "${match[0]}"`);
      }
    }

    if (FORBIDDEN_INLINE_COLOR_RE.test(line)) {
      violations.push(`${rel}:${i + 1}: hard-coded inline style color`);
    }
  }
}

if (violations.length > 0) {
  console.error(`\n[check:colors] Found ${violations.length} hard-coded color violation(s):\n`);
  for (const v of violations) console.error(`  - ${v}`);
  console.error('\nUse surface-aware tokens (.tk-text, .tk-muted, .tk-surface, etc.) or wrap intentional dark bezels in data-surface="dark".\n');
  process.exit(1);
}

console.log('[check:colors] OK - all active UI components use theme tokens or scoped data-surface="dark".');
