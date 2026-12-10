import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const BASE_URL = process.env.AUDIT_BASE_URL || 'http://localhost:5173';
const CHROME_PATH =
  process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const args = process.argv.slice(2);
const tagArg = args.find((a) => a.startsWith('--tag='))?.split('=')[1] || 'current';
const routesArg = args.find((a) => a.startsWith('--routes='))?.split('=')[1] || '';
const skipShots = args.includes('--no-screenshots');
const failOnViolations = args.includes('--fail');

const OUT_DIR = path.resolve(process.cwd(), 'audit-output', tagArg);
const SCREENSHOT_DIR = path.join(OUT_DIR, 'screenshots');
fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

const ALL_ROUTES = [
  { path: '/', label: 'Home' },
  { path: '/product', label: 'Modules' },
  { path: '/demo', label: 'Live Demo' },
  { path: '/pricing', label: 'Pricing' },
  { path: '/support', label: 'Support' },
  { path: '/about', label: 'About' },
  { path: '/download', label: 'Download' },
  { path: '/multi-counter', label: '2-Counter Sync' },
  { path: '/inventory-pro', label: 'Inventory Pro' },
  { path: '/restaurant', label: 'Restaurant OS' },
  { path: '/8pm', label: '8PM Pool' },
  { path: '/onyx-gym', label: 'ONYX Gym' },
  { path: '/privacy', label: 'Privacy Policy' },
  { path: '/developer-policy', label: 'Developer Policy' },
  { path: '/developer-registration', label: 'Developer Reg' },
];

const ROUTES = routesArg
  ? ALL_ROUTES.filter((r) => routesArg.split(',').includes(r.path))
  : ALL_ROUTES;

const THEMES = ['day', 'night'];
const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 375, height: 812 },
];

async function scrollAndSettle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    const h = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    for (let y = 0; y <= h; y += 520) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 30));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(750);
}

async function dismissSplashIfPresent(page) {
  for (const label of ['ESC // SKIP', 'SKIP', 'Skip', 'Skip Splash']) {
    const btn = page.locator(`button:has-text("${label}")`).first();
    if (await btn.isVisible().catch(() => false)) {
      await btn.click().catch(() => {});
      await page.waitForTimeout(180);
    }
  }
}

async function saveFullOrViewportShot(page, outPath) {
  if (skipShots || !outPath) return;
  const totalHeight = await page.evaluate(() =>
    Math.max(document.body.scrollHeight, document.documentElement.scrollHeight)
  );
  const canFull = totalHeight <= 14500;
  try {
    await page.screenshot({
      path: outPath,
      fullPage: canFull,
      animations: 'disabled',
    });
  } catch {
    await page.screenshot({
      path: outPath,
      fullPage: false,
      animations: 'disabled',
    });
  }
}

