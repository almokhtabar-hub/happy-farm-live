/* ================================================================
   المزاريظة — المزارع v5 (مرسوم باليد على مرجع FarmVille)
   ألوان مأخوذة من المرجع نفسه · تظليل بلوكات ناعم · مفيش حدود سودة
   الرسم ٤× ثم تصغير → حواف ناعمة زي الرسم المرسوم
   ================================================================ */
(function () {
  'use strict';

  const C = {
    hat: '#ffdf33', hatHi: '#fff3a0', hatMid: '#ffd21a', hatSh: '#ee9c16', hatDeep: '#bd6a1a',
    band: '#a8551a', bandSh: '#7d3a0e',
    hair: '#4a3009', hairHi: '#6b4a1c', hairSh: '#2e1c04',
    skin: '#f7c08d', skinHi: '#ffe3bd', skinMid: '#eaa972', skinSh: '#c47c4c', skinDeep: '#9c5528',
    mus: '#552e1b', musHi: '#7a4a2c', musSh: '#341a0c',
    shirt: '#e8281a', shirtHi: '#ff6a4a', shirtSh: '#b81607', shirtDeep: '#7d0d02',
    den: '#1e9bf0', denHi: '#57c8ff', denMid: '#0b74cf', denSh: '#0a49a8', denDeep: '#062a72',
    boot: '#a6632f', bootHi: '#c8874a', bootSh: '#6f3c15', bootDeep: '#4a2508',
    eye: '#2e1c0c'
  };

  const S = 4; // معامل الرسم

  /* ---------- أدوات ---------- */
  function p(g, fn) { g.beginPath(); fn(g); g.closePath(); }
  function fill(g, fn, col) { p(g, fn); g.fillStyle = col; g.fill(); }
  // تعبئة بتدرّج داخل شكل مقصوص
  function gradFill(g, fn, stops, x0, y0, x1, y1) {
    g.save(); p(g, fn); g.clip();
    const gd = g.createLinearGradient(x0, y0, x1, y1);
    for (const st of stops) gd.addColorStop(st[0], st[1]);
    g.fillStyle = gd; g.fillRect(-200, -300, 400, 400);
    g.restore();
  }
  // بقعة ناعمة (ظل/نور) جوه شكل مقصوص
  function soft(g, clipFn, cx, cy, r, col, a) {
    g.save(); p(g, clipFn); g.clip();
    const rg = g.createRadialGradient(cx, cy, 0, cx, cy, r);
    rg.addColorStop(0, col.replace('A', a));
    rg.addColorStop(1, col.replace('A', 0));
    g.fillStyle = rg; g.fillRect(-200, -300, 400, 400);
    g.restore();
  }
  function ell(g, x, y, rx, ry, rot) { g.beginPath(); g.ellipse(x, y, rx, ry, rot || 0, 0, 7); g.closePath(); }
  function rr(g, x, y, w, h, r) {
    const q = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + q, y); g.lineTo(x + w - q, y); g.quadraticCurveTo(x + w, y, x + w, y + q);
    g.lineTo(x + w, y + h - q); g.quadraticCurveTo(x + w, y + h, x + w - q, y + h);
    g.lineTo(x + q, y + h); g.quadraticCurveTo(x, y + h, x, y + h - q);
    g.lineTo(x, y + q); g.quadraticCurveTo(x, y, x + q, y);
    g.closePath();
  }

  /* ================= الأجزاء (إحداثيات التصميم، القدم عند 0) ================= */

  // الجزمة
  function boot(g, x, y, flip) {
    g.save(); g.translate(x, y); if (flip) g.scale(-1, 1);
    const shape = gg => {
      gg.moveTo(-5.6, 0);
      gg.lineTo(-5.6, -5.4);
      gg.bezierCurveTo(-5.6, -9.4, -2.6, -11.2, 1.2, -11.2);
      gg.bezierCurveTo(5.2, -11.2, 7.2, -9.6, 7.2, -6.2);
      gg.bezierCurveTo(7.2, -2.2, 4.4, 0, 0, 0);
      gg.closePath();
    };
    gradFill(g, shape, [[0, C.bootHi], [.45, C.boot], [1, C.bootSh]], -5, -11, 7, 0);
    soft(g, shape, 2.2, -2.2, 6, 'rgba(60,28,6,A)', .45);
    soft(g, shape, -2.4, -8.4, 5, 'rgba(255,226,190,A)', .5);
    // نعل
    fill(g, gg => { gg.moveTo(-6, -0.4); gg.lineTo(7.6, -0.4); gg.lineTo(7.2, -2.2); gg.lineTo(-5.6, -2.2); gg.closePath(); }, C.bootDeep);
    // لمعة
    fill(g, gg => ell(gg, -2.2, -8.6, 2.6, 1.5, -.25), 'rgba(255,240,214,.55)');
    g.restore();
  }

  // رجل (فخذ + سمانة) — أصل الإحداثيات عند الفخذ
  function leg(g, ang, back) {
    g.save(); g.rotate(ang);
    const H = 23, W = 11.5;
    const shape = gg => {
      gg.moveTo(-W / 2, -1);
      gg.bezierCurveTo(-W / 2 - .8, H * .42, -W / 2 - .6, H * .74, -W / 2 + .4, H);
      gg.lineTo(W / 2 - .4, H);
      gg.bezierCurveTo(W / 2 + .8, H * .74, W / 2 + .9, H * .42, W / 2, -1);
      gg.closePath();
    };
    const base = back ? '#0b62bd' : C.den;
    gradFill(g, shape, [[0, back ? '#4aa8e8' : C.denHi], [.35, base], [1, back ? C.denDeep : C.denSh]], -W / 2, 0, W / 2, H);
    // ظل جوه الرجل من الناحية اليمين
    soft(g, shape, W * .52, H * .62, W * .8, 'rgba(4,26,86,A)', .55);
    // نور على الجنب الشمال
    soft(g, shape, -W * .42, H * .3, W * .7, 'rgba(190,240,255,A)', .5);
    // كرمشة الركبة
    fill(g, gg => { gg.moveTo(-W * .34, H * .5); gg.quadraticCurveTo(0, H * .5 - 2.2, W * .34, H * .5 + .4); gg.lineTo(W * .34, H * .5 + 1.4); gg.quadraticCurveTo(0, H * .5 - .8, -W * .34, H * .5 + 1.2); gg.closePath(); },
      'rgba(4,26,86,.28)');
    // خط الجناب
    fill(g, gg => { gg.moveTo(W * .1, 0); gg.lineTo(W * .12, H * .96); gg.lineTo(W * .2, H * .96); gg.lineTo(W * .18, 0); gg.closePath(); },
      'rgba(4,26,86,.18)');
    g.restore();
  }

  // دراع — أصل الإحداثيات عند الكتف
  function arm(g, ang, back) {
    g.save(); g.rotate(ang);
    const W = 8.4, SH = 13.5; // طول الكم
    // كم القميص
    const sleeve = gg => {
      gg.moveTo(-W / 2, -2.6);
      gg.bezierCurveTo(-W / 2 - 1.2, SH * .45, -W / 2 - 1.6, SH - 2.4, -W / 2 - .6, SH);
      gg.bezierCurveTo(-1, SH + 1.6, 1, SH + 1.6, W / 2 + .6, SH);
      gg.bezierCurveTo(W / 2 + 1.6, SH - 2.4, W / 2 + 1.2, SH * .45, W / 2, -2.6);
      gg.closePath();
    };
    const shBase = back ? '#b3140a' : C.shirt;
    gradFill(g, sleeve, [[0, back ? '#e02a18' : C.shirtHi], [.4, shBase], [1, back ? C.shirtDeep : C.shirtSh]], -W / 2, 0, W / 2, SH);
    soft(g, sleeve, W * .5, SH * .6, W * .9, 'rgba(90,8,2,A)', .5);
    soft(g, sleeve, -W * .45, SH * .28, W * .7, 'rgba(255,210,180,A)', .42);
    // كفّة الكم المطوية
    const cuff = gg => {
      gg.moveTo(-W / 2 - .8, SH - 3.2);
      gg.bezierCurveTo(-W * .2, SH - 1.4, W * .2, SH - 1.4, W / 2 + .8, SH - 3.2);
      gg.lineTo(W / 2 + 1.2, SH + .6);
      gg.bezierCurveTo(W * .2, SH + 2.4, -W * .2, SH + 2.4, -W / 2 - 1.2, SH + .6);
      gg.closePath();
    };
    gradFill(g, cuff, [[0, '#ff7454'], [1, back ? '#a81208' : '#c01c0c']], 0, SH - 3, 0, SH + 2);
    // ساعد
    const fore = gg => {
      gg.moveTo(-W * .36, SH + .4);
      gg.bezierCurveTo(-W * .4, SH + 6, -W * .34, SH + 10, -W * .3, SH + 13);
      gg.bezierCurveTo(-1, SH + 14.4, 1, SH + 14.4, W * .3, SH + 13);
      gg.bezierCurveTo(W * .34, SH + 10, W * .4, SH + 6, W * .36, SH + .4);
      gg.closePath();
    };
    gradFill(g, fore, [[0, back ? '#e6a878' : C.skinHi], [.5, back ? '#d29a68' : C.skin], [1, back ? '#b87b4e' : C.skinSh]], -3, SH, 3, SH + 14);
    soft(g, fore, 2, SH + 11, 5, 'rgba(140,70,30,A)', .45);
    // إيد
    const hand = gg => {
      gg.moveTo(-W * .34, SH + 12.4);
      gg.bezierCurveTo(-W * .5, SH + 17, -W * .34, SH + 21.4, 0, SH + 21.4);
      gg.bezierCurveTo(W * .34, SH + 21.4, W * .5, SH + 17, W * .34, SH + 12.4);
      gg.closePath();
    };
    gradFill(g, hand, [[0, back ? '#e6a878' : C.skinHi], [.6, back ? '#d29a68' : C.skin], [1, back ? '#b87b4e' : C.skinSh]], -3, SH + 12, 3, SH + 22);
    soft(g, hand, 1.6, SH + 18, 4.4, 'rgba(140,70,30,A)', .4);
    // صوابع
    g.save(); g.globalAlpha = .35; g.strokeStyle = '#a86038'; g.lineWidth = .9; g.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const yy = SH + 16 + i * 1.9;
      g.beginPath(); g.moveTo(-W * .2, yy); g.quadraticCurveTo(0, yy + .9, W * .2, yy); g.stroke();
    }
    g.restore();
    g.restore();
  }

  // الجسم (قميص + أفرول)
  function torso(g, side) {
    const W = side ? 11.5 : 15, TOP = -62, BOT = -34;
    // قميص
    const shirt = gg => {
      gg.moveTo(-W, BOT);
      gg.bezierCurveTo(-W - 1.4, TOP + 14, -W + .4, TOP + 3, -W * .52, TOP - .6);
      gg.bezierCurveTo(-2, TOP - 2.6, 2, TOP - 2.6, W * .52, TOP - .6);
      gg.bezierCurveTo(W - .4, TOP + 3, W + 1.4, TOP + 14, W, BOT);
      gg.closePath();
    };
    gradFill(g, shirt, [[0, C.shirtHi], [.42, C.shirt], [1, C.shirtSh]], -W, TOP, W, BOT);
    soft(g, shirt, W * .62, BOT - 6, W * .9, 'rgba(90,8,2,A)', .55);
    soft(g, shirt, -W * .6, TOP + 8, W * .8, 'rgba(255,214,190,A)', .45);
    // رقبة
    const neck = gg => {
      gg.moveTo(-4.4, TOP - 6.4);
      gg.bezierCurveTo(-4.6, TOP + 2, -5, TOP + 4, -5.4, TOP + 5.4);
      gg.lineTo(5.4, TOP + 5.4);
      gg.bezierCurveTo(5, TOP + 4, 4.6, TOP + 2, 4.4, TOP - 6.4);
      gg.closePath();
    };
    gradFill(g, neck, [[0, C.skinHi], [.6, C.skinMid], [1, C.skinSh]], -4, TOP - 6, 4, TOP + 5);
    soft(g, neck, 2.4, TOP + 2, 5, 'rgba(120,60,20,A)', .5);
    // ياقة
    if (!side) {
      fill(g, gg => { gg.moveTo(-4.8, TOP - .8); gg.quadraticCurveTo(0, TOP + 2.2, 4.8, TOP - .8); gg.quadraticCurveTo(0, TOP + 5.4, -4.8, TOP - .8); gg.closePath(); },
        '#d4381f');
    }
    // ظل تحت الذقن على الياقة
    soft(g, shirt, 0, TOP + 1, 8, 'rgba(70,6,0,A)', .5);
    // كرمشات تحت الإبط
    g.save(); g.globalAlpha = .22;
    fill(g, gg => { gg.moveTo(-W * .82, TOP + 12); gg.quadraticCurveTo(-W * .55, TOP + 16, -W * .5, BOT - 6); gg.lineTo(-W * .6, BOT - 6); gg.quadraticCurveTo(-W * .66, TOP + 16, -W * .88, TOP + 13); gg.closePath(); }, '#5c0800');
    fill(g, gg => { gg.moveTo(W * .82, TOP + 12); gg.quadraticCurveTo(W * .55, TOP + 16, W * .5, BOT - 6); gg.lineTo(W * .6, BOT - 6); gg.quadraticCurveTo(W * .66, TOP + 16, W * .88, TOP + 13); gg.closePath(); }, '#5c0800');
    g.restore();
    // أفرول
    const BW = side ? 9.2 : 10.2;
    const bib = gg => {
      gg.moveTo(-BW, BOT + 1.4);
      gg.lineTo(BW, BOT + 1.4);
      gg.lineTo(BW + .4, -52.6);
      gg.bezierCurveTo(BW * .5, -50.4, -BW * .5, -50.4, -BW - .4, -52.6);
      gg.closePath();
    };
    gradFill(g, bib, [[0, C.denHi], [.38, C.den], [1, C.denSh]], -BW, -53, BW, BOT);
    soft(g, bib, BW * .72, BOT - 8, BW * .9, 'rgba(4,26,86,A)', .55);
    soft(g, bib, -BW * .55, -48, BW * .8, 'rgba(200,245,255,A)', .45);
    // كرمشات الأفرول
    g.save(); g.globalAlpha = .3;
    fill(g, gg => { gg.moveTo(-BW * .5, -47); gg.quadraticCurveTo(-BW * .2, -42, -BW * .34, BOT); gg.lineTo(-BW * .12, BOT); gg.quadraticCurveTo(0, -42, -BW * .28, -47); gg.closePath(); }, '#062a72');
    g.restore();
    // جيب الصدر
    if (!side) {
      g.save(); g.globalAlpha = .45;
      fill(g, gg => { gg.moveTo(-5.4, -46.6); gg.lineTo(5.4, -46.6); gg.lineTo(5, -40.4); gg.quadraticCurveTo(0, -39.4, -5, -40.4); gg.closePath(); }, '#3fb8ff');
      g.restore();
      g.save(); g.globalAlpha = .35; g.strokeStyle = '#062a72'; g.lineWidth = .9;
      g.beginPath(); g.moveTo(-5.4, -46.6); g.lineTo(5.4, -46.6); g.stroke(); g.restore();
    }
    // ظل تحت حافة الأفرول عند الوسط
    g.save(); g.globalAlpha = .35;
    fill(g, gg => { gg.moveTo(-BW, -38.6); gg.quadraticCurveTo(0, -36.6, BW, -38.6); gg.lineTo(BW, -37.4); gg.quadraticCurveTo(0, -35.4, -BW, -37.4); gg.closePath(); }, '#04164a');
    g.restore();
    // حمالات
    const stW = 4.2;
    if (!side) {
      for (const sx of [-1, 1]) {
        const x0 = sx * BW * .62, x1 = sx * (BW * .74);
        const strap = gg => {
          gg.moveTo(x0 - stW / 2, -51.6);
          gg.lineTo(x1 - stW / 2 + (sx > 0 ? .6 : -.6), -63.4);
          gg.lineTo(x1 + stW / 2 + (sx > 0 ? .6 : -.6), -63.4);
          gg.lineTo(x0 + stW / 2, -51.6);
          gg.closePath();
        };
        gradFill(g, strap, [[0, C.denHi], [.5, C.den], [1, C.denSh]], x0, -63, x1, -51);
        // إبزيم
        fill(g, gg => rr(gg, x0 - 1.9, -51.4, 3.8, 2.6, .7), '#e8b83a');
        fill(g, gg => rr(gg, x0 - 1.4, -50.9, 2.8, 1.5, .5), '#8a6410');
      }
    } else {
      fill(g, gg => { gg.moveTo(-2.6, -51.6); gg.lineTo(-3.6, -63); gg.lineTo(.4, -63); gg.lineTo(1.2, -51.6); gg.closePath(); }, C.den);
    }
  }

  // الراس
  const HCY = -77.2, HRX = 13.0, HRY = 14.2;
  function head(g) {
    // ودان
    for (const sx of [-1, 1]) {
      const ear = gg => ell(gg, sx * (HRX - .6), HCY + 2.6, 3.1, 4.2);
      gradFill(g, ear, [[0, C.skinHi], [.6, C.skinMid], [1, C.skinSh]], sx * 8, HCY - 2, sx * 16, HCY + 7);
      soft(g, ear, sx * (HRX - 1.4), HCY + 2.4, 3.4, 'rgba(150,80,35,A)', .45);
    }
    // الوش
    const face = gg => ell(gg, 0, HCY, HRX, HRY);
    gradFill(g, face, [[0, C.skinHi], [.42, C.skin], [1, C.skinMid]], -HRX, HCY - HRY, HRX, HCY + HRY);
    soft(g, face, HRX * .72, HCY + 5, HRX, 'rgba(150,80,35,A)', .5);
    soft(g, face, -HRX * .5, HCY - 3, HRX * .8, 'rgba(255,240,220,A)', .5);
    // ظل تحت القبعة
    soft(g, face, 0, HCY - HRY * .62, HRX * 1.05, 'rgba(120,70,30,A)', .22);
    // خدود
    g.save(); g.globalAlpha = .30;
    fill(g, gg => ell(gg, -6.4, HCY + 4.6, 3.4, 2.3), '#f08a5e');
    fill(g, gg => ell(gg, 6.4, HCY + 4.6, 3.4, 2.3), '#f08a5e');
    g.restore();
  }

  function faceFront(g) {
    const ey = HCY - 1.8, ex = 5.1;
    for (const sx of [-1, 1]) {
      // عين
      fill(g, gg => ell(gg, sx * ex, ey, 2.7, 3.1), '#fffdf6');
      fill(g, gg => ell(gg, sx * ex + .3, ey + .5, 1.55, 1.95), C.eye);
      fill(g, gg => ell(gg, sx * ex - .3, ey - .7, .7, .8), '#ffffff');
      // حاجب
      fill(g, gg => { gg.moveTo(sx * ex - 2.6, ey - 4.6); gg.quadraticCurveTo(sx * ex, ey - 6.2, sx * ex + 2.6, ey - 4.4); gg.lineTo(sx * ex + 2.6, ey - 3.4); gg.quadraticCurveTo(sx * ex, ey - 5, sx * ex - 2.6, ey - 3.6); gg.closePath(); }, C.hair);
    }
    // مناخير
    const nose = gg => {
      gg.moveTo(-1.2, HCY + .6);
      gg.bezierCurveTo(-2.4, HCY + 3.2, -1.6, HCY + 4.6, 0, HCY + 4.8);
      gg.bezierCurveTo(1.8, HCY + 4.6, 2.4, HCY + 3, 1.4, HCY + .6);
      gg.closePath();
    };
    gradFill(g, nose, [[0, '#ffe0b8'], [1, '#dc9a68']], -2, HCY, 2, HCY + 5);
    soft(g, nose, 0, HCY + 4.4, 2.6, 'rgba(140,70,30,A)', .5);
    // شنب
    const mus = gg => {
      gg.moveTo(-6.6, HCY + 5.4);
      gg.bezierCurveTo(-6.8, HCY + 3.4, -3.2, HCY + 2.8, -.5, HCY + 4.4);
      gg.bezierCurveTo(1.3, HCY + 3.8, 3.2, HCY + 3.6, 4.6, HCY + 4.4);
      gg.bezierCurveTo(6.4, HCY + 3.8, 6.8, HCY + 4.2, 6.6, HCY + 5.6);
      gg.bezierCurveTo(5.9, HCY + 7.8, 2.6, HCY + 8.4, 0, HCY + 7.2);
      gg.bezierCurveTo(-2.6, HCY + 8.4, -5.9, HCY + 7.8, -6.6, HCY + 5.4);
      gg.closePath();
    };
    gradFill(g, mus, [[0, C.musHi], [.5, C.mus], [1, C.musSh]], 0, HCY + 2, 0, HCY + 9);
    soft(g, mus, -2, HCY + 4.6, 4.4, 'rgba(255,210,170,A)', .35);
    // بق
    g.save(); g.globalAlpha = .55;
    fill(g, gg => { gg.moveTo(-2.4, HCY + 8.6); gg.quadraticCurveTo(0, HCY + 10.4, 2.4, HCY + 8.6); gg.quadraticCurveTo(0, HCY + 9.6, -2.4, HCY + 8.6); gg.closePath(); }, '#8d4a2e');
    g.restore();
  }

  function hat(g) {
    const BYY = -90.8;
    // شعر تحت القبعة
    const hair = gg => {
      gg.moveTo(-12.6, BYY + 7.6);
      gg.bezierCurveTo(-13.4, BYY - 2.6, -7.8, BYY - 6, 0, BYY - 5.8);
      gg.bezierCurveTo(7.8, BYY - 6, 13.4, BYY - 2.6, 12.6, BYY + 7.6);
      gg.bezierCurveTo(7.6, BYY + 4.2, -7.6, BYY + 4.2, -12.6, BYY + 7.6);
      gg.closePath();
    };
    gradFill(g, hair, [[0, C.hairHi], [.5, C.hair], [1, C.hairSh]], -12, BYY - 6, 12, BYY + 8);
    // التاج
    const crown = gg => {
      gg.moveTo(-9.6, BYY + 2.2);
      gg.bezierCurveTo(-10.2, BYY - 7.6, -6.4, BYY - 11.6, 0, BYY - 11.6);
      gg.bezierCurveTo(6.4, BYY - 11.6, 10.2, BYY - 7.6, 9.4, BYY + 2.2);
      gg.closePath();
    };
    gradFill(g, crown, [[0, C.hatHi], [.34, C.hat], [1, C.hatMid]], -9, BYY - 13, 9, BYY + 2);
    soft(g, crown, 7.6, BYY - 2, 7.4, 'rgba(190,90,10,A)', .55);
    soft(g, crown, -3.6, BYY - 8, 6, 'rgba(255,255,220,A)', .5);
    // شريط
    const band = gg => {
      gg.moveTo(-9.6, BYY - .6);
      gg.bezierCurveTo(-5, BYY - 3, 5, BYY - 3, 9.6, BYY - .6);
      gg.lineTo(9.4, BYY + 2.4);
      gg.bezierCurveTo(5, BYY + .6, -5, BYY + .6, -9.4, BYY + 2.4);
      gg.closePath();
    };
    gradFill(g, band, [[0, '#c9701f'], [1, C.bandSh]], 0, BYY - 3, 0, BYY + 3);
    // الحافة
    const brim = gg => {
      gg.moveTo(-19.4, BYY + 5.4);
      gg.bezierCurveTo(-17, BYY + 1.8, -9, BYY + .2, 0, BYY + .2);
      gg.bezierCurveTo(9, BYY + .2, 17, BYY + 1.8, 19.4, BYY + 5.4);
      gg.bezierCurveTo(17.4, BYY + 9.8, 9.4, BYY + 11.8, 0, BYY + 11.8);
      gg.bezierCurveTo(-9.4, BYY + 11.8, -17.4, BYY + 9.8, -19.4, BYY + 5.4);
      gg.closePath();
    };
    gradFill(g, brim, [[0, C.hatHi], [.3, C.hat], [.72, C.hatMid], [1, C.hatSh]], -20, BYY - 1, 20, BYY + 13);
    soft(g, brim, 10, BYY + 9, 13, 'rgba(190,90,10,A)', .6);
    soft(g, brim, -8, BYY + 3.4, 11, 'rgba(255,255,220,A)', .55);
    // سماكة الحافة الأمامية
    fill(g, gg => {
      gg.moveTo(-19.4, BYY + 5.4);
      gg.bezierCurveTo(-17.4, BYY + 9.8, -9.4, BYY + 11.8, 0, BYY + 11.8);
      gg.bezierCurveTo(9.4, BYY + 11.8, 17.4, BYY + 9.8, 19.4, BYY + 5.4);
      gg.bezierCurveTo(16.4, BYY + 8, 8.6, BYY + 9.2, 0, BYY + 9.2);
      gg.bezierCurveTo(-8.6, BYY + 9.2, -16.4, BYY + 8, -19.4, BYY + 5.4);
      gg.closePath();
    }, 'rgba(200,120,20,.55)');
    // لمعة على الحافة
    fill(g, gg => ell(gg, -7.6, BYY + 3.2, 5.8, 1.6, -.16), 'rgba(255,252,214,.6)');
  }

  /* ================= التجميع ================= */
  function paintChar(g, dir, ph, walk) {
    const t = ph / 8 * Math.PI * 2;
    const s = walk ? Math.sin(t) : 0;
    const bob = walk ? -Math.abs(Math.cos(t)) * 1.6 : 0;
    const legA = s * .34, legB = -s * .34;
    const armA = -s * .30, armB = s * .30;

    g.save(); g.translate(0, bob);
    if (dir === 'df' || dir === 'db') {
      const back = dir === 'db';
      // ظل بين الرجلين
      g.save(); g.globalAlpha = .45;
      fill(g, gg => { gg.moveTo(-1.6, -34); gg.quadraticCurveTo(0, -24, -1.2, -13); gg.lineTo(1.2, -13); gg.quadraticCurveTo(0, -24, 1.6, -34); gg.closePath(); }, '#062a72');
      g.restore();
      // رجلين
      g.save(); g.translate(-5.4, -34); g.globalAlpha = .97; leg(g, legB, true); g.restore();
      boot(g, -5.4 + Math.sin(legB) * 23, 0, false);
      g.save(); g.translate(5.4, -34); leg(g, legA, false); g.restore();
      boot(g, 5.4 + Math.sin(legA) * 23, 0, false);
      // الدراعات
      torso(g, false);
      g.save(); g.translate(-13.4, -60.2); arm(g, armA - .14, back); g.restore();
      g.save(); g.translate(13.4, -60.2); arm(g, armB + .14, back); g.restore();
      if (back) { headBack(g); hatBack(g); }
      else { head(g); faceFront(g); hat(g); }
    } else {
      g.save(); if (dir === 'dl') g.scale(-1, 1);
      g.save(); g.translate(-1.6, -34); g.globalAlpha = .95; leg(g, legB * .7, true); g.restore();
      boot(g, -1.6 + Math.sin(legB * .7) * 23, 0, true);
      g.save(); g.translate(1.8, -34); leg(g, legA * .7, false); g.restore();
      boot(g, 1.8 + Math.sin(legA * .7) * 23, 0, true);
      g.save(); g.translate(-3.4, -59); g.globalAlpha = .93; arm(g, -armB * .8, true); g.restore();
      torso(g, true);
      g.save(); g.translate(4.6, -59); arm(g, armA * 1.05 + .06, false); g.restore();
      g.save(); g.translate(1.2, 0); head(g); faceSide(g, dir); hat(g); g.restore();
      g.restore();
    }
    g.restore();
  }

  function headBack(g) {
    const hb = gg => ell(gg, 0, HCY, HRX - .5, HRY - .5);
    gradFill(g, hb, [[0, C.hairHi], [.45, C.hair], [1, C.hairSh]], -HRX, HCY - 14, HRX, HCY + 14);
    soft(g, hb, 4, HCY + 4, 10, 'rgba(20,10,0,A)', .45);
    soft(g, hb, -4, HCY - 5, 8, 'rgba(140,100,50,A)', .4);
  }
  function hatBack(g) {
    hat(g);
  }
  function faceSide(g, dir) {
    const s = dir === 'dr' ? 1 : -1;
    g.save(); g.scale(s, 1);
    const ey = HCY - 1.4;
    fill(g, gg => ell(gg, 6.0, ey, 2.4, 2.8), '#fffdf6');
    fill(g, gg => ell(gg, 6.3, ey + .5, 1.4, 1.8), C.eye);
    fill(g, gg => ell(gg, 5.7, ey - .7, .65, .75), '#ffffff');
    fill(g, gg => { gg.moveTo(3.4, ey - 4.4); gg.quadraticCurveTo(6, ey - 6, 8.6, ey - 4.2); gg.lineTo(8.6, ey - 3.2); gg.quadraticCurveTo(6, ey - 4.8, 3.4, ey - 3.4); gg.closePath(); }, C.hair);
    const nose = gg => {
      gg.moveTo(10.2, HCY - .6);
      gg.bezierCurveTo(12.4, HCY + 1.6, 12.4, HCY + 4.2, 10.4, HCY + 4.8);
      gg.bezierCurveTo(9.6, HCY + 3.4, 9.4, HCY + 1.4, 10.2, HCY - .6);
      gg.closePath();
    };
    gradFill(g, nose, [[0, '#ffe0b8'], [1, '#d8955f']], 9, HCY, 13, HCY + 5);
    const mus = gg => {
      gg.moveTo(3.4, HCY + 5.2);
      gg.bezierCurveTo(7, HCY + 3.6, 11.6, HCY + 4, 12.4, HCY + 6);
      gg.bezierCurveTo(10.4, HCY + 8.4, 6, HCY + 8.4, 3.2, HCY + 7);
      gg.closePath();
    };
    gradFill(g, mus, [[0, C.musHi], [.5, C.mus], [1, C.musSh]], 3, HCY + 3, 12, HCY + 8);
    g.restore();
  }

  /* ================= كاش ================= */
  const SPR = {};
  const LW = 108, LH = 128, BX = 54, BY = 116;
  function sprite(dir, ph, walk) {
    const key = dir + (walk ? 'w' + ph : 'i');
    if (SPR[key]) return SPR[key];
    const c = document.createElement('canvas');
    c.width = LW * S; c.height = LH * S;
    const g = c.getContext('2d');
    g.setTransform(S, 0, 0, S, 0, 0);
    g.translate(BX, BY);
    g.lineJoin = 'round';
    try { paintChar(g, dir, ph, walk); } catch (e) { }
    const d = document.createElement('canvas');
    d.width = LW; d.height = LH;
    const dg = d.getContext('2d');
    dg.imageSmoothingEnabled = true; dg.imageSmoothingQuality = 'high';
    dg.drawImage(c, 0, 0, LW * S, LH * S, 0, 0, LW, LH);
    SPR[key] = d;
    return d;
  }

  /* تحميل شيت المزارع المرسوم (ملف منفصل) */
  try {
    if (!window.__fshLoader) {
      window.__fshLoader = 1;
      const sc = document.createElement('script');
      sc.src = 'farmer_sheet.js'; sc.async = true;
      document.head.appendChild(sc);
    }
  } catch (e) { }

  const SROW = { df: 0, dr: 1, dl: 2, db: 3 };

  function drawFarmerHQ(x, y) {
    const dir = ME.dir || 'df';
    const walk = !!ME.moving;
    let ph = 0;
    if (walk) {
      const cyc = (ME.ph || 0) * 10.5 / (Math.PI * 2);
      ph = ((Math.floor(cyc * 8) % 8) + 8) % 8;
    }
    const SH = window.__fsh;
    if (SH) {
      // الشيت المرسوم: ٤ اتجاهات × ٤ فريمات
      const CW = 108, CH = 128, row = (SROW[dir] === undefined ? 0 : SROW[dir]);
      const fr = walk ? (ph % 4) : 0;
      ctx.save();
      ctx.globalAlpha = .30; ctx.fillStyle = '#12300f';
      ctx.beginPath(); ctx.ellipse(x + 1.4, y + 1.2, 12.5, 4.0, 0, 0, 7); ctx.fill();
      ctx.globalAlpha = .14; ctx.beginPath(); ctx.ellipse(x + 1.4, y + 1.7, 17.5, 5.6, 0, 0, 7); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.drawImage(SH, fr * CW, row * CH, CW, CH, x - 54, y - 116, CW, CH);
      ctx.restore();
      return;
    }
    const c = sprite(dir, ph, walk);
    ctx.save();
    ctx.globalAlpha = .30; ctx.fillStyle = '#12300f';
    ctx.beginPath(); ctx.ellipse(x + 1.4, y + 1.2, 12.5, 4.0, 0, 0, 7); ctx.fill();
    ctx.globalAlpha = .14; ctx.beginPath(); ctx.ellipse(x + 1.4, y + 1.7, 17.5, 5.6, 0, 0, 7); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.drawImage(c, x - BX, y - BY, LW, LH);
    ctx.restore();
  }

  window.drawFarmer = drawFarmerHQ;
  window.__farmer = { draw: drawFarmerHQ, sprite: sprite, cacheSize: () => Object.keys(SPR).length };
})();
/* ================================================================
   المزاريظة — توسعة المزرعة
   لوحة الطلبات · حقل الجمع · الصومعة · التاجر · عمال المزرعة
   محطة التربية · محطة الطقس · الأحداث الموسمية
   ملف منفصل: بيشتغل جنب اللعبة الأساسية من غير ما يغيّر فيها حاجة.
   ================================================================ */
