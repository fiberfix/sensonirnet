/* ─────────────────────────────────────────────
   Sensonir – shared.js
   העתק של shared.js מאתר Fabnir (אותו עיצוב והתנהגות); הוחלפו רק ערכי המותג, והוסר קוד הטפסים
   ───────────────────────────────────────────── */

/* ── 1. Hamburger menu — מגירת צד (2026-08-18: הועתקה מאתר FiberFix) ──
   המגירה נשלפת מהצד של כפתור ההמבורגר, כלומר לפי כיוון השפה (CSS).
   בנוסף, במובייל בלבד: אלמנט ‎.nav-ctl‎ (שפה + תמה) מועבר פיזית לתחתית
   המגירה וחוזר לפינה בדסקטופ — הזזה, לא שכפול, כדי ש-fabSetTheme /
   fabApplyLang ימשיכו למצוא את אותם ID-ים (th-dark/th-light/lg-he/lg-en). */
(function () {
  var hamburger = document.getElementById('hamburger');
  var navLinks  = document.getElementById('navLinks');
  if (!hamburger || !navLinks) return;

  function isMobile(){ return window.matchMedia('(max-width:768px)').matches; }

  /* אייקונים כ-SVG (במקום התווים ☰/✕) — גודל מדויק ויישור אופטי מול הלוגו */
  var IC_MENU  = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>';
  var IC_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  hamburger.innerHTML = IC_MENU;
  hamburger.setAttribute('data-i18n-aria', 'aria_menu');   /* FAB-RV8L: "תפריט" גם באנגלית (fabApplyLang) */

  /* ההצללה על חצי המסך שנשאר גלוי — לחיצה עליה סוגרת */
  var scrim = document.createElement('div');
  scrim.className = 'nav-scrim';
  scrim.setAttribute('aria-hidden', 'true');
  var navEl = document.querySelector('.navbar');
  if (navEl) navEl.insertBefore(scrim, navEl.firstChild);

  /* מגש הכפתורים בתחתית המגירה */
  var tray = document.createElement('div');
  tray.className = 'nav-drawer-ctl';
  navLinks.insertBefore(tray, navLinks.firstChild);   /* ראש התפריט, לא תחתיתו */
  var ctl     = document.querySelector('.nav-corner .nav-ctl') || document.querySelector('.nav-ctl');
  var ctlHome = ctl && ctl.parentNode;
  var ctlNext = ctl && ctl.nextSibling;
  var drawerLogin = navLinks.querySelector('.navbar-login--drawer');
  var loginHome   = drawerLogin && drawerLogin.parentNode;
  var loginNext   = drawerLogin && drawerLogin.nextSibling;
  /* תוויות שפה קצרות במובייל (ניר 18.08): עב'/EN בעברית, HE/EN באנגלית; בדסקטופ נשאר עברית/EN */
  function updateLangLabels(){
    var he = document.getElementById('lg-he'), en = document.getElementById('lg-en');
    if (!he || !en) return;
    var isEn = document.documentElement.getAttribute('lang') === 'en';
    he.textContent = isMobile() ? (isEn ? 'HE' : 'עב\'') : 'עברית';
    en.textContent = 'EN';
  }
  function placeCtl(){
    if (!ctl) return;
    if (isMobile()) {
      if (ctl.parentNode !== tray) tray.appendChild(ctl);
      if (drawerLogin && drawerLogin.parentNode !== tray) tray.appendChild(drawerLogin); /* התחברות מתחת לכפתורים */
    } else {
      if (ctlHome && ctl.parentNode !== ctlHome) ctlHome.insertBefore(ctl, ctlNext);
      if (drawerLogin && loginHome && drawerLogin.parentNode !== loginHome) loginHome.insertBefore(drawerLogin, loginNext);
    }
    updateLangLabels();
    syncInert();   /* FAB-RV5G */
  }
  placeCtl();

  /* אייקון התחברות פרמיום לצד ההמבורגר (מובייל בלבד — ה-CSS מסתיר בדסקטופ) */
  var loginIc = document.createElement('a');
  loginIc.className = 'nav-login-ic';
  loginIc.href = 'download/';
  loginIc.setAttribute('aria-label', 'הורדת SensonirNET');
  loginIc.setAttribute('data-i18n-aria', 'aria_login');   /* FAB-RV8L */
  /* 18.08 (ניר): אייקון משתמש-בעיגול — קריא כ"חשבון/התחברות" (החץ-לדלת נקרא כיציאה) */
  loginIc.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><polyline points="7 10 12 15 17 10"/><path d="M4 20h16"/></svg>';
  hamburger.parentNode.insertBefore(loginIc, hamburger);

  /* FAB-RV5G (15.10): מגירה סגורה במובייל רק מוזזת מחוץ למסך (transform) — הקישורים, כפתורי השפה/התמה וההתחברות
     שבה נשארו בסדר ה-Tab ובעץ הנגישות (~13 עצירות בלתי נראות). inert כשסגורה במובייל; בדסקטופ זה סרגל רגיל. */
  function syncInert(){ if (isMobile() && !navLinks.classList.contains('active')) navLinks.setAttribute('inert', ''); else navLinks.removeAttribute('inert'); }
  function closeMenu() {
    navLinks.classList.remove('active');
    scrim.classList.remove('active');
    document.body.classList.remove('nav-open');
    hamburger.innerHTML = IC_MENU;
    hamburger.setAttribute('aria-expanded', 'false');
    syncInert();
  }
  function openMenu() {
    navLinks.classList.add('active');
    scrim.classList.add('active');
    document.body.classList.add('nav-open');
    hamburger.innerHTML = IC_CLOSE;
    hamburger.setAttribute('aria-expanded', 'true');
    syncInert();
  }

  hamburger.addEventListener('click', function (e) {
    /* stopPropagation חובה: הכפתור מחליף את ה-SVG שבתוכו תוך כדי הטיפול, כך
       ש-e.target כבר מנותק מה-DOM כשמאזין ה"לחיצה בחוץ" מקבל את האירוע —
       ‎hamburger.contains(e.target)‎ היה מחזיר false והתפריט היה נסגר מיד. */
    e.stopPropagation();
    if (navLinks.classList.contains('active')) closeMenu(); else openMenu();
  });
  navLinks.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });
  scrim.addEventListener('click', closeMenu);

  /* סגירה בלחיצה מחוץ למגירה — וגם ב-Escape */
  document.addEventListener('click', function (e) {
    if (!navLinks.classList.contains('active')) return;
    if (navLinks.contains(e.target) || hamburger.contains(e.target)) return;
    closeMenu();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navLinks.classList.contains('active')) closeMenu();
  });

  /* החלפת שפה הופכת את צד הפתיחה — נסגור כדי שהמגירה לא "תעוף" על המסך */
  document.addEventListener('fablang', function () {
    updateLangLabels();
    if (navLinks.classList.contains('active')) closeMenu();
  });
  window.addEventListener('resize', function () {
    placeCtl();
    if (!isMobile() && navLinks.classList.contains('active')) closeMenu();
  });
})();