async function captureBgBands(page, viewportHeight) {
  await page.evaluate(() => {
    window.scrollTo(0, 0);
    const prev = document.getElementById('audit-temp-hide');
    if (prev) prev.remove();
    const style = document.createElement('style');
    style.id = 'audit-temp-hide';
    style.textContent = [
      'html body *:not(.simulator-scope):not(.simulator-scope *) {',
      '  transition: none !important;',
      '  animation-play-state: paused !important;',
      '  color: transparent !important;',
      '  -webkit-text-fill-color: transparent !important;',
      '  text-shadow: none !important;',
      '}',
      'html body *::placeholder { color: transparent !important; -webkit-text-fill-color: transparent !important; }',
      'html body .bg-clip-text, html body [class*="bg-clip-text"], html body .tk-gold-grad { opacity: 0 !important; visibility: hidden !important; }',
      'html body .animate-ping { opacity: 0 !important; }',
    ].join('\n');
    document.head.appendChild(style);
  });
  await page.waitForTimeout(60);

  // First capture a clean band at y=0 for fixed foreground elements (navbars, floating widgets)
  const fixedBuf = await page.screenshot({ fullPage: false, animations: 'disabled' });
  const fixedBand = { offsetY: 0, height: viewportHeight, isFixedBand: true, dataUrl: 'data:image/png;base64,' + fixedBuf.toString('base64') };

  // Next, hide fixed foreground navbars/floating widgets (leaving full-screen fixed backgrounds at z-0 untouched) so they never occlude scrolled content
  await page.evaluate(() => {
    const els = document.querySelectorAll('header, nav, .fixed');
    els.forEach((el) => {
      const st = getComputedStyle(el);
      if (st.position !== 'fixed') return;
      const r = el.getBoundingClientRect();
      // Only hide foreground floating chrome (small bars/widgets with pointer events or high z-index), not full-screen bg backdrops
      const isBackdrop = r.width >= window.innerWidth * 0.95 && r.height >= window.innerHeight * 0.95 && st.pointerEvents === 'none';
      if (!isBackdrop && st.visibility !== 'hidden') {
        el.setAttribute('data-audit-was-vis', el.style.visibility || '');
        el.style.setProperty('visibility', 'hidden', 'important');
        el.setAttribute('data-audit-hid-fixed', '1');
      }
    });
  });
  await page.waitForTimeout(40);

  const totalHeight = await page.evaluate(() =>
    Math.max(document.body.scrollHeight, document.documentElement.scrollHeight)
  );

  // Single full-page screenshot when safely under Chromium's 16384px limit
  if (totalHeight <= 13500) {
    try {
      const buf = await page.screenshot({ fullPage: true, animations: 'disabled' });
      return [fixedBand, { offsetY: 0, height: totalHeight, dataUrl: 'data:image/png;base64,' + buf.toString('base64') }];
    } catch {
      // Fallback to viewport bands below
    }
  }

  // Banded viewport capture for ultra-tall pages
  const bands = [fixedBand];
  const step = Math.max(400, viewportHeight - 60);
  for (let y = 0; y < totalHeight; y += step) {
    const actualY = await page.evaluate((targetY) => {
      window.scrollTo(0, targetY);
      return window.scrollY;
    }, y);
    await page.waitForTimeout(45);
    const buf = await page.screenshot({ fullPage: false, animations: 'disabled' });
    bands.push({
      offsetY: actualY,
      height: viewportHeight,
      dataUrl: 'data:image/png;base64,' + buf.toString('base64'),
    });
    if (actualY + viewportHeight >= totalHeight - 2) break;
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  return bands;
}

async function cleanupAuditStyles(page) {
  await page.evaluate(() => {
    const s = document.getElementById('audit-temp-hide');
    if (s) s.remove();
    document.querySelectorAll('[data-audit-hid-fixed]').forEach((el) => {
      const prev = el.getAttribute('data-audit-was-vis') || '';
      if (prev) el.style.visibility = prev;
      else el.style.removeProperty('visibility');
      el.removeAttribute('data-audit-was-vis');
      el.removeAttribute('data-audit-hid-fixed');
    });
  });
}

async function collectVisibleItemsInBrowser(page, theme, scopeSelector = null) {
  return page.evaluate(
    ({ currentTheme, scopeSel }) => {
      function parseRGBA(str) {
        const m = str.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/);
        if (!m) return { r: 0, g: 0, b: 0, a: 0 };
        return { r: Number(m[1]), g: Number(m[2]), b: Number(m[3]), a: m[4] === undefined ? 1 : Number(m[4]) };
      }

      function effectiveOpacity(el) {
        let op = 1;
        let cur = el;
        while (cur && cur.nodeType === 1) {
          op *= Number(getComputedStyle(cur).opacity || '1');
          if (op <= 0.04) return 0;
          cur = cur.parentElement;
        }
        return op;
      }

      function isFixedAncestor(el) {
        let cur = el;
        while (cur && cur.nodeType === 1) {
          const pos = getComputedStyle(cur).position;
          if (pos === 'fixed' || pos === 'sticky') return true;
          cur = cur.parentElement;
        }
        return false;
      }

      function buildSelector(el) {
        const tag = el.tagName.toLowerCase();
        const id = el.id ? `#${el.id}` : '';
        const cls =
          typeof el.className === 'string' && el.className.trim()
            ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.')
            : '';
        return `${tag}${id}${cls}`.slice(0, 90);
      }

      function hasVisualBgOrBlur(el) {
        let cur = el;
        while (cur && cur.nodeType === 1) {
          const st = getComputedStyle(cur);
          if (
            (st.backgroundImage && st.backgroundImage !== 'none') ||
            (st.backdropFilter && st.backdropFilter !== 'none') ||
            (st.webkitBackdropFilter && st.webkitBackdropFilter !== 'none')
          ) {
            return true;
          }
          cur = cur.parentElement;
        }
        return false;
      }

      function walkBgColor(el) {
        const layers = [];
        let cur = el;
        while (cur && cur.nodeType === 1) {
          const bg = parseRGBA(getComputedStyle(cur).backgroundColor);
          if (bg.a > 0) layers.push(bg);
          cur = cur.parentElement;
        }
        let out = currentTheme === 'day' ? { r: 250, g: 247, b: 242 } : { r: 7, g: 8, b: 11 };
        for (let i = layers.length - 1; i >= 0; i--) {
          const l = layers[i];
          out = {
            r: Math.round(l.r * l.a + out.r * (1 - l.a)),
            g: Math.round(l.g * l.a + out.g * (1 - l.a)),
            b: Math.round(l.b * l.a + out.b * (1 - l.a)),
          };
        }
        return out;
      }

      const rootEl = scopeSel ? document.querySelector(scopeSel) : document.body;
      if (!rootEl) return [];

      const seenText = new Set();
      const collected = [];
      const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT);
      let node;

      while ((node = walker.nextNode())) {
        const rawTxt = node.nodeValue?.replace(/\s+/g, ' ').trim();
        if (!rawTxt || !/[A-Za-z0-9\u0900-\u097F]/.test(rawTxt)) continue;
        let el = node.parentElement;
        if (!el) continue;
        if (el.closest('.simulator-scope, [aria-hidden="true"], .rolling-char-bottom, script, style')) continue;

        const rollingWrap = el.closest('.rolling-text');
        let measureEl = el;
        let txt = rawTxt;
        let rect;

        if (rollingWrap) {
          if (seenText.has(rollingWrap)) continue;
          seenText.add(rollingWrap);
          measureEl = rollingWrap;
          txt = rollingWrap.innerText.replace(/\s+/g, ' ').trim();
          rect = rollingWrap.getBoundingClientRect();
        } else {
          // Use Range around the text node clipped to element box (for truncated text nodes inside overflow-hidden containers)
          const range = document.createRange();
          range.selectNodeContents(node);
          const rangeRect = range.getBoundingClientRect();
          const elRect = el.getBoundingClientRect();
          if (rangeRect.width >= 2 && rangeRect.height >= 2 && elRect.width >= 2 && elRect.height >= 2) {
            const left = Math.max(rangeRect.left, elRect.left);
            const top = Math.max(rangeRect.top, elRect.top);
            const right = Math.min(rangeRect.right, elRect.right);
            const bottom = Math.min(rangeRect.bottom, elRect.bottom);
            rect =
              right - left >= 2 && bottom - top >= 2
                ? { left, top, right, bottom, width: right - left, height: bottom - top }
                : elRect;
          } else {
            rect = rangeRect.width >= 2 && rangeRect.height >= 2 ? rangeRect : elRect;
          }
          const key = `${el.tagName}:${Math.round(rect.left)}:${Math.round(rect.top)}:${txt.slice(0, 20)}`;
          if (seenText.has(key)) continue;
          seenText.add(key);
        }

        if (rect.width < 2 || rect.height < 2) continue;
        const st = getComputedStyle(measureEl);
        if (st.display === 'none' || st.visibility === 'hidden') continue;
        const op = effectiveOpacity(measureEl);
        if (op <= 0.05) continue;

        const fontSize = parseFloat(st.fontSize) || 14;
        const fontWeight = parseInt(st.fontWeight, 10) || 400;
        const isLarge = fontSize >= 24 || (fontSize >= 18.66 && fontWeight >= 700);
        const minReq = isLarge ? 3.0 : 4.5;
        const fg = parseRGBA(st.color);
        const fgWithAlpha = { r: fg.r, g: fg.g, b: fg.b, a: fg.a * op };
        const walkBg = walkBgColor(measureEl);
        const fixed = isFixedAncestor(measureEl);
        const absRect = {
          x: rect.left + (fixed ? 0 : window.scrollX),
          y: rect.top + (fixed ? 0 : window.scrollY),
          w: rect.width,
          h: rect.height,
        };
        const needsPixel =
          hasVisualBgOrBlur(measureEl) ||
          !!measureEl.closest('section, header, footer, main')?.querySelector('img, video');

        const isBgClipText =
          st.webkitBackgroundClip === 'text' ||
          st.backgroundClip === 'text' ||
          (typeof measureEl.className === 'string' && measureEl.className.includes('bg-clip-text'));

        let gradientStops = null;
        if (isBgClipText && st.backgroundImage && st.backgroundImage.includes('gradient')) {
          gradientStops = [...st.backgroundImage.matchAll(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/g)].map(
            (m) => ({ r: Number(m[1]), g: Number(m[2]), b: Number(m[3]), a: op })
          );
        }

        collected.push({
          kind: 'text',
          selector: buildSelector(measureEl),
          text: txt.slice(0, 64),
          minReq,
          fgWithAlpha,
          walkBg,
          absRect,
          isFixed: fixed,
          needsPixel,
          gradientStops,
        });
      }

      // Check visible form controls (input, textarea, select) text AND border contrast
      rootEl.querySelectorAll('input, textarea, select').forEach((inp) => {
        if (inp.closest('.simulator-scope, [aria-hidden="true"]')) return;
        const rect = inp.getBoundingClientRect();
        if (rect.width < 8 || rect.height < 8) return;
        const st = getComputedStyle(inp);
        if (st.display === 'none' || st.visibility === 'hidden') return;
        const op = effectiveOpacity(inp);
        if (op <= 0.05) return;
        const fixed = isFixedAncestor(inp);
        const walkBg = walkBgColor(inp);
        const absRect = {
          x: rect.left + (fixed ? 0 : window.scrollX),
          y: rect.top + (fixed ? 0 : window.scrollY),
          w: rect.width,
          h: rect.height,
        };
        const isNonTextWidget =
          inp.tagName === 'INPUT' && ['checkbox', 'radio', 'range', 'hidden', 'color', 'file'].includes((inp.type || '').toLowerCase());
        if (!isNonTextWidget) {
          const fg = parseRGBA(st.color);
          collected.push({
            kind: 'input-text',
            selector: buildSelector(inp) + '[input]',
            text: (inp.value || inp.getAttribute('placeholder') || inp.tagName).slice(0, 48),
            minReq: 4.5,
            fgWithAlpha: { r: fg.r, g: fg.g, b: fg.b, a: fg.a * op },
            walkBg,
            absRect,
            isFixed: fixed,
            needsPixel: hasVisualBgOrBlur(inp),
            gradientStops: null,
          });
        }

        const bw = parseFloat(st.borderTopWidth) || 0;
        const bc = parseRGBA(st.borderTopColor);
        if (bw >= 1 && bc.a > 0.05) {
          const parentBg = inp.parentElement ? walkBgColor(inp.parentElement) : walkBg;
          collected.push({
            kind: 'control-border',
            selector: buildSelector(inp) + '[border]',
            text: `border(${inp.getAttribute('placeholder') || inp.tagName})`.slice(0, 48),
            minReq: 3.0,
            fgWithAlpha: { r: bc.r, g: bc.g, b: bc.b, a: bc.a * op },
            walkBg: parentBg,
            absRect,
            isFixed: fixed,
            needsPixel: false,
            gradientStops: null,
          });
        }
      });

      return collected;
    },
    { currentTheme: theme, scopeSel: scopeSelector }
  );
}