(function () {
  'use strict';

  /* ---------------- حالة إضافية (متوافقة مع أي حفظ قديم) ---------------- */
  function ensure() {
    if (!S.silo) S.silo = { lvl: 0 };
    if (!S.field) S.field = { lvl: 0, w: 0, st: 0, gr: 0, ro: 0, t: now() };
    if (!S.orders) S.orders = { list: [], t: 0, done: 0 };
    if (!S.merch) S.merch = { bought: 0 };
    if (!S.workers) S.workers = [];
    if (!S.breed) S.breed = { pairs: 0, born: 0 };
    if (!S.weather) S.weather = { boost: null, got: 0 };
    if (!S.event) S.event = { id: null, pts: 0, claimed: 0, t: 0 };
  }
  ensure();

  const nowMs = () => now();
  const K = 60000;

  /* ---------------- أيقونات الموارد ---------------- */
  const RES = {
    w: { name: 'خشب', rate: .22, col: '#a8703c', col2: '#7d4f24' },
    st: { name: 'حجر', rate: .13, col: '#9aa3a8', col2: '#6d757a' },
    gr: { name: 'حشيش', rate: .30, col: '#7ccf3a', col2: '#4c8f1f' },
    ro: { name: 'ورد', rate: .10, col: '#f078a8', col2: '#b8406e' }
  };
  const RESK = ['w', 'st', 'gr', 'ro'];

  function resIcon(k, size) {
    const s = size || 22, c = RES[k];
    const d = document.createElement('div');
    d.style.cssText = 'width:' + s + 'px;height:' + s + 'px;flex:0 0 ' + s + 'px;border-radius:' + (k === 'ro' ? '50%' : '5px') + ';background:linear-gradient(160deg,' + c.col + ',' + c.col2 + ');box-shadow:inset 0 -2px 0 rgba(0,0,0,.18)';
    if (k === 'w') d.style.borderRadius = '4px';
    if (k === 'st') d.style.borderRadius = '35% 45% 40% 30%';
    return d;
  }
  function resChip(k, n) {
    const d = document.createElement('div');
    d.style.cssText = 'display:inline-flex;align-items:center;gap:5px;font-weight:800;font-size:14px;margin:2px 8px 2px 0';
    d.appendChild(resIcon(k, 18));
    const t = document.createElement('span'); t.textContent = RES[k].name + ' ' + Math.floor(n);
    d.appendChild(t);
    return d;
  }

  /* ---------------- حقل الجمع ---------------- */
  const fieldCap = () => 20 + (S.field.lvl || 0) * 12;
  const boostNow = () => (S.weather && S.weather.boost && S.weather.boost.until > nowMs()) ? S.weather.boost : null;
  const fieldMul = () => (1 + (S.field.lvl || 0) * .35) * (boostNow() && boostNow().id === 'wind' ? 1.6 : 1);
  function fieldTick() {
    const f = S.field, cap = fieldCap(), mul = fieldMul();
    const el = Math.max(0, (nowMs() - (f.t || nowMs())) / 1000);
    if (el > 0) RESK.forEach(k => { f[k] = Math.min(cap, (f[k] || 0) + RES[k].rate * mul * el / 60); });
    f.t = nowMs();
    dirty = true;
  }
  function fieldCollect(k) {
    fieldTick();
    const f = S.field, n = Math.floor(f[k] || 0);
    if (!n) { toast('لسه مفيش ' + RES[k].name + ' كفاية'); return; }
    f[k] -= n; dirty = true; snd('coin');
    toast('جمعت ' + n + ' ' + RES[k].name);
    openField();
  }
  function fieldCollectAll() {
    fieldTick();
    const f = S.field, parts = [];
    RESK.forEach(k => { const n = Math.floor(f[k] || 0); if (n) { f[k] -= n; parts.push(n + ' ' + RES[k].name); } });
    if (!parts.length) { toast('حقل الجمع لسه فاضي، استنى شوية'); return; }
    dirty = true; snd('coin'); toast('جمعت ' + parts.join(' · '));
    openField();
  }
  const fieldUpCost = () => ({ coins: 600 + (S.field.lvl || 0) * 700, w: 14 + (S.field.lvl || 0) * 8, st: 8 + (S.field.lvl || 0) * 6, gr: 10 + (S.field.lvl || 0) * 6 });
  function fieldUpgrade() {
    fieldTick();
    const c = fieldUpCost();
    if (S.coins < c.coins) { toast('محتاج ' + fmt(c.coins) + ' عملة للترقية'); return; }
    for (const k of ['w', 'st', 'gr']) if ((S.field[k] || 0) < c[k]) { toast('محتاج ' + Math.ceil(c[k]) + ' ' + RES[k].name + ' في حقل الجمع'); return; }
    S.coins -= c.coins; ['w', 'st', 'gr'].forEach(k => S.field[k] -= c[k]); S.field.lvl = (S.field.lvl || 0) + 1;
    dirty = true; hud(); confetti(30); toast('حقل الجمع اتطوّر للمستوى ' + (S.field.lvl + 1)); openField();
  }

  function openField() {
    fieldTick();
    const cap = fieldCap(), d = dlg('حقل الجمع', walletHtml() + '<div class="body list"></div>');
    const body = d.querySelector('.body');
    const info = document.createElement('div'); info.className = 'msg';
    info.innerHTML = 'بتجمع خشب وحجر وحشيش وورد لوحدها مع الوقت، وبتستخدمها في ترقية المباني.<br><b>المستوى ' + ((S.field.lvl || 0) + 1) + '</b> · سعة كل نوع ' + cap;
    body.appendChild(info);
    RESK.forEach(k => {
      const it = document.createElement('div'); it.className = 'it';
      it.appendChild(resIcon(k, 40));
      const t = document.createElement('div');
      t.innerHTML = '<b>' + RES[k].name + ' ' + Math.floor(S.field[k] || 0) + ' / ' + cap + '</b>' + 'بيزيد ' + (RES[k].rate * fieldMul() * 60).toFixed(1) + ' في الدقيقة';
      it.appendChild(t);
      const b = document.createElement('button'); b.className = 'buy'; b.textContent = 'اجمع';
      b.onclick = () => fieldCollect(k); it.appendChild(b);
      body.appendChild(it);
    });
    const c = fieldUpCost();
    const foot = document.createElement('div'); foot.className = 'foot';
    const ub = document.createElement('button'); ub.className = 'buy';
    ub.innerHTML = 'طوّر الحقل · ' + fmt(c.coins) + ' عملة + ' + c.w + ' خشب + ' + c.st + ' حجر + ' + c.gr + ' حشيش';
    ub.onclick = fieldUpgrade; foot.appendChild(ub); body.appendChild(foot);
    const ab = document.createElement('button'); ab.className = 'buy alt'; ab.textContent = 'اجمع الكل';
    ab.onclick = fieldCollectAll; foot.appendChild(ab);
  }

  /* ---------------- الصومعة ---------------- */
  const cropsTotal = () => Object.values(S.barn).reduce((a, b) => a + b, 0);
  const siloCap = () => Math.max(200 + (S.silo.lvl || 0) * 100, cropsTotal());
  window.siloFull = () => cropsTotal() >= siloCap();
  const siloUpCost = () => ({ coins: 900 + (S.silo.lvl || 0) * 900, w: 18 + (S.silo.lvl || 0) * 10, st: 12 + (S.silo.lvl || 0) * 8 });
  function siloUpgrade() {
    fieldTick();
    const c = siloUpCost();
    if (S.coins < c.coins) { toast('محتاج ' + fmt(c.coins) + ' عملة للترقية'); return; }
    if ((S.field.w || 0) < c.w || (S.field.st || 0) < c.st) { toast('محتاج ' + c.w + ' خشب و ' + c.st + ' حجر من حقل الجمع'); return; }
    S.coins -= c.coins; S.field.w -= c.w; S.field.st -= c.st; S.silo.lvl = (S.silo.lvl || 0) + 1;
    dirty = true; hud(); confetti(30); toast('الصومعة بقت تسع ' + siloCap() + ' محصول'); openSilo();
  }
  function openSilo() {
    const cap = siloCap(), tot = cropsTotal();
    const d = dlg('الصومعة', walletHtml() + '<div class="body list"></div>');
    const body = d.querySelector('.body');
    const info = document.createElement('div'); info.className = 'msg';
    info.innerHTML = '<b>المحاصيل: ' + fmt(tot) + ' / ' + fmt(cap) + '</b>' + (tot >= cap ? 'الصومعة مليانة — بيع شوية محصول عشان تحصد تاني' : 'فاضل ' + fmt(cap - tot) + ' مكان');
    const bar = document.createElement('div'); bar.className = 'prog';
    bar.innerHTML = '<i style="width:' + Math.min(100, tot / cap * 100) + '%"></i>';
    info.appendChild(bar); body.appendChild(info);
    const ids = Object.keys(S.barn).filter(k => S.barn[k] > 0).sort((a, b) => S.barn[b] - S.barn[a]);
    if (!ids.length) { const e = document.createElement('div'); e.className = 'empty'; e.textContent = 'الصومعة فاضية — ازرع واحصد'; body.appendChild(e); }
    ids.forEach(id => {
      const it = document.createElement('div'); it.className = 'it';
      const c = cropIcon(CROP[id].kind, 40, 38); c.style.cssText = 'width:40px;height:38px;flex:0 0 40px'; it.appendChild(c);
      const t = document.createElement('div'); t.innerHTML = '<b>' + CROP[id].name + ' × ' + S.barn[id] + '</b>سعر الواحدة ' + CROP[id].sell; it.appendChild(t);
      body.appendChild(it);
    });
    const c = siloUpCost(), foot = document.createElement('div'); foot.className = 'foot';
    const ub = document.createElement('button'); ub.className = 'buy';
    ub.innerHTML = 'طوّر الصومعة · ' + fmt(c.coins) + ' عملة + ' + c.w + ' خشب + ' + c.st + ' حجر';
    ub.onclick = siloUpgrade; foot.appendChild(ub); body.appendChild(foot);
    const sb = document.createElement('button'); sb.className = 'buy alt'; sb.textContent = 'روح المخزن';
    sb.onclick = () => openBarn(0); foot.appendChild(sb);
  }

  /* ---------------- لوحة الطلبات ---------------- */
  const CUST = ['أم خالد', 'عم صابر', 'الحاجة فاطمة', 'أستاذ رجب', 'مدام سعاد', 'الشيف منى', 'عمدة القرية', 'التاجر سليم', 'حاج محروس', 'الست نوال', 'بائع السوق', 'ابن الجيران'];
  const ORDER_MS = 20 * K;

  function producible() {
    const out = [];
    S.builds.forEach(b => {
      const d = BUILDS.find(x => x.id === b.id);
      if (d && d.recipes) d.recipes.forEach(r => Object.keys(r.out).forEach(o => out.push(o)));
      if (b.id === 'apiary') out.push('honey');
    });
    const own = new Set(S.animals.map(a => a.id));
    ANIMALS.forEach(a => { if (own.has(a.id)) out.push(a.prod); });
    return Array.from(new Set(out));
  }
  function makeOrder(i) {
    const crops = CROPS.filter(c => c.lvl <= Math.max(1, S.level)).map(c => c.id);
    const prods = producible();
    const items = {};
    const n = 1 + (i % 2) + (Math.random() < .35 ? 1 : 0);
    for (let k = 0; k < n; k++) {
      const useProd = prods.length && Math.random() < .45;
      const id = useProd ? prods[(Math.random() * prods.length) | 0] : crops[(Math.random() * crops.length) | 0];
      items[id] = (items[id] || 0) + 1 + ((Math.random() * 2) | 0);
    }
    let val = 0;
    for (const id in items) val += items[id] * (CROP[id] ? CROP[id].sell : PRODUCTS[id].sell);
    const coins = Math.round(val * 2.1) + 30 + S.level * 8;
    const chest = {};
    RESK.forEach(k => { if (Math.random() < .6) chest[k] = 4 + ((Math.random() * 8) | 0); });
    return { id: 'o' + nowMs() + '_' + i, cust: CUST[(Math.random() * CUST.length) | 0], items: items, coins: coins, xp: 8 + 4 * n, chest: chest, t: nowMs() };
  }
  function refreshOrders(force) {
    const o = S.orders;
    if (force || !o.list.length || !o.t || nowMs() - o.t > ORDER_MS) {
      o.list = [0, 1, 2].map(makeOrder);
      o.t = nowMs(); dirty = true;
    }
  }
  function orderReady(ord) {
    for (const id in ord.items) if (have(id) < ord.items[id]) return false;
    return true;
  }
  function takeItem(id, q) {
    const a = Math.min(q, S.barn[id] || 0); S.barn[id] = (S.barn[id] || 0) - a; let left = q - a;
    if (left > 0) { S.prod[id] = (S.prod[id] || 0) - left; }
  }
  function deliverOrder(oi) {
    const ord = S.orders.list[oi]; if (!ord || !orderReady(ord)) { toast('لسه مش معاك كل اللي الطلب محتاجه'); return; }
    for (const id in ord.items) takeItem(id, ord.items[id]);
    addCoins(ord.coins); addXp(ord.xp);
    fieldTick();
    const got = [];
    for (const k in ord.chest) { S.field[k] = (S.field[k] || 0) + ord.chest[k]; got.push(ord.chest[k] + ' ' + RES[k].name); }
    S.orders.done = (S.orders.done || 0) + 1;
    S.orders.list[oi] = makeOrder(oi); dirty = true; confetti(35); snd('chime');
    toast('سلّمت طلب ' + ord.cust + ' · +' + fmt(ord.coins) + ' عملة' + (got.length ? ' · صندوق: ' + got.join(' · ') : ''));
    openOrders();
  }
  function openOrders() {
    refreshOrders();
    const d = dlg('لوحة الطلبات', walletHtml() + '<div class="body list"></div>');
    const body = d.querySelector('.body');
    const left = Math.max(0, ORDER_MS - (nowMs() - S.orders.t));
    const info = document.createElement('div'); info.className = 'msg';
    info.innerHTML = 'زباين بيطلبوا خلطة من محاصيلك ومنتجاتك. سلّم الطلب تاخد عملات وخبرة وصندوق هدايا.<br>الطلبات بتتغير بعد <b>' + mins(left / 1000) + '</b>';
    body.appendChild(info);
    S.orders.list.forEach((ord, i) => {
      const it = document.createElement('div'); it.className = 'it';
      const box = document.createElement('div');
      box.style.cssText = 'flex:0 0 44px;width:44px;height:44px;border-radius:10px;background:#f6e2b8;display:flex;align-items:center;justify-content:center;font-weight:900;color:#7a4b12';
      box.textContent = (ord.cust.split(' ')[0] || ord.cust).slice(0, 4); box.style.fontSize = '12px'; it.appendChild(box);
      const t = document.createElement('div');
      let lines = '';
      for (const id in ord.items) {
        const ok = have(id) >= ord.items[id];
        lines += '<span style="color:' + (ok ? '#2a6a00' : '#a8321a') + '">' + (CROP[id] ? CROP[id].name : PRODUCTS[id].name) + ' × ' + ord.items[id] + ' (عندك ' + have(id) + ')</span><br>';
      }
      t.innerHTML = '<b>' + ord.cust + ' · ' + fmt(ord.coins) + ' عملة + ' + ord.xp + ' خبرة</b>' + lines;
      it.appendChild(t);
      const b = document.createElement('button'); b.className = 'buy' + (orderReady(ord) ? '' : ' gray'); b.textContent = 'سلّم';
      b.onclick = () => { if (!orderReady(ord)) { toast('ناقصك حاجات من الطلب'); return; } deliverOrder(i); };
      it.appendChild(b); body.appendChild(it);
    });
    const foot = document.createElement('div'); foot.className = 'foot';
    const rb = document.createElement('button'); rb.className = 'buy alt'; rb.textContent = 'بدّل الطلبات (1000 عملة)';
    rb.onclick = () => {
      if (S.coins < 1000) { toast('محتاج 1000 عملة'); return; }
      S.coins -= 1000; refreshOrders(true); hud(); openOrders();
    };
    foot.appendChild(rb); body.appendChild(foot);
  }

  /* ---------------- التاجر ---------------- */
  const MERCH_PERIOD = 45 * K, MERCH_DUR = 15 * K;
  function merchPhase() {
    const el = nowMs() % MERCH_PERIOD;
    return { open: el < MERCH_DUR, left: (el < MERCH_DUR ? MERCH_DUR - el : MERCH_PERIOD - el) };
  }
  function merchStock() {
    const cyc = Math.floor(nowMs() / MERCH_PERIOD);
    const pool = DECOR.slice();
    const out = [];
    for (let i = 0; i < 3 && pool.length; i++) {
      const idx = (cyc * 7 + i * 5 + 3) % pool.length;
      const d = pool.splice(idx, 1)[0];
      const disc = [30, 35, 40][(cyc + i) % 3];
      out.push({ d: d, price: Math.max(10, Math.round(d.cost * (100 - disc) / 100)), disc: disc });
    }
    return out;
  }
  function merchBuy(st) {
    const price = st.price;
    if (S.coins < price) { toast('محتاج ' + fmt(price) + ' عملة'); return; }
    const used = new Set(S.decor.map(a => a.slot));
    if (DSLOTS.findIndex((s, i) => !used.has(i)) < 0) { toast('المزرعة مليانة زينة — شيل حاجة الأول'); return; }
    buyItem('decor', Object.assign({}, st.d, { cost: price }));
    S.merch.bought = (S.merch.bought || 0) + 1; dirty = true;
  }
  function openMerchant() {
    const ph = merchPhase();
    const d = dlg('التاجر', walletHtml() + '<div class="body list"></div>');
    const body = d.querySelector('.body');
    const info = document.createElement('div'); info.className = 'msg';
    info.innerHTML = ph.open ? 'التاجر وصل! بيبيع ديكور بخصم لفترة محدودة.<br>فاضل <b>' + mins(ph.left / 1000) + '</b> وهو ماشي.' : 'التاجر مش موجود دلوقتي.<br>هيرجع بعد <b>' + mins(ph.left / 1000) + '</b>.';
    body.appendChild(info);
    if (ph.open) merchStock().forEach(st => {
      const it = document.createElement('div'); it.className = 'it';
      const c = iconFor(st.d, 44, 42); c.style.cssText = 'width:44px;height:42px;flex:0 0 44px'; it.appendChild(c);
      const t = document.createElement('div');
      t.innerHTML = '<b>' + st.d.name + '</b>بدل ' + st.d.cost + ' · خصم ' + st.disc + '%<br><b style="color:#2a6a00">' + fmt(st.price) + ' عملة</b>';
      it.appendChild(t);
      const b = document.createElement('button'); b.className = 'buy'; b.textContent = 'اشتري';
      b.onclick = () => merchBuy(st); it.appendChild(b); body.appendChild(it);
    });
    else {
      const e = document.createElement('div'); e.className = 'empty'; e.textContent = 'استنى التاجر يجي تاني'; body.appendChild(e);
    }
  }

  /* ---------------- عمال المزرعة ---------------- */
  const WORK_TYPES = [
    { id: 'harvest', name: 'عامل حصاد', desc: 'بيحصد المحاصيل اللي خلصت لوحده', cost: 1200, every: 30 },
    { id: 'water', name: 'عامل سقاية', desc: 'بيسقي الزرع اللي محتاج مية', cost: 900, every: 25 },
    { id: 'feed', name: 'عامل تغذية', desc: 'بيعلّف الحيوانات الجعانة لوحده', cost: 1100, every: 20 }
  ];
  function workerOf(id) { return S.workers.find(w => w.id === id); }
  function hireCost(id) { const w = workerOf(id); const base = WORK_TYPES.find(t => t.id === id).cost; return w ? Math.round(base * 1.8 * Math.pow(1.6, w.lvl)) : base; }
  function hireWorker(id) {
    const t = WORK_TYPES.find(x => x.id === id), c = hireCost(id);
    if (S.coins < c) { toast('محتاج ' + fmt(c) + ' عملة'); return; }
    S.coins -= c;
    const w = workerOf(id);
    if (w) { w.lvl++; toast(t.name + ' بقى المستوى ' + (w.lvl + 1)); }
    else { S.workers.push({ id: id, lvl: 1, t: nowMs() }); toast('وظّفت ' + t.name); }
    dirty = true; hud(); confetti(25); openWorkers();
  }
  function workerTick() {
    S.workers.forEach(w => {
      const def = WORK_TYPES.find(t => t.id === w.id);
      const every = def.every * 1000 / (1 + (w.lvl - 1) * .35);
      if (nowMs() - (w.t || 0) < every) return;
      w.t = nowMs();
      if (w.id === 'harvest') {
        let n = 0;
        S.plots.forEach((p, i) => { if (p.open && p.crop && pStage(p) === 3 && !(window.siloFull && siloFull())) { harvestAt(i, true); n++; } });
        if (n) { toast('العامل حصد ' + n + ' محصول'); }
      } else if (w.id === 'water') {
        let n = 0;
        S.plots.forEach(p => { if (p.crop && !p.wet && pStage(p) < 3) { p.wet = 1; n++; } });
        if (n) { dirty = true; }
      } else if (w.id === 'feed') {
        let n = 0;
        S.animals.forEach((a, k) => { if (!a.fed) { feedAnimal(k, true); n++; } });
        if (n) { toast('العامل علّف ' + n + ' حيوان'); }
      }
      dirty = true; hud();
    });
  }
  function openWorkers() {
    const d = dlg('عمال المزرعة', walletHtml() + '<div class="body list"></div>');
    const body = d.querySelector('.body');
    const info = document.createElement('div'); info.className = 'msg';
    info.textContent = 'العامل بيشتغل لوحده على طول، وكل مستوى بيخليه أسرع.';
    body.appendChild(info);
    WORK_TYPES.forEach(t => {
      const w = workerOf(t.id), it = document.createElement('div'); it.className = 'it';
      const box = document.createElement('div');
      box.style.cssText = 'flex:0 0 44px;width:44px;height:44px;border-radius:50%;background:#e8d7a8;display:flex;align-items:center;justify-content:center;font-size:22px';
      box.textContent = '👨‍🌾'; it.appendChild(box);
      const tx = document.createElement('div');
      tx.innerHTML = '<b>' + t.name + (w ? ' · مستوى ' + (w.lvl + 1) : '') + '</b>' + t.desc + '<br>' + (w ? 'بيشتغل كل ' + Math.round(t.every / (1 + (w.lvl - 1) * .35)) + ' ث' : 'لسه متوظفش');
      it.appendChild(tx);
      const b = document.createElement('button'); b.className = 'buy'; b.textContent = (w ? 'طوّر · ' : 'وظّف · ') + fmt(hireCost(t.id));
      b.onclick = () => hireWorker(t.id); it.appendChild(b);
      body.appendChild(it);
    });
  }

  /* ---------------- محطة التربية ---------------- */
  function adultOf(a) { return (a.fedCount || 0) >= 3; }
  function breedCost() { return 500 + (S.breed.pairs || 0) * 400; }
  function breed(a, b) {
    if (S.coins < breedCost()) { toast('محتاج ' + fmt(breedCost()) + ' عملة'); return; }
    const ma = S.animals[a], mb = S.animals[b];
    if (!ma || !mb || ma.id !== mb.id) { toast('اختار اتنين من نفس النوع'); return; }
    if (!adultOf(ma) || !adultOf(mb)) { toast('لازم الاتنين يكونوا بالغين (كل واحد ياكل ٣ مرات على الأقل)'); return; }
    if (freeSlot() < 0) { toast('الحظيرة مليانة — محتاج مكان فاضي'); return; }
    S.coins -= breedCost(); S.breed.pairs = (S.breed.pairs || 0) + 1;
    const tier = Math.min(3, Math.max(ma.tier || 1, mb.tier || 1) + (Math.random() < .5 ? 1 : 0));
    S.animals.push({ id: ma.id, slot: freeSlot(), last: nowMs(), tier: tier, born: nowMs(), fedCount: 0 });
    S.breed.born = (S.breed.born || 0) + 1;
    dirty = true; hud(); confetti(40); snd('chime');
    toast('اتولد بيبي ' + ANIMALS.find(x => x.id === ma.id).name + ' بسلالة درجة ' + tier);
    layoutAnimals(); openBreed();
  }
  function openBreed() {
    const d = dlg('محطة التربية', walletHtml() + '<div class="body list"></div>');
    const body = d.querySelector('.body');
    const info = document.createElement('div'); info.className = 'msg';
    info.innerHTML = 'الحيوان اللي ياكل ٣ مرات بيبقى بالغ. جوّز اتنين بالغين من نفس النوع عشان يطلعوا بيبي بسلالة أعلى، والسلالة الأعلى بتدي منتج أكتر مع كل أكلة.';
    body.appendChild(info);
    const list = S.animals.map((a, i) => ({ a: a, i: i }));
    if (list.length < 2) { const e = document.createElement('div'); e.className = 'empty'; e.textContent = 'محتاج حيوانين على الأقل'; body.appendChild(e); return; }
    let sel = [];
    list.forEach(o => {
      const an = ANIMALS.find(x => x.id === o.a.id), it = document.createElement('div'); it.className = 'it';
      const c = iconFor({ icon: an.icon, imgkey: 'a_' + an.id }, 40, 38); c.style.cssText = 'width:40px;height:38px;flex:0 0 40px'; it.appendChild(c);
      const t = document.createElement('div');
      t.innerHTML = '<b>' + an.name + ' · سلالة ' + (o.a.tier || 1) + '</b>' + (adultOf(o.a) ? 'بالغ · بيدي ' + (o.a.tier || 1) + ' منتج' : 'لسه صغير · أكل ' + (o.a.fedCount || 0) + ' من 3');
      it.appendChild(t);
      const b = document.createElement('button'); b.className = 'buy'; b.textContent = 'اختار';
      b.onclick = () => {
        const k = sel.indexOf(o.i);
        if (k >= 0) { sel.splice(k, 1); b.className = 'buy'; b.textContent = 'اختار'; }
        else { if (sel.length >= 2) { toast('اختارت اتنين خلاص'); return; } sel.push(o.i); b.className = 'buy alt'; b.textContent = 'مختار'; }
      };
      it.appendChild(b); body.appendChild(it);
    });
    const foot = document.createElement('div'); foot.className = 'foot';
    const bb = document.createElement('button'); bb.className = 'buy';
    bb.textContent = 'جوّز · ' + fmt(breedCost()) + ' عملة';
    bb.onclick = () => { if (sel.length !== 2) { toast('اختار حيوانين'); return; } breed(sel[0], sel[1]); };
    foot.appendChild(bb); body.appendChild(foot);
  }

  /* ---------------- محطة الطقس ---------------- */
  const BOOSTS = [
    { id: 'rain', name: 'مطر غزير', desc: 'الزرع اللي في الأرض بينضج أسرع ٤٠٪ على طول', mins: 10 },
    { id: 'sun', name: 'شمس دافية', desc: 'كل حيوان بيدي منتج زيادة مع كل أكلة لمدة ١٠ دقايق', mins: 10 },
    { id: 'wind', name: 'هوا شمال', desc: 'حقل الجمع بيجمع أسرع مرة ونص لمدة ١٠ دقايق', mins: 10 }
  ];
  function boostActive() { return S.weather.boost && S.weather.boost.until > nowMs() ? S.weather.boost : null; }
  function openWeather() {
    const b = boostActive();
    const d = dlg('محطة الطقس', walletHtml() + '<div class="body list"></div>');
    const body = d.querySelector('.body');
    const info = document.createElement('div'); info.className = 'msg';
    info.innerHTML = b ? 'التعزيز الشغال دلوقتي: <b>' + b.name + '</b><br>فاضل ' + mins((b.until - nowMs()) / 1000) : 'التعزيزات بتتكسب من الطلبات والأحداث، مش بتتشرى. خلّص طلبات عشان تجيلك.';
    body.appendChild(info);
    const it = document.createElement('div'); it.className = 'it';
    const tx = document.createElement('div');
    tx.innerHTML = '<b>تعزيزات متاحة: ' + (S.weather.got || 0) + '</b>' + (S.weather.got > 0 ? 'دوس شغّل عشان تستخدم واحد' : 'خلّص طلبات من لوحة الطلبات عشان تكسب تعزيز');
    it.appendChild(tx);
    if (S.weather.got > 0) {
      const btn = document.createElement('button'); btn.className = 'buy'; btn.textContent = 'شغّل تعزيز';
      btn.onclick = () => {
        const pick = BOOSTS[(Math.random() * BOOSTS.length) | 0];
        S.weather.got--; S.weather.boost = { id: pick.id, name: pick.name, until: nowMs() + pick.mins * K };
        if (pick.id === 'rain') S.plots.forEach(pl => { if (pl.crop && pStage(pl) < 3) { const el = nowMs() - pl.t; pl.t = nowMs() - el * 1.4; } });
        dirty = true; hud(); snd('chime'); toast(pick.name + ' شغال · ' + pick.desc);
        openWeather();
      };
      it.appendChild(btn);
    }
    body.appendChild(it);
  }

  /* ---------------- الأحداث الموسمية ---------------- */
  const EVENTS = [
    { id: 'harvest-fest', name: 'مهرجان الحصاد', goal: 40, what: 'احصد 40 محصول', reward: { coins: 2500, res: { w: 25, st: 15, gr: 20 }, boost: 2 } },
    { id: 'spring', name: 'موسم الربيع', goal: 25, what: 'ازرع 25 نبتة', reward: { coins: 2000, res: { ro: 18, gr: 20 }, boost: 2 } },
    { id: 'market-day', name: 'يوم السوق', goal: 15, what: 'سلّم 15 طلب', reward: { coins: 3500, res: { w: 30, st: 20 }, boost: 3 } }
  ];
  function evNow() {
    const e = S.event;
    if (!e.id) {
      const ev = EVENTS[(Math.floor(nowMs() / (24 * 60 * K)) + 1) % EVENTS.length];
      e.id = ev.id; e.pts = 0; e.claimed = 0; e.t = nowMs(); dirty = true;
    }
    return EVENTS.find(x => x.id === S.event.id) || EVENTS[0];
  }
  function evAdd(n) { evNow(); S.event.pts = (S.event.pts || 0) + n; dirty = true; }
  function openEvent() {
    const ev = evNow(), e = S.event, done = e.pts >= ev.goal;
    const d = dlg('الأحداث الموسمية', walletHtml() + '<div class="body list"></div>');
    const body = d.querySelector('.body');
    const info = document.createElement('div'); info.className = 'msg';
    info.innerHTML = '<b>' + ev.name + '</b>' + ev.what + '<br>' + fmt(e.pts) + ' / ' + fmt(ev.goal);
    const bar = document.createElement('div'); bar.className = 'prog';
    bar.innerHTML = '<i style="width:' + Math.min(100, e.pts / ev.goal * 100) + '%"></i>';
    info.appendChild(bar); body.appendChild(info);
    const it = document.createElement('div'); it.className = 'it';
    const tx = document.createElement('div');
    tx.innerHTML = '<b>المكافأة</b>' + fmt(ev.reward.coins) + ' عملة + هدايا موارد + ' + ev.reward.boost + ' تعزيز طقس';
    it.appendChild(tx);
    const b = document.createElement('button'); b.className = 'buy' + (done && !e.claimed ? '' : ' gray');
    b.textContent = e.claimed ? 'تم' : (done ? 'استلم' : 'لسه');
    b.onclick = () => {
      if (!done || e.claimed) return;
      e.claimed = 1; addCoins(ev.reward.coins); fieldTick();
      for (const k in ev.reward.res) S.field[k] = (S.field[k] || 0) + ev.reward.res[k];
      S.weather.got = (S.weather.got || 0) + ev.reward.boost;
      dirty = true; hud(); confetti(50); toast('استلمت مكافأة ' + ev.name); openEvent();
    };
    it.appendChild(b); body.appendChild(it);
  }

  /* ---------------- المركز ---------------- */
  const GLYPH = {
    orders: '<path d="M6 4h12v16H6z" fill="none" stroke="#7a4b12" stroke-width="1.8"/><path d="M9 9h6M9 13h6M9 17h4" stroke="#7a4b12" stroke-width="1.6" stroke-linecap="round"/>',
    field: '<path d="M12 20v-7" stroke="#3d7a1a" stroke-width="2" stroke-linecap="round"/><path d="M12 13c0-4 3-6 7-6 0 4-3 6-7 6zM12 15c0-3-2.5-5-6-5 0 3 2.5 5 6 5z" fill="#6fbf2e" stroke="#3d7a1a" stroke-width="1.4"/>',
    silo: '<path d="M7 9c0-2 2.2-3 5-3s5 1 5 3v9c0 2-2.2 3-5 3s-5-1-5-3z" fill="#e9d7a8" stroke="#7a4b12" stroke-width="1.8"/><path d="M7 12c0 2 2.2 3 5 3s5-1 5-3M7 16c0 2 2.2 3 5 3s5-1 5-3" fill="none" stroke="#7a4b12" stroke-width="1.4"/>',
    merchant: '<path d="M4 8h16l-2 10H6z" fill="none" stroke="#7a4b12" stroke-width="1.8"/><circle cx="9" cy="20" r="1.4" fill="#7a4b12"/><circle cx="16" cy="20" r="1.4" fill="#7a4b12"/><path d="M4 8l2-4h12l2 4" fill="none" stroke="#7a4b12" stroke-width="1.6"/>',
    workers: '<circle cx="12" cy="8" r="3.4" fill="none" stroke="#7a4b12" stroke-width="1.8"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6" fill="none" stroke="#7a4b12" stroke-width="1.8" stroke-linecap="round"/>',
    breed: '<path d="M12 20s-6-3.6-6-8a3.4 3.4 0 016-2.1A3.4 3.4 0 0118 12c0 4.4-6 8-6 8z" fill="none" stroke="#b8406e" stroke-width="1.8"/>',
    weather: '<circle cx="12" cy="12" r="4" fill="#f0b429" stroke="#a8761a" stroke-width="1.4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M6 6l1.5 1.5M16.5 16.5L18 18M18 6l-1.5 1.5M7.5 16.5L6 18" stroke="#a8761a" stroke-width="1.6" stroke-linecap="round"/>',
    events: '<path d="M6 20V5" stroke="#7a4b12" stroke-width="2" stroke-linecap="round"/><path d="M6 6h11l-2 3.5L17 13H6z" fill="#e05a4a" stroke="#7a4b12" stroke-width="1.5"/>'
  };
  function row(host, glyph, title, sub, badge, fn) {
    const it = document.createElement('div');
    it.className = 'it';
    it.style.cssText = 'cursor:pointer;align-items:center;gap:9px;padding:8px';
    const box = document.createElement('div');
    box.style.cssText = 'flex:0 0 34px;width:34px;height:34px;border-radius:9px;background:linear-gradient(#fff8dd,#f0dfae);border:2px solid #d3b278;display:flex;align-items:center;justify-content:center';
    box.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20">' + (GLYPH[glyph] || GLYPH.orders) + '</svg>';
    it.appendChild(box);
    const t = document.createElement('div');
    t.style.cssText = 'flex:1;min-width:0;line-height:1.35';
    t.innerHTML = '<b style="font-size:15px">' + title + '</b><br><span style="font-size:12.5px;color:#6b4a22">' + sub + '</span>';
    it.appendChild(t);
    if (badge) {
      const b = document.createElement('span');
      b.style.cssText = 'flex:0 0 auto;background:#c0392b;color:#fff;font-weight:900;font-size:11px;padding:3px 7px;border-radius:9px';
      b.textContent = badge; it.appendChild(b);
    }
    const ar = document.createElement('div');
    ar.style.cssText = 'flex:0 0 12px;color:#9a7a4a;font-weight:900;font-size:16px';
    ar.textContent = '‹'; it.appendChild(ar);
    it.onclick = fn; host.appendChild(it);
  }
  function openHub() {
    fieldTick(); refreshOrders(); evNow();
    const d = dlg('مباني المزرعة', walletHtml() + '<div class="body list" id="hubBody"></div>');
    const body = d.querySelector('#hubBody');
    const ready = S.orders.list.filter(orderReady).length;
    const head = document.createElement('div');
    head.className = 'msg';
    head.style.cssText = 'font-size:13px;padding:6px 4px 8px';
    const bits = [];
    if (ready) bits.push(ready + ' طلب جاهز للتسليم');
    if (merchPhase().open) bits.push('التاجر واقف');
    if (boostActive()) bits.push('تعزيز شغال');
    head.textContent = bits.length ? bits.join(' · ') : 'اختار اللي تحبه من مباني المزرعة';
    body.appendChild(head);
    row(body, 'orders', 'لوحة الطلبات', 'زباين عايزين خلطات · ' + S.orders.list.length + ' طلب', ready ? ready + ' جاهز' : '', openOrders);
    row(body, 'field', 'حقل الجمع', 'خشب وحجر وحشيش وورد', '', openField);
    row(body, 'silo', 'الصومعة', 'محاصيل ' + fmt(cropsTotal()) + ' / ' + fmt(siloCap()), window.siloFull() ? 'مليانة' : '', openSilo);
    row(body, 'merchant', 'التاجر', merchPhase().open ? 'واقف دلوقتي · ديكور بخصم' : 'بيوصل كل شوية · ديكور بخصم', merchPhase().open ? 'وصل' : '', openMerchant);
    row(body, 'workers', 'عمال المزرعة', S.workers.length ? S.workers.length + ' عامل شغال' : 'وظّف عامل يشتغل لوحده', '', openWorkers);
    row(body, 'breed', 'محطة التربية', 'جوّز حيواناتك · سلالات', '', openBreed);
    row(body, 'weather', 'محطة الطقس', boostActive() ? 'تعزيز شغال دلوقتي' : 'تعزيزات بتتكسب مش بتتشرى', boostActive() ? 'شغال' : '', openWeather);
    row(body, 'events', 'الأحداث الموسمية', evNow().name, '', openEvent);
  }
  window.openFarmHub = openHub;

  /* ---------------- أداء: تعديل تلقائي لدقة الرسم على الأجهزة البطيئة ---------------- */
  (function perfGuard() {
    let frames = 0, total = 0, done = false, last = 0;
    function tick(ts) {
      if (done) return;
      if (last) { total += ts - last; frames++; }
      last = ts;
      if (frames >= 120) {
        done = true;
        const avg = total / frames;
        if (avg > 26 && typeof DPR !== 'undefined' && DPR > 1.4) {
          try {
            DPR = 1.35;
            const r = cv.getBoundingClientRect(); W = r.width; H = r.height;
            cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
            const cf = document.querySelector('#conf');
            if (cf) { cf.width = cv.width; cf.height = cv.height; }
            clampCam();
            window.__perf = { avg: Math.round(avg), dpr: DPR };
          } catch (e) { }
        } else window.__perf = { avg: Math.round(avg), dpr: (typeof DPR !== 'undefined' ? DPR : null) };
        return;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  })();

  /* ---------------- زر في شريط الأدوات ---------------- */
  function addButton() {
    const tools = document.querySelector('#zoomrow'); if (!tools) return;
    if (document.getElementById('tbFarm')) return;
    const b = document.createElement('div');
    b.className = 'zb'; b.id = 'tbFarm'; b.title = 'مباني المزرعة';
    b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 9l8-5 8 5v10H4z" fill="none" stroke="#fff4d0" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 19v-6h6v6" fill="none" stroke="#fff4d0" stroke-width="1.8"/></svg><em id="farmBadge" style="display:none">!</em>';
    b.onclick = openHub;
    tools.appendChild(b);
    refreshBadge();
  }
  function refreshBadge() {
    const el = document.getElementById('farmBadge'); if (!el) return;
    let n = 0;
    try {
      refreshOrders();
      n += S.orders.list.filter(orderReady).length;
      if (merchPhase().open) n++;
      const f = S.field;
      if (RESK.some(k => (f[k] || 0) >= fieldCap() * .9)) n++;
    } catch (e) { }
    el.style.display = n ? 'block' : 'none';
  }

  /* ---------------- التكامل مع اللعبة ---------------- */
  // عدّاد التغذية والبالغين + مضاعف المنتج حسب السلالة
  const _feed = feedAnimal;
  if (typeof _feed === 'function') {
    window.feedAnimal = function (k, quiet) {
      const a = S.animals[k];
      const before = a ? (a.fedCount || 0) : 0;
      const r = _feed(k, quiet);
      if (r && S.animals[k] && (S.animals[k].fedCount || 0) === before) { S.animals[k].fedCount = before + 1; dirty = true; }
      return r;
    };
  }
  const _ac = animalCollect;
  if (typeof _ac === 'function') {
    window.animalCollect = function (k, quiet) {
      const a = S.animals[k], d = a && ANIMALS.find(x => x.id === a.id);
      if (!a || !d || !animalReady(a)) return false;
      const tier = Math.min(3, a.tier || 1);
      const sun = boostNow() && boostNow().id === 'sun';
      const ok = _ac(k, quiet);
      const extra = (tier - 1) + (sun ? 1 : 0);
      if (ok && extra > 0) { S.prod[d.prod] = (S.prod[d.prod] || 0) + extra; dirty = true; hud(); }
      return ok;
    };
  }

  // تشغيل دوري: حقل الجمع + العمال + تحديث الشارة
  setInterval(() => {
    try {
      fieldTick(); workerTick(); refreshBadge();
      if (S.orders && S.orders.t && nowMs() - S.orders.t > ORDER_MS) refreshOrders();
      dirty = true;
    } catch (e) { }
  }, 5000);

  // أول ما الصفحة تحمّل
  const boot = () => { ensure(); addButton(); fieldTick(); refreshOrders(); evNow(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else setTimeout(boot, 800);
  setTimeout(boot, 2500);

  window.__farm = { openHub: openHub, orders: () => S.orders, field: () => S.field, siloCap: siloCap, cropsTotal: cropsTotal, merchPhase: merchPhase, ensure: ensure };
})();
/* ================= طبقة الرسم المرسوم (painted art) ================= */
(function () {
  if (window.__paintedLayer) return; window.__paintedLayer = 1;
  var NAMES = ['cow', 'hen', 'house', 'barn', 'granary'];
  var P = {};
  var RS = 3;
  function addScript(src) {
    try { var s = document.createElement('script'); s.src = src; s.async = true; document.head.appendChild(s); } catch (e) { }
  }
  addScript('painted_art.js');
  function poll() {
    var D = window.PAINTED;
    if (D) {
      for (var i = 0; i < NAMES.length; i++) {
        var k = NAMES[i];
        if (P[k] || !D[k]) continue;
        (function (name) {
          var im = new Image();
          im.onload = function () { P[name] = im; };
          im.src = D[name];
        })(k);
      }
    }
    for (var j = 0; j < NAMES.length; j++) if (!P[NAMES[j]]) return false;
    return true;
  }
  var ticks = 0;
  var iv = setInterval(function () { ticks++; if (poll() || ticks > 400) clearInterval(iv); }, 200);
  function shadow(g, x, y, rx, ry, a) {
    g.save(); g.globalAlpha = a; g.fillStyle = '#12300f';
    g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); g.restore();
  }
  var ocow = window.cow, ochick = window.chick;
  window.cow = function (g) {
    var im = P.cow;
    if (!im) return ocow && ocow.apply(this, arguments);
    var w = 46, h = w * im.height / im.width;
    shadow(g, 0, .6, 17, 5.4, .26);
    g.drawImage(im, -24, -h, w, h);
  };
  window.chick = function (g, x, y, s, flip) {
    var im = P.hen;
    if (!im) return ochick && ochick.apply(this, arguments);
    g.save(); g.translate(x, y); g.scale((flip ? -1 : 1) * s, s);
    var h = 15.5, w = h * im.width / im.height;
    shadow(g, 0, .4, 6.2, 2.1, .28);
    g.drawImage(im, -w / 2, -h, w, h);
    g.restore();
  };
  function inkBox(c) {
    try {
      var cv = c.cv, w = cv.width, h = cv.height;
      var sc = document.createElement('canvas'); sc.width = w; sc.height = h;
      var sg = sc.getContext('2d'); sg.drawImage(cv, 0, 0);
      var d = sg.getImageData(0, 0, w, h).data;
      var x0 = w, y0 = h, x1 = -1, y1 = -1;
      for (var y = 0; y < h; y++) {
        for (var x = 0; x < w; x++) {
          if (d[(y * w + x) * 4 + 3] > 12) {
            if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
          }
        }
      }
      if (x1 < 0) return null;
      return { x: x0 / RS + c.bx, y: y0 / RS + c.by, w: (x1 - x0 + 1) / RS, h: (y1 - y0 + 1) / RS };
    } catch (e) { return null; }
  }
  function kindOf(key) {
    if (key === 'barn') return 'barn';
    if (key === 'house') return 'house';
    if (key.indexOf('gran_') === 0) return 'granary';
    return null;
  }
  function build(bx, by, bw, bh, fn) {
    var cv = document.createElement('canvas');
    cv.width = Math.ceil(bw * RS); cv.height = Math.ceil(bh * RS);
    var g = cv.getContext('2d');
    g.scale(RS, RS); g.translate(-bx, -by);
    g.lineJoin = 'round'; g.lineCap = 'round';
    fn(g);
    return { cv: cv, bx: bx, by: by, bw: bw, bh: bh };
  }
  var GSLOTS = [[-27, 8], [-1, 13], [25, 8], [1, -1], [-38, -1]];
  var ospr = window.spr, cache = {}, selfCache = {};
  window.spr = function (key, bx, by, bw, bh, fn) {
    var kind = kindOf(key);
    var im = kind && P[kind];
    if (!im) {
      if ((key === 'pen_cow' || key === 'pen_chicken') && P.cow && P.hen) {
        if (selfCache[key]) return selfCache[key];
        selfCache[key] = build(bx, by, bw, bh, fn);
        return selfCache[key];
      }
      return ospr.apply(this, arguments);
    }
    if (cache[key]) return cache[key];
    var base = ospr.apply(this, arguments);
    var bb = inkBox(base) || { x: bx, y: by, w: bw, h: bh };
    var cv = document.createElement('canvas');
    cv.width = base.cv.width; cv.height = base.cv.height;
    var g = cv.getContext('2d');
    g.scale(RS, RS); g.translate(-bx, -by);
    g.lineJoin = 'round'; g.lineCap = 'round';
    var pad = Math.min(4, bb.h * .04);
    shadow(g, bb.x + bb.w * .5, bb.y + bb.h - pad * .6, bb.w * .40, bb.w * .12, .22);
    g.drawImage(im, bb.x, bb.y + pad, bb.w, bb.h - pad);
    if (kind === 'granary' && window.drawGoodsPile) {
      var sig = key.slice(5), parts = sig.match(/(jar|wheel|sack|basket|bale)(\d)/g) || [];
      for (var i = 0; i < parts.length; i++) {
        var sl = GSLOTS[i] || GSLOTS[0];
        try { window.drawGoodsPile(g, sl[0], sl[1], parts[i].replace(/\d/g, ''), +parts[i].replace(/\D/g, '')); } catch (e) { }
      }
    }
    cache[key] = { cv: cv, bx: bx, by: by, bw: bw, bh: bh };
    return cache[key];
  };
  window.__painted = {
    ready: function () { return Object.keys(P); },
    reset: function () { for (var k in cache) delete cache[k]; for (var j in selfCache) delete selfCache[j]; }
  };
})();