/* ── 2. Social buttons — מניעת hover בטעינה מחדש ── */
(function () {
  function resetSocialBtns() {
    document.querySelectorAll('.social-btn').forEach(function (btn) {
      btn.classList.add('no-hover');
      setTimeout(function () { btn.classList.remove('no-hover'); }, 350);
    });
  }
  window.addEventListener('pageshow', resetSocialBtns);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) resetSocialBtns();
  });
})();

/* ── 3. Background — "Fabnir Depth Grid" v3 (2026-08-16) ────────────────────
   v1 (aurora) and v2 (silk) both read as wallpaper. v3 is a SCENE:

   a vast 3-D ocean of light-dots — a perspective grid that rolls with layered
   waves like data flowing under glass. Sonar PULSES radiate through the field
   every few seconds and lift the dots they cross into a bright crest. The
   camera breathes slowly, and on desktop it tilts a few degrees toward the
   mouse (parallax), so the surface feels alive and physical.

   THEME-AWARE: deep-cyan dots over graphite in dark; rich signal-blue dots on
   white in light (palette re-bakes the moment html[data-theme] changes —
   nothing to re-wire). Perf: dots are one pre-baked sprite drawn scaled;
   ~1.6k dots desktop / ~700 mobile at a 30fps cap; full stop on hidden tab. */