async function evaluateContrastAgainstBands(page, items, bands) {
  return page.evaluate(
    async ({ itemsList, bgBands }) => {
      function relLum(r, g, b) {
        const [rs, gs, bs] = [r, g, b].map((v) => {
          const c = v / 255;
          return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
        });
        return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
      }

      function contrastRatio(fg, bg) {
        const l1 = relLum(fg.r, fg.g, fg.b);
        const l2 = relLum(bg.r, bg.g, bg.b);
        return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      }

      function compositeOver(fg, bg) {
        const a = Math.max(0, Math.min(1, fg.a));
        return {
          r: Math.round(fg.r * a + bg.r * (1 - a)),
          g: Math.round(fg.g * a + bg.g * (1 - a)),
          b: Math.round(fg.b * a + bg.b * (1 - a)),
        };
      }

      function toHex({ r, g, b }) {
        return (
          '#' +
          [r, g, b]
            .map((x) => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0'))
            .join('')
        );
      }

      const decodedBands = [];
      for (const b of bgBands) {
        try {
          const img = new Image();
          img.src = b.dataUrl;
          await new Promise((res, rej) => {
            img.onload = res;
            img.onerror = rej;
          });
          const c = document.createElement('canvas');
          c.width = img.width;
          c.height = img.height;
          const ctx = c.getContext('2d', { willReadFrequently: true });
          ctx.drawImage(img, 0, 0);
          decodedBands.push({ offsetY: b.offsetY, height: c.height, width: c.width, isFixedBand: !!b.isFixedBand, ctx });
        } catch {}
      }

      function pickBand(item) {
        if (decodedBands.length === 0) return null;
        if (item.isFixed) return decodedBands.find((b) => b.isFixedBand) || decodedBands[0];
        const contentBands = decodedBands.filter((b) => !b.isFixedBand);
        const list = contentBands.length > 0 ? contentBands : decodedBands;
        const midY = item.absRect.y + item.absRect.h / 2;
        for (const b of list) {
          if (midY >= b.offsetY && midY < b.offsetY + b.height) return b;
        }
        return list[list.length - 1];
      }

      function sampleWorstBg(item, fgWithAlpha) {
        const band = pickBand(item);
        if (!band) return null;
        const relY = item.isFixed ? item.absRect.y : item.absRect.y - band.offsetY;
        const x0 = Math.max(0, Math.floor(item.absRect.x) + 1);
        const y0 = Math.max(0, Math.floor(relY) + 1);
        const x1 = Math.min(band.width - 1, Math.ceil(item.absRect.x + item.absRect.w) - 1);
        const y1 = Math.min(band.height - 1, Math.ceil(relY + item.absRect.h) - 1);
        if (x1 <= x0 || y1 <= y0) return null;

        let worstRatio = Infinity;
        let worstBg = item.walkBg;
        for (let ry = 0; ry < 3; ry++) {
          const py = Math.round(y0 + ((y1 - y0) * (ry + 0.5)) / 3);
          for (let rx = 0; rx < 4; rx++) {
            const px = Math.round(x0 + ((x1 - x0) * (rx + 0.5)) / 4);
            const d = band.ctx.getImageData(px, py, 1, 1).data;
            const bg = { r: d[0], g: d[1], b: d[2] };
            const effFg = compositeOver(fgWithAlpha, bg);
            const cr = contrastRatio(effFg, bg);
            if (cr < worstRatio) {
              worstRatio = cr;
              worstBg = bg;
            }
          }
        }
        return { worstRatio, worstBg };
      }

      const failures = [];
      for (const item of itemsList) {
        if (item.gradientStops && item.gradientStops.length > 0) {
          const sampled = item.needsPixel
            ? sampleWorstBg(item, { r: 0, g: 0, b: 0, a: 1 })
            : null;
          const bg = sampled ? sampled.worstBg : item.walkBg;
          let minStopRatio = Infinity;
          let worstStop = item.gradientStops[0];
          for (const s of item.gradientStops) {
            const effS = compositeOver(s, bg);
            const cr = contrastRatio(effS, bg);
            if (cr < minStopRatio) {
              minStopRatio = cr;
              worstStop = effS;
            }
          }
          if (minStopRatio < item.minReq) {
            failures.push({
              selector: item.selector,
              text: item.text,
              fg: toHex(worstStop),
              bg: toHex(bg),
              ratio: Number(minStopRatio.toFixed(2)),
              required: item.minReq,
            });
          }
          continue;
        }

        let bg = item.walkBg;
        let effFg = compositeOver(item.fgWithAlpha, bg);
        let ratio = contrastRatio(effFg, bg);

        if (item.needsPixel) {
          const sampled = sampleWorstBg(item, item.fgWithAlpha);
          if (sampled) {
            // Authoritative rendered pixel behind the hidden text (covers gradients, glass blur, images, scrims)
            ratio = sampled.worstRatio;
            bg = sampled.worstBg;
            effFg = compositeOver(item.fgWithAlpha, bg);
          }
        }

        if (ratio < item.minReq) {
          failures.push({
            selector: item.selector,
            text: item.text,
            fg: toHex(effFg),
            bg: toHex(bg),
            ratio: Number(ratio.toFixed(2)),
            required: item.minReq,
          });
        }
      }
      return failures;
    },
    { itemsList: items, bgBands: bands }
  );
}

async function runInteractiveChecks(page, theme, viewport) {
  const interactiveFailures = [];

  if (viewport.name !== 'desktop') return interactiveFailures;

  // 1. Hover & focus spot-checks on primary CTA / navigation buttons
  const hoverTargets = ['button:has-text("Launch")', 'button:has-text("LIVE DEMO")', 'nav button'];
  for (const sel of hoverTargets) {
    const loc = page.locator(sel).first();
    if (await loc.isVisible().catch(() => false)) {
      await loc.hover().catch(() => {});
      await page.waitForTimeout(80);
      const hoveredOk = await loc.evaluate((el) => {
        const st = getComputedStyle(el);
        return st.opacity !== '0' && st.visibility !== 'hidden';
      });
      if (!hoveredOk) {
        interactiveFailures.push({
          selector: sel,
          text: 'hover visibility check',
          fg: '#000',
          bg: '#000',
          ratio: 0,
          required: 4.5,
        });
      }
    }
  }

  // 2. Keyboard focus ring check
  await page.keyboard.press('Tab').catch(() => {});
  await page.waitForTimeout(60);

  // 3. Open Software Suite dropdown & audit its popup text in real pixels
  const suiteBtn = page.locator('button:has-text("Software Suite")').first();
  if (await suiteBtn.isVisible().catch(() => false)) {
    await suiteBtn.click().catch(() => {});
    await page.waitForTimeout(180);
    if (!skipShots) {
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, `interactive_dropdown_${theme}.png`),
        animations: 'disabled',
      });
    }
    const items = await collectVisibleItemsInBrowser(page, theme);
    const ddItems = items.filter((i) => i.isFixed && i.absRect.y > 50 && i.absRect.y < 520);
    if (ddItems.length > 0) {
      const bands = await captureBgBands(page, viewport.height);
      const ddFails = await evaluateContrastAgainstBands(page, ddItems, bands);
      await cleanupAuditStyles(page);
      interactiveFailures.push(...ddFails.map((f) => ({ ...f, selector: `[dropdown] ${f.selector}` })));
    }
    await suiteBtn.click().catch(() => {});
    await page.waitForTimeout(100);
  }

  // 4. Open Siggy chat widget & audit open drawer contrast + screenshot
  const siggyDock = page.locator('[title*="Signatures AI Copilot"]').first();
  if (await siggyDock.isVisible().catch(() => false)) {
    await siggyDock.click().catch(() => {});
    await page.mouse.move(8, 8).catch(() => {});
    await page.waitForTimeout(240);
    if (!skipShots) {
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, `interactive_siggy-open_${theme}.png`),
        animations: 'disabled',
      });
    }
    const sigItems = await collectVisibleItemsInBrowser(page, theme);
    const drawerItems = sigItems.filter(
      (i) => i.isFixed && i.absRect.x > viewport.width - 460 && i.absRect.y > viewport.height - 620
    );
    if (drawerItems.length > 0) {
      const bands = await captureBgBands(page, viewport.height);
      const sFails = await evaluateContrastAgainstBands(page, drawerItems, bands);
      await cleanupAuditStyles(page);
      interactiveFailures.push(...sFails.map((f) => ({ ...f, selector: `[siggy-drawer] ${f.selector}` })));
    }
    await page.locator('[title="Minimize Helper"]').click().catch(() => {});
  }

  return interactiveFailures;
}

