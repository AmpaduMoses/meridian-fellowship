async (page) => {
  const base = 'http://localhost:5173';
  const sizes = [
    { tag: 'phone', width: 375, height: 812 },
    { tag: 'desktop', width: 1440, height: 900 },
  ];
  const audit = () => {
    const vw = document.documentElement.clientWidth;
    const out = { hscroll: null, offscreen: [], small: [], clipped: [] };
    const de = document.documentElement;
    if (de.scrollWidth > vw + 1 || document.body.scrollWidth > vw + 1) out.hscroll = { scrollWidth: de.scrollWidth, bodyScrollWidth: document.body.scrollWidth, vw };
    const name = (e) => (e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '') + ':' + (e.innerText || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 30));
    const visible = (e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && cs.opacity !== '0' && !e.closest('[inert],[hidden],[aria-hidden=true]') && r.right > 0 && r.left < innerWidth; };
    for (const e of document.querySelectorAll('body *')) {
      if (!visible(e)) continue;
      const r = e.getBoundingClientRect();
      if (r.right > vw + 1 && !e.closest('[data-scroll],.sr-only')) {
        // ignore children of scroll containers
        let p = e.parentElement, inScroll = false;
        while (p) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden' || o === 'clip') { if (p.getBoundingClientRect().right <= vw + 1) { inScroll = true; break; } } p = p.parentElement; }
        if (!inScroll) out.offscreen.push(name(e) + ' right=' + Math.round(r.right));
      }
      if (e.matches('button,a[href],input:not([type=hidden]),select,textarea,[role=button],summary')) {
        if (e.closest('.sr-only') ) continue;
        if (r.width < 44 || r.height < 44) {
          // skip inline links within paragraphs of text
          out.small.push(name(e) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
        }
      }
      const cs = getComputedStyle(e);
      if ((cs.overflow !== 'visible' || cs.overflowX !== 'visible') && cs.overflowX !== 'auto' && cs.overflowX !== 'scroll' && e.children.length === 0 && (e.scrollWidth > e.clientWidth + 2) && e.clientWidth > 0)
        out.clipped.push(name(e) + ' sw=' + e.scrollWidth + ' cw=' + e.clientWidth);
      if (cs.overflowY === 'hidden' && e.scrollHeight > e.clientHeight + 2 && e.clientHeight > 0) out.clipped.push('Y ' + name(e) + ' sh=' + e.scrollHeight + ' ch=' + e.clientHeight);
    }
    // overlaps between interactive elements
    const items = [...document.querySelectorAll('button,a[href],input,select,textarea')].filter(visible);
    out.overlaps = [];
    for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
      const a = items[i], b = items[j];
      if (a.contains(b) || b.contains(a)) continue; if (getComputedStyle(a).position === 'fixed' || getComputedStyle(b).position === 'fixed' || a.closest('.judge-bar,[class*=float],.am-martha-tab,.am-shard-counter,.cookie-banner,.sound-toggle-light') || b.closest('.judge-bar,[class*=float],.am-martha-tab,.am-shard-counter,.cookie-banner,.sound-toggle-light')) continue;
      const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      const w = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left);
      const h = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top);
      if (w > 2 && h > 2) out.overlaps.push(name(a) + ' <> ' + name(b) + ' ' + Math.round(w) + 'x' + Math.round(h));
    }
    return out;
  };
  const results = {};
  const shot = async (tag, label) => {
    const file = `docs/playtest/${tag}-${label}.png`;
    await page.screenshot({ path: file, fullPage: true });
    const a = await page.evaluate(audit);
    results[`${tag} ${label}`] = a;
  };
  const dismissNote = async () => {
    const b = page.getByRole('button', { name: /^(Continue|Accept)$/ });
    for (let k = 0; k < 3; k++) { if (await b.count() && await b.first().isVisible().catch(() => false)) { await b.first().click().catch(() => {}); await page.waitForTimeout(500); } }
  };
  for (const s of sizes) {
    await page.setViewportSize({ width: s.width, height: s.height });
    await page.goto(base + '/');
    await page.evaluate(() => { sessionStorage.clear(); localStorage.clear(); });
    await page.goto(base + '/');
    await page.waitForTimeout(1500);
    await shot(s.tag, '01-home');
    await page.goto(base + '/join');
    await page.waitForTimeout(1200);
    await shot(s.tag, '02-join-welcome');
    await page.getByRole('button', { name: 'BEGIN' }).click();
    await page.waitForTimeout(900);
    await page.locator('#join-name').fill('Judge');
    await shot(s.tag, '03-join-name');
    await page.locator('button[type=submit]').click();
    for (let i = 0; i < 10; i++) {
      await page.waitForTimeout(700);
      if (page.url().includes('/reveal')) break;
      if (i === 5) await shot(s.tag, '04-join-step');
      const opts = page.locator('.join__option');
      if (await opts.count()) {
        const first = opts.first();
        await first.click({ timeout: 3000 }).catch(async () => { await first.click({ force: true }); });
      }
    }
    await page.waitForTimeout(1500);
    results[s.tag + ' url after join'] = page.url();
    await shot(s.tag, '05-reveal-cross');
    await page.locator('.reveal__accept').click();
    await page.waitForTimeout(900);
    await shot(s.tag, '06-reveal-draining');
    await page.waitForSelector('.reveal__processing', { timeout: 15000 }).catch(() => {});
    await shot(s.tag, '07-reveal-processing');
    await page.waitForSelector('.reveal__line', { timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(2500);
    await shot(s.tag, '08-reveal-lines');
    await page.waitForSelector('.reveal__card', { timeout: 40000 }).catch(() => {});
    await page.waitForTimeout(3000);
    await shot(s.tag, '09-reveal-card');
    results[s.tag + ' reveal card present'] = await page.locator('.reveal__card').count();    await page.evaluate(() => { sessionStorage.setItem('meridian.progress.trialWon', '1'); });
    const pages = [
      ['10-archive-home', '/antimeridian?demo=1'],
      ['11-archives', '/antimeridian/archives?demo=1'],
      ['12-writings', '/antimeridian/writings?demo=1'],
      ['13-rituals', '/antimeridian/rituals?demo=1'],
      ['14-correspondence', '/antimeridian/correspondence?demo=1'],
      ['15-shepherds', '/antimeridian/shepherds?demo=1'],
      ['16-lightbearers', '/antimeridian/lightbearers?demo=1'],
      ['17-exposed', '/antimeridian/exposed?demo=1'],
      ['18-membership', '/antimeridian/membership?demo=1'],
      ['19-way-out', '/antimeridian/way-out?demo=1'],
      ['20-game-martha', '/antimeridian/way-out/martha?demo=1'],
      ['21-mirror-room', '/antimeridian/mirror-room?demo=1'],
      ['22-prayer', '/prayer?demo=1'],
    ];
    for (const [label, path] of pages) {
      await page.goto(base + path);
      await page.waitForTimeout(1500);
      await dismissNote();
      await page.waitForTimeout(600);
      results[s.tag + ' ' + label + ' url'] = page.url().replace(base, '');
      await shot(s.tag, label);
    }
  }
  for (const k of Object.keys(results)) { const v = results[k]; if (v && typeof v === 'object') { v.small = (v.small||[]).filter(x=>!/skip-link/.test(x)); v.clipped = (v.clipped||[]).filter(x=>!/skip-link|__sr|sound-toggle-light__text|am-exposed__sr/.test(x)); for (const q of Object.keys(v)) if (!v[q] || (Array.isArray(v[q]) && !v[q].length)) delete v[q]; if (!Object.keys(v).length) delete results[k]; } } return JSON.stringify(results);
}