(function () {
  var canvas = document.getElementById('networkCanvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d', { alpha: true });
  var W, H, RAF, running = false, lastFrame = 0;
  var FRAME_MS = 33;
  var IS_MOB = window.innerWidth < 768;
  /* 2026-08-18 (ניר: "האנימציה במובייל לא נראית פרמיום"): במובייל הקנבס צויר
     ב-60% ונמתח חזרה — הנקודות יצאו רכות ומרוחות. עכשיו 1:1 מול ה-CSS (הקנבס
     הנייד קטן ממילא — פחות פיקסלים לפריים מהדסקטופ), עם שדה צפוף יותר,
     נקודות קטנות יותר בקדמת התמונה, ופריסה צרה שמתאימה למסך אנכי. */
  var RES = IS_MOB ? 1 : 0.85;
  function rnd(a, b) { return a + Math.random() * (b - a); }

  function isLight() { return document.documentElement.getAttribute('data-theme') === 'light'; }

  /* ── palette (re-baked on theme flip) ── */
  var PAL = null, palMode = null;
  function bakeDot(rgb, coreA, glowA) {
    var S = 48, oc = document.createElement('canvas');
    oc.width = oc.height = S;
    var o = oc.getContext('2d'), c = S / 2;
    var g = o.createRadialGradient(c, c, 0, c, c, c);
    g.addColorStop(0, 'rgba(255,255,255,' + coreA + ')');
    g.addColorStop(0.22, 'rgba(' + rgb + ',' + glowA + ')');
    g.addColorStop(1, 'rgba(' + rgb + ',0)');
    o.fillStyle = g; o.fillRect(0, 0, S, S);
    return oc;
  }
  function bakeHalo(rgb, a) {
    var S = 480, oc = document.createElement('canvas');
    oc.width = oc.height = S;
    var o = oc.getContext('2d'), c = S / 2;
    var g = o.createRadialGradient(c, c, 0, c, c, c);
    g.addColorStop(0, 'rgba(' + rgb + ',' + a + ')');
    g.addColorStop(1, 'rgba(' + rgb + ',0)');
    o.fillStyle = g; o.fillRect(0, 0, S, S);
    return oc;
  }
  function makePalette() {
    var light = isLight();
    palMode = light ? 'light' : 'dark';
    canvas.dataset.targetOpacity = light ? '0.85' : '0.95';
    if (canvas.dataset.shown) canvas.style.opacity = canvas.dataset.targetOpacity;
    PAL = light ? {
      dot:   bakeDot('30,134,214', 0.95, 0.55),
      crest: bakeDot('14,116,233', 1.0, 0.8),
      halo:  bakeHalo('120,190,250', 0.14),
      baseA: IS_MOB ? 0.40 : 0.34, lineA: 'rgba(30,134,214,'
    } : {
      dot:   bakeDot('86,190,255', 0.9, 0.5),
      crest: bakeDot('120,225,255', 1.0, 0.85),
      halo:  bakeHalo('30,134,214', 0.15),
      baseA: IS_MOB ? 0.59 : 0.5, lineA: 'rgba(90,200,255,'
    };
  }

  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * RES);
    canvas.height = Math.round(H * RES);
    canvas.style.width = '100%'; canvas.style.height = '100%';
    ctx.setTransform(RES, 0, 0, RES, 0, 0);
  }

  /* ── the grid: COLS×ROWS points on a ground plane, projected in perspective.
     Row 0 is the horizon (far), last row passes the bottom of the screen. ── */
  /* מסך אנכי צר הוא לא מסך רחב: עם ערכי הדסקטופ הנקודות נדחסו לאורך השורות
     אבל השורות עצמן נשארו רחוקות זו מזו — וזה נקרא כקווי-קונטור מתפתלים ולא
     כשדה. במובייל: פחות עמודות, הרבה יותר שורות → מרווח אופקי ≈ מרווח אנכי,
     בדיוק כמו הסריג של הדסקטופ. אותו מספר נקודות בערך, אז אין מחיר ביצועים. */
  var COLS = IS_MOB ? 32 : 56;
  var ROWS = IS_MOB ? 50 : 30;
  var CAM = { fov: 340, horizon: IS_MOB ? 0.30 : 0.34, depth: 1500, spread: IS_MOB ? 2.1 : 2.6 };
  var WAVE_AMP  = IS_MOB ? 0.82 : 1;
  var DOT_NEAR  = IS_MOB ? 6.0 : 8.5;
  var PULSE_MUL = IS_MOB ? 0.55 : 1;     /* על מסך קטן טבעת הסונאר השתלטה על הפריים */

  function waveY(gx, gz, t) {
    /* layered directional waves — the ocean */
    return (
      Math.sin(gx * 2.1 + t * 0.55) * 30 +
      Math.sin(gx * 0.7 - t * 0.32 + gz * 1.9) * 44 +
      Math.sin(gz * 3.1 + t * 0.42) * 22 +
      Math.sin((gx + gz) * 1.3 + t * 0.24) * 18
    );
  }

  /* sonar pulses that travel across the field */
  var pulses = [], nextPulseAt = Date.now() + 2500;
  function spawnPulse() {
    pulses.push({ gx: rnd(0.15, 0.85), gz: rnd(0.2, 0.8), r: 0, v: rnd(0.0045, 0.007), a: 1 });
    nextPulseAt = Date.now() + (IS_MOB ? rnd(6000, 9500) : rnd(3800, 6600));
  }

  /* mouse parallax (desktop) — gentle camera tilt */
  var mx = 0, my = 0, tmx = 0, tmy = 0;
  if (!IS_MOB) {
    window.addEventListener('mousemove', function (e) {
      tmx = (e.clientX / W - 0.5);
      tmy = (e.clientY / H - 0.5);
    }, { passive: true });
  }

  function render(dt) {
    if (palMode !== (isLight() ? 'light' : 'dark')) makePalette();
    ctx.clearRect(0, 0, W, H);
    var t = Date.now() / 1000;

    mx += (tmx - mx) * 0.04 * dt;
    my += (tmy - my) * 0.04 * dt;

    /* ambient halos behind the field */
    var base = Math.max(W, H);
    ctx.drawImage(PAL.halo, W * 0.5 - base * 0.75, H * (isLight() ? 0.05 : 0.0) - base * 0.35, base * 1.5, base * 1.1);

    /* update pulses */
    if (Date.now() > nextPulseAt) spawnPulse();
    for (var p = pulses.length - 1; p >= 0; p--) {
      pulses[p].r += pulses[p].v * dt;
      pulses[p].a = Math.max(0, 1 - pulses[p].r / 0.75);
      if (pulses[p].a <= 0) pulses.splice(p, 1);
    }

    var horizonY = H * CAM.horizon + my * 26;
    var camDrift = Math.sin(t * 0.10) * 40 + mx * 130;

    for (var r = 0; r < ROWS; r++) {
      var fz = r / (ROWS - 1);                  /* 0 far → 1 near */
      var z = (1 - fz) * CAM.depth + 60;
      var scale = CAM.fov / (CAM.fov + z);
      var rowScreenY = horizonY + Math.pow(fz, 1.6) * (H - horizonY + 120);
      var rowAlpha = PAL.baseA * (0.18 + 0.82 * Math.pow(fz, 1.25));
      var dotR = (1.1 + DOT_NEAR * Math.pow(fz, 1.7));

      for (var c2 = 0; c2 < COLS; c2++) {
        var fx = c2 / (COLS - 1);
        var gx = fx * 6.283, gz = fz * 6.283;
        var wy = waveY(gx, gz, t) * scale * 1.35 * WAVE_AMP;

        /* pulses: distance in grid space lifts + brightens the crest ring */
        var crest = 0;
        for (var pu = 0; pu < pulses.length; pu++) {
          var P = pulses[pu];
          var dgx = fx - P.gx, dgz = fz - P.gz;
          var dist = Math.sqrt(dgx * dgx + dgz * dgz);
          var ring = Math.abs(dist - P.r);
          if (ring < 0.06) crest = Math.max(crest, (1 - ring / 0.06) * P.a);
        }

        var x = W / 2 + ((fx - 0.5) * W * CAM.spread) * scale + camDrift * scale;
        var y = rowScreenY + wy - crest * 26 * PULSE_MUL * (0.3 + fz);
        if (x < -30 || x > W + 30) continue;

        var a = rowAlpha * (0.75 + 0.25 * Math.sin(gx * 3 + t * 0.8 + gz * 2));
        var rr = dotR * (1 + crest * 1.15 * PULSE_MUL);
        ctx.globalAlpha = Math.min(1, a + crest * 0.75 * PULSE_MUL);
        ctx.drawImage(crest > 0.04 ? PAL.crest : PAL.dot, x - rr, y - rr, rr * 2, rr * 2);
      }
    }
    ctx.globalAlpha = 1;

    /* horizon glow line */
    var hg = ctx.createLinearGradient(0, horizonY - 40, 0, horizonY + 60);
    hg.addColorStop(0, PAL.lineA + '0)');
    hg.addColorStop(0.55, PAL.lineA + (isLight() ? '0.10' : '0.14') + ')');
    hg.addColorStop(1, PAL.lineA + '0)');
    ctx.fillStyle = hg;
    ctx.fillRect(0, horizonY - 40, W, 100);
  }

  function draw(now) {
    if (!running) return;
    RAF = requestAnimationFrame(draw);
    var elapsed = now - lastFrame;
    if (elapsed < FRAME_MS) return;
    lastFrame = now;
    var dt = elapsed / 16.6667;
    if (dt > 4) dt = 4;
    render(dt);
  }

  /* FAB-RV8L (16.10): site-tools F8 — "הפחתת תנועה" במערכת ⇒ פריים אחד סטטי, בלי לולאה (גם אחרי שינוי גודל/חזרה ללשונית) */
  var RM = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function still() { return !!(RM && RM.matches); }
  function start() { if (running) return; if (still()) { render(1); return; } running = true; lastFrame = 0; RAF = requestAnimationFrame(draw); }
  function stop() { running = false; cancelAnimationFrame(RAF); }

  var _rzT;
  window.addEventListener('resize', function () {
    clearTimeout(_rzT);
    _rzT = setTimeout(function () { resize(); if (!running && !document.hidden) start(); }, 150);
  });
  window.addEventListener('pagehide', stop);
  if (RM) { try { RM.addEventListener('change', function () { if (still()) { stop(); render(1); } else if (!document.hidden) start(); }); } catch (e) {} }
  document.addEventListener('fabtheme', function () { if (!running) render(1); });   /* פריים סטטי מתחלף עם ערכת הצבעים (fabSetTheme) */
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop(); else start();
  });

  makePalette();
  resize();
  /* first-paint: render one frame, then fade the canvas in over the CSS
     backdrop — no more blank flash while the script boots */
  render(1);
  requestAnimationFrame(function () {
    canvas.dataset.shown = '1';
    canvas.style.opacity = canvas.dataset.targetOpacity || '0.95';
  });
  start();
})();