async function auditPass(page, route, theme, viewport) {
  await page.setViewportSize({ width: viewport.width, height: viewport.height });
  await page.addInitScript((t) => {
    try {
      localStorage.setItem('sb-theme', t);
    } catch {}
  }, theme);

  const url = `${BASE_URL}${route.path}`;
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await dismissSplashIfPresent(page);
  await scrollAndSettle(page);

  const shotName = `${route.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}_${theme}_${viewport.name}.png`;
  const shotPath = path.join(SCREENSHOT_DIR, shotName);
  await saveFullOrViewportShot(page, shotPath);

  if (route.path === '/product' && viewport.name === 'desktop' && !skipShots) {
    const banner = page
      .locator(':has-text("8 PM Pool & Snooker Club Management")')
      .locator('xpath=ancestor-or-self::div[contains(@class,"rounded-2xl")][1]')
      .first();
    if (await banner.isVisible().catch(() => false)) {
      const box = await banner.boundingBox();
      if (box) {
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, `zoom_8pm-banner_${theme}.png`),
          clip: box,
          animations: 'disabled',
        });
      }
    }
  }

  let interactiveFailures = [];
  if (route.path === '/') {
    interactiveFailures = await runInteractiveChecks(page, theme, viewport);
  }

  await page.mouse.move(8, 8).catch(() => {});
  await page.evaluate(() => {
    document.querySelectorAll('.animate-marquee').forEach((el) => {
      el.style.animationPlayState = 'paused';
    });
  });
  const preCollected = await collectVisibleItemsInBrowser(page, theme);
  const bands = await captureBgBands(page, viewport.height);
  const failures = await evaluateContrastAgainstBands(page, preCollected, bands);
  await cleanupAuditStyles(page);

  const enrichedFailures = [...failures, ...interactiveFailures].map((f) => ({
    route: route.path,
    label: route.label,
    theme,
    viewport: viewport.name,
    ...f,
    screenshot: shotName,
  }));

  return {
    route: route.path,
    label: route.label,
    theme,
    viewport: viewport.name,
    checkedCount: preCollected.length,
    failureCount: enrichedFailures.length,
    failures: enrichedFailures,
    screenshot: shotName,
  };
}

