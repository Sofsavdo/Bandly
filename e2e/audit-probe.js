// Brauzerda ishlaydigan tekshiruv (e2e/audit.ts uchun). Oddiy JS: tsx o'zgartirmaydi.
(lang) => {
      const W = document.documentElement.clientWidth; const res = [];
      const name = (el) => { const c = (el.className && typeof el.className === 'string') ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : ''; return el.tagName.toLowerCase() + c; };
      const path = (el) => { const a = []; let e = el; for (let i = 0; e && i < 3; i++, e = e.parentElement) a.unshift(name(e)); return a.join(' > '); };
      const scroller = (el) => { for (let e = el.parentElement; e; e = e.parentElement) { const o = getComputedStyle(e).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden' || o === 'clip') return true; } return false; };
      const own = (el) => Array.from(el.childNodes).filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join(' ').trim();
      if (document.documentElement.scrollWidth > W + 1) res.push(['hscroll', `sahifa ${document.documentElement.scrollWidth}px > ${W}px`]);
      for (const el of Array.from(document.querySelectorAll('body *'))) {
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden' || el.closest('[aria-hidden="true"]') || el.tagName === 'svg' || el.closest('svg')) continue;
        const r = el.getBoundingClientRect(); if (r.width <= 2 || r.height <= 2 || el.closest('.sr-only')) continue;
        const sc = scroller(el);
        if (!sc && r.right > W + 1 && cs.position !== 'fixed') res.push(['offscreen', `${path(el)} o‘ng chet ${Math.round(r.right)}px`]);
        const t = own(el);
        if (t && cs.display !== 'inline' && !sc && el.scrollWidth > el.clientWidth + 2 && el.clientWidth > 0 && !['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName)) res.push([cs.overflow.includes('hidden') || cs.textOverflow === 'ellipsis' ? 'clipped' : 'overflow', `${path(el)} «${t.slice(0, 50)}» ${el.scrollWidth}>${el.clientWidth}`]);
        if ((el.tagName === 'BUTTON' || el.classList.contains('btn')) && t) {
          const tops = new Set();
          for (const n of Array.from(el.childNodes)) if (n.nodeType === 3 && n.textContent.trim()) { const rg = document.createRange(); rg.selectNodeContents(n); for (const q of Array.from(rg.getClientRects())) if (q.width > 1) tops.add(Math.round(q.top / 4)); }
          if (tops.size > 2) res.push(['btn-wrap', `${path(el)} «${t.slice(0, 50)}» ${tops.size} qator`]);
        }
      }
      const text = document.body.innerText;
      for (const m of text.match(/\{\d\}|\bundefined\b|\bNaN\b|\b(?:nav|home|lesson|common)\.[a-z][\w.]+/g) ?? []) res.push(['raw', m]);
      if (lang !== 'uz') {
        const uzRe = /[A-Za-z]*[oOgG][‘ʻ][a-z]+|\b(?:uchun|bilan|qiling|kuniga|haftasiga|darslar|bepul|Boshlash|Davom etish|Keyingi|tekshirish|so‘z)\b/;
        const seen = new Set();
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
          const s = n.textContent.trim(); const pe = n.parentElement;
          if (!s || !pe || seen.has(s) || pe.closest('script,style,[lang]:not(html),.lang-picker,.keep-uz,code')) continue;
          const cs = getComputedStyle(pe); if (cs.display === 'none' || cs.visibility === 'hidden') continue;
          if (uzRe.test(s)) { seen.add(s); res.push(['untranslated', `${name(pe)} «${s.slice(0, 80)}»`]); }
        }
      }
      if (['ru', 'kk', 'ky', 'tg'].includes(lang)) {
        const w2 = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        for (let n = w2.nextNode(); n; n = w2.nextNode()) {
          const pe = n.parentElement; if (!pe || pe.closest('script,style,[lang]:not(html),code,.ex-list,.rule-text,.flip-grid,.opts,.q-text,.passage')) continue;
          for (const w of (n.textContent.match(/[A-Za-z‘’ʻ']{4,}/g) || [])) res.push(['latin', w]);
        }
      }
      return { res, links: Array.from(document.querySelectorAll('a[href^="#/"]')).map((a) => a.getAttribute('href')) };
    }