/* ── FABNIR ADDITIONS ─────────────────────────────────────────────
   (2026-08-16) The old "dark-only" canvas gate lived here and force-hid the
   background with an inline display:none — that is why the animation never
   showed in light mode even after the CSS was opened up. The Depth Grid is
   theme-aware (it re-bakes its palette on data-theme changes), so the gate is
   gone for good. */

/* ── FABNIR SITE CORE: i18n + theme + common wiring (all pages) ──
   Each page defines window.FAB_PAGE_T (its own keys) and window.FAB_TITLES
   ({he,en}) BEFORE this file loads. Base keys shared by every page live here. */
var FAB_BASE_T = {
  skip:{he:'דלג לתוכן הראשי',en:'Skip to main content'},
  nav_home:{he:'FiberFix',en:'FiberFix'}, nav_features:{he:'מה בתוכנה',en:'Features'},
  nav_install:{he:'התקנה',en:'Install'}, nav_help:{he:'עזרה',en:'Help'},
  nav_contact:{he:'צור קשר',en:'Contact'},
  nav_cta:{he:'הורדה ל-Windows',en:'Download for Windows'},
  footer_txt:{he:'© FiberFix 2026 · כל הזכויות שמורות',en:'© FiberFix 2026 · All rights reserved'},
  th_dark:{he:'מצב כהה',en:'Dark mode'}, th_light:{he:'מצב בהיר',en:'Light mode'}, aria_theme:{he:'תמה',en:'Theme'}, aria_langsw:{he:'שפה',en:'Language'},
  aria_menu:{he:'תפריט',en:'Menu'}, aria_login:{he:'הורדת SensonirNET',en:'Download SensonirNET'}
};
function fabDict(){ return Object.assign({}, FAB_BASE_T, window.FAB_PAGE_T || {}); }
/* FAB-RV5G (15.10): ‎?lang=en‎ (כל קישורי hreflang="en") — הסניפט שלפני הציור הפך ל-LTR, ואז fabApplyLang קרא רק
   מ-localStorage והחזיר את הדף לעברית (גם לגוגל, שמרנדר בלי אחסון). הפרמטר גובר ונשמר, כמו לחיצה על EN. */