async function main() {
  const browser = await chromium.launch({
    executablePath: fs.existsSync(CHROME_PATH) ? CHROME_PATH : undefined,
    headless: true,
  });

  const summary = [];
  const allFailures = [];

  try {
    for (const viewport of VIEWPORTS) {
      for (const theme of THEMES) {
        for (const route of ROUTES) {
          const context = await browser.newContext({
            viewport: { width: viewport.width, height: viewport.height },
          });
          const page = await context.newPage();
          const res = await auditPass(page, route, theme, viewport);
          summary.push({
            route: res.route,
            label: res.label,
            theme: res.theme,
            viewport: res.viewport,
            checkedCount: res.checkedCount,
            failureCount: res.failureCount,
            screenshot: res.screenshot,
          });
          allFailures.push(...res.failures);
          await context.close();
          console.log(
            `[${res.theme.toUpperCase().padEnd(5)} | ${res.viewport.padEnd(7)}] ${res.route.padEnd(24)} checked=${String(res.checkedCount).padStart(3)} failures=${res.failureCount}`
          );
        }
      }
    }

    const qCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const qPage = await qCtx.newPage();
    await qPage.goto(`${BASE_URL}/?theme=day`, { waitUntil: 'domcontentloaded' });
    const themeDayAttr = await qPage.evaluate(() => document.documentElement.dataset.theme);
    await qPage.goto(`${BASE_URL}/?theme=night`, { waitUntil: 'domcontentloaded' });
    const themeNightAttr = await qPage.evaluate(() => document.documentElement.dataset.theme);
    await qCtx.close();
    console.log(`Query override check: ?theme=day -> ${themeDayAttr}, ?theme=night -> ${themeNightAttr}`);
  } finally {
    await browser.close();
  }

  const report = {
    tag: tagArg,
    generatedAt: new Date().toISOString(),
    totalChecks: summary.reduce((s, r) => s + r.checkedCount, 0),
    totalFailures: allFailures.length,
    summary,
    failures: allFailures,
  };

  const jsonPath = path.join(OUT_DIR, 'report.json');
  fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2));
  console.log(`\nSaved JSON report -> ${jsonPath}`);
  console.log(`Total checked elements: ${report.totalChecks}, Total contrast failures: ${report.totalFailures}`);

  if (allFailures.length > 0) {
    console.log('\nSample failures:');
    for (const f of allFailures.slice(0, 35)) {
      console.log(
        `  - [${f.theme}/${f.viewport}] ${f.route} | ${f.ratio}:1 (<${f.required}:1) | fg=${f.fg} bg=${f.bg} | "${f.text}" | ${f.selector}`
      );
    }
  }

  if (failOnViolations && allFailures.length > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