var _fabLangQ = null;
try { var _fabQ = new URLSearchParams(location.search).get('lang'); if (_fabQ === 'en' || _fabQ === 'he') { _fabLangQ = _fabQ; try { localStorage.setItem('fab_site_lang', _fabQ); } catch(e) {} } } catch(e) {}
function fabLang(){ if (_fabLangQ) return _fabLangQ; try{ return localStorage.getItem('fab_site_lang')==='en'?'en':'he'; }catch(e){ return 'he'; } }
function fabTheme(){ try{ return localStorage.getItem('fab_site_theme')==='light'?'light':'dark'; }catch(e){ return 'dark'; } }
function fabApplyLogos(){
  var l=fabLang(), t=fabTheme();
  var src='assets/logo-horizontal-'+l+(t==='light'?'':'-reversed')+'.png';
  document.querySelectorAll('.js-logo,.js-logo-hero').forEach(function(img){ img.src=src; });
}
function fabApplyLang(){
  var l=fabLang(), D=fabDict();
  document.documentElement.setAttribute('lang', l);
  document.documentElement.setAttribute('dir', l==='en'?'ltr':'rtl');
  document.querySelectorAll('[data-i18n]').forEach(function(el){
    var k=el.getAttribute('data-i18n'); if(D[k]) el.textContent=D[k][l];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(function(el){
    var k=el.getAttribute('data-i18n-html'); if(D[k]) el.innerHTML=D[k][l];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(function(el){   /* FAB-RV8L: שמות נגישים לפי השפה */
    var k=el.getAttribute('data-i18n-aria'); if(D[k]) el.setAttribute('aria-label', D[k][l]);
  });
  document.querySelectorAll('[data-i18n-title]').forEach(function(el){   /* FAB-SITE5: tooltip לפי השפה */
    var k=el.getAttribute('data-i18n-title'); if(D[k]) el.setAttribute('title', D[k][l]);
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(function(el){
    var k=el.getAttribute('data-i18n-alt'); if(D[k]) el.setAttribute('alt', D[k][l]);
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(function(el){
    var k=el.getAttribute('data-i18n-ph'); if(D[k]) el.setAttribute('placeholder', D[k][l]);
  });
  var he=document.getElementById('lg-he'), en=document.getElementById('lg-en');
  if(he) he.classList.toggle('on', l==='he');
  if(en) en.classList.toggle('on', l==='en');
  if(he) he.setAttribute('aria-pressed', l==='he' ? 'true' : 'false');   /* FAB-RV8L: המצב הנבחר לא רק בצבע */
  if(en) en.setAttribute('aria-pressed', l==='en' ? 'true' : 'false');
  if(window.FAB_TITLES && window.FAB_TITLES[l]) document.title = window.FAB_TITLES[l];
  /* FAB-SITE6 (25.11): כותרת של שני משפטים נשברת בין המשפטים — כל משפט ב-span.nb (ה-data-i18n למעלה החזיר טקסט פשוט) */
  document.querySelectorAll('.section-header h2,#contact h2,.bk-side h2,.page-head h1').forEach(function(h){
    if(h.children.length) return;
    var parts=(h.textContent||'').trim().match(/[^.!?]+[.!?]+|[^.!?]+$/g);
    if(!parts || parts.length<2) return;
    h.textContent='';
    parts.forEach(function(s,i){ var sp=document.createElement('span'); sp.className='nb'; sp.textContent=s.trim(); h.appendChild(sp); if(i<parts.length-1) h.appendChild(document.createTextNode(' ')); });
  });
  fabApplyLogos();
  try{ document.dispatchEvent(new CustomEvent('fablang',{detail:{lang:l}})); }catch(e){}
}
function fabSetLang(l){ _fabLangQ = (l === 'en' || l === 'he') ? l : null; try{ localStorage.setItem('fab_site_lang', l); }catch(e){} fabApplyLang(); }   /* FAB-RV5G: בחירת המשתמש גוברת על הפרמטר */
function fabSetTheme(t){
  try{ localStorage.setItem('fab_site_theme', t); }catch(e){}
  if(t==='light') document.documentElement.setAttribute('data-theme','light');
  else document.documentElement.removeAttribute('data-theme');
  var d=document.getElementById('th-dark'), li=document.getElementById('th-light');
  if(d) d.classList.toggle('on', t!=='light');
  if(li) li.classList.toggle('on', t==='light');
  if(d) d.setAttribute('aria-pressed', t!=='light' ? 'true' : 'false');   /* FAB-RV8L */
  if(li) li.setAttribute('aria-pressed', t==='light' ? 'true' : 'false');
  try{ document.dispatchEvent(new CustomEvent('fabtheme',{detail:{theme:t}})); }catch(e){}   /* FAB-RV8L: הרקע הסטטי ("הפחתת תנועה") מתעדכן */
  fabApplyLogos();
}
/* FAQ accordion (any page with .faq-q) */
document.querySelectorAll('.faq-q').forEach(function(q){
  q.addEventListener('keydown', function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); q.click(); } });
  q.addEventListener('click', function(){
    var item=q.parentElement, isOpen=item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(function(i){ i.classList.remove('open'); var qq=i.querySelector('.faq-q'); if(qq) qq.setAttribute('aria-expanded','false'); });
    if(!isOpen){ item.classList.add('open'); q.setAttribute('aria-expanded','true'); }
  });
});

/* navbar scroll state */
(function(){
  var nav=document.querySelector('.navbar'); if(!nav) return;
  function upd(){ nav.classList.toggle('navbar--top', window.scrollY < 40); }
  window.addEventListener('scroll', upd, {passive:true});
  upd();
})();
/* boot */
fabSetTheme(fabTheme());
fabApplyLang();
