/* The Hon. Lord Marmalade. A 600 × 600 transparent, animated Canvas illustration. */
(() => {
  "use strict";
  const ink = "#181629", fur = "#ff9a24", ginger = "#eb5a21", milk = "#fff2c9";
  const silk = "#fffbf0", cool = "#c5bedc", shade = "#857aa4", suit = "#292741";
  const gold = "#ffbf28", brass = "#c35d1d", coral = "#fc4553";
  const paths = new Map(), {sin, cos, PI, min, max} = Math;
  const clamp = n => min(1, max(0, n));

  window.drawJudge = function drawJudge(ctx, t = 0, mood = "idle", talk = 0) {
    const shock = mood === "shock", happy = mood === "happy", angry = mood === "angry";
    const slam = mood === "slam", irate = angry || slam;
    const speak = clamp(talk);
    const breath = sin(3.45 * t);
    const blink = slam ? 0 : max(0, 1 - Math.abs((t + 2.2) % 3.73 - 3.53) * 11);
    const lift = slam ? sin(PI / 2 * clamp(t / .27)) : 0;
    const strike = slam ? clamp((t - .27) / (.42 - .27)) ** 2 : 0;
    const impact = slam ? max(0, t - .42) : 0;
    const spring = Math.exp(-impact * 14) * sin(impact * 33);
    const recoil = 17 * spring;
    const tuck = 8 * strike + recoil - 6 * lift;
    const bounce = (happy ? 4 * sin(10 * t) : angry ? sin(28 * t) : 0);
    const wobble = shock ? 2 * sin(35 * t) : angry ? 1.5 * sin(41 * t) : 0;

    function draw(p, fill, size, color) {
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill(p);
      }
      if (size > 0) {
        ctx.strokeStyle = color;
        ctx.lineWidth = size;
        ctx.stroke(p);
      }
    }
    function path(d, fill, size = 0, color = ink) {
      let p = paths.get(d);
      if (!p) paths.set(d, p = new Path2D(d));
      draw(p, fill, size, color);
    }
    function line(d, size = 6, color = ink) { path(d, null, size, color); }
    function oval(x, y, rx, ry, fill, size = 0, color = ink) {
      const p = new Path2D();
      p.ellipse(x, y, rx, ry, 0, 0, PI * 2);
      draw(p, fill, size, color);
    }
    function local(x, y, angle = 0, sx = 1, sy = sx) {
      ctx.save();
      ctx.translate(x, y);
      if (angle) ctx.rotate(angle);
      ctx.scale(sx, sy);
    }
    function pop() { ctx.restore(); }
    function bilateral(fn) {
      for (const s of [-1, 1]) {
        local(0, 0, 0, s, 1);
        fn(s);
        pop();
      }
    }
    function gleam(x, y, r) {
      local(x, y, .08, r);
      path("M0 -1 Q.07 -.12 .67 0 Q.07 .12 0 1 Q-.07 .12 -.67 0 Q-.07 -.12 0 -1", silk);
      pop();
    }

    function gown() {
      path("M-244 650 C-253 500 -240 424 -161 392 L-129 366 H126 L196 402 Q253 437 245 545 L248 650", suit, 13);
      bilateral(() => {
        path("M115 401 L187 403 C227 425 236 473 237 517 Q207 476 183 482 L217 499 L147 504 L105 483", "#454264");
        path("M120 608 L156 481 Q164 493 167 527 L192 505 L172 552 L214 570 L206 614", ink);
        path("M40 630 L104 358 L178 406 L140 458 L164 466 L71 629", "#9b1f40", 9);
        path("M122 393 L162 410 L125 459 L151 472 L75 590 L112 455", "#ed3442");
        line("M150 403 L114 461 L140 474 L81 566", 7, gold);
        line("M103 480 L91 514", 4, "#ff9b69");
        path("M0 413 L65 405 Q51 486 85 549 L10 576 L0 500", cool, 9);
        path("M27 461 Q47 472 51 446 Q53 504 74 539 L23 556", silk);
        line("M42 492 L51 523", 5, cool);
      });
      path("M-41 397 L41 397 L26 471 Q0 483 -26 471 Z", "#a32343", 7);
      // Gilt paw brooch.
      local(0, 450, 0, 1, 1);
      oval(0, 1, 39, 37, brass, 8);
      oval(0, -3, 36, 33, gold, 6);
      line("M-28 -10 Q-20 -28 -6 -28", 6, milk);
      path("M-16 13 C-24 6 -9 0 -7 -4 Q0 -12 7 -4 C9 0 24 6 16 13 Q12 16 0 13 Q-12 16 -16 13", ink);
      oval(-16, -7, 4, 5.4, ink);
      oval(-5.5, -15, 4, 5.4, ink);
      oval(5.5, -15, 4, 5.4, ink);
      oval(16, -7, 4, 5.4, ink);
      pop();
      // Right sleeve and a paw curled over the bench.
      local(0, 3 * breath);
      path("M143 601 C214 632 279 589 251 527 Q222 476 171 498 C130 514 120 537 143 601", suit, 11);
      path("M195 503 C234 493 251 527 249 549 Q244 530 203 531", "#565077");
      oval(173, 552, 61, 56, cool, 10);
      path("M81 559 Q78 506 135 505 Q195 499 203 550 Q207 587 176 587 Q155 599 136 590 Q106 595 101 584 Q84 583 81 559", fur, 10);
      path("M88 544 Q115 522 142 534 Q168 522 192 537 Q211 587 174 582 Q152 594 138 585 Q97 593 88 566", milk);
      path("M90 558 Q102 576 112 572 Q125 581 141 576 Q165 582 175 575 Q192 576 198 552 Q201 581 175 583 Q151 595 137 585 Q93 593 90 558", "#e8ad71");
      line("M122 549 Q105 571 121 585 M164 548 Q149 570 161 587", 7);
      pop();
    }

    function sideCurl(x, y, angle, scale) {
      local(x, y, angle, scale);
      path("M-53 36 C-81 1 -58 -46 -5 -47 C27 -49 54 -34 55 1 C56 33 39 48 13 49 Q-32 57 -53 36", cool, 10);
      path("M-23 -31 Q29 -60 48 -14 Q56 9 42 25 Q42 -7 12 -14 Q-19 -15 -9 10 Q-24 3 -23 -31", silk);
      path("M-32 -17 Q-41 32 -3 41 Q-45 48 -56 15 L-46 -20", shade);
      line("M31 26 C17 43 -18 34 -19 6 C-19 -19 20 -25 26 -4 C31 15 12 20 7 10", 6.5);
      line("M13 -32 Q28 -31 33 -23", 5, "#fff");
      pop();
    }

    function ear() {
      path("M46 136 C77 100 141 34 182 29 Q203 26 197 168 L171 203", fur, 12);
      path("M79 135 Q142 53 181 36 Q191 48 188 113 Q179 70 167 62 Q135 79 122 140", "#ffca4f");
      path("M111 136 Q151 76 175 64 Q185 114 175 165", "#ff7a72", 8);
      path("M124 136 Q144 98 171 75 Q155 107 164 144", "#d54255");
      path("M122 137 L161 110 L153 139 L179 124 L163 163", milk, 6);
    }
    function crown() {
      // The two swept halves of the powdered wig part above the nose.
      bilateral(() => {
        path("M0 36 C34 3 99 22 118 55 Q154 56 164 93 Q210 107 198 155 C189 195 133 203 107 160 Q49 167 0 121", cool, 11);
        path("M0 40 C29 11 87 21 115 61 Q147 59 157 98 Q199 106 193 146 Q184 119 152 124 Q131 125 120 146 Q50 152 0 94", silk);
        path("M3 80 Q13 125 112 136 Q46 144 5 110", "#e4dfee");
        path("M21 63 Q82 19 118 90 Q73 51 21 63", "#fff");
        line("M24 66 Q78 44 101 86 M118 56 Q132 78 128 86", 6, shade);
        line("M109 142 C96 99 167 83 176 126 C183 166 128 169 137 137 Q140 128 150 132", 7);
        line("M48 100 Q64 116 92 113", 5, cool);
      });
      line("M0 36 Q-6 60 1 86 L0 121", 10);
    }

    function head() {
      bilateral(() => {
        sideCurl(180, 171, .23, .96);
        sideCurl(205, 231, .14, 1.03);
        sideCurl(214, 299, .05, 1);
        sideCurl(209, 368, -.12, 1.04);
        sideCurl(182, 423, -.3, .92);
        ear();
      });
      const face = "M0 91 C-128 90 -178 137 -183 253 L-201 284 L-183 279 L-204 309 L-185 306 C-192 361 -135 388 -86 400 Q0 431 86 400 C135 388 192 361 185 306 L204 309 L183 279 L201 284 L183 253 C178 137 128 90 0 91Z";
      path(face, fur, 12);
      bilateral(() => {
        path("M0 91 L137 113 L172 211 Q184 258 168 311 Q153 227 122 201 Q104 193 97 174 Q42 178 0 147", ginger);
        path("M0 138 L17 143 Q14 190 0 197", "#af3921");
        path("M31 153 L53 158 Q49 188 26 196", "#af3921");
        path("M145 228 L174 206 L177 226 L143 240 M152 247 L177 240 L178 253 L150 256", "#af3921");
        path("M0 268 C55 248 88 302 172 278 Q158 297 151 302 L181 301 C181 359 126 386 86 394 Q47 408 0 409", milk);
        path("M0 395 Q119 391 177 319 Q176 379 75 398 Q34 410 0 409", "#efb87d");
        path("M125 191 Q149 196 154 229 L145 221 L141 236", "#ffcb4d");
      });
      // Chin and temple accents.
      line("M-56 381 Q0 399 56 381", 5, "#ca814b");
      line(face, 11);
      crown();
    }

    function eye(side) {
      const ex = shock ? 78 : 81, ey = shock ? 237 : 239;
      local(ex, ey, 0, 1, 1 - blink * .95);
      if (shock) {
        oval(0, 0, 48, 53, silk, 9);
        oval(-4 - side * wobble * 1.5, 3 - wobble, 9, 13, ink);
        line("M37 -46 Q52 -37 55 -20", 6);
      } else if (happy) {
        path("M-43 19 Q-17 -60 39 -4 Q-3 -25 -43 19", ink, 8);
        line("M14 29 L29 23", 5, "#b74627");
      } else {
        if (irate) {
          path("M-41 15 L43 -20 Q52 38 2 35 Q-20 38 -41 15", silk, 9);
          path("M-16 6 Q-23 34 2 34 Q21 32 12 -7", ink);
          oval(-3, 8, 5, 7, "#ff5b31");
          line("M21 44 L42 34", 5);
        } else {
          path("M-42 -2 L43 -9 Q40 29 -1 30 Q-38 31 -42 -2", milk, 8);
          path("M-29 -1 C-29 38 12 34 13 -6Z", ink);
          oval(-1, 3, 4.6, 4.6, silk);
          line("M0 39 Q20 42 28 32", 4.5, "#bc4722");
        }
      }
      pop();
    }
    function brow() {
      const y = shock ? 176 : happy ? 193 : irate ? 226 : 211;
      local(shock ? 72 : 75, y + 1.4 * breath, shock ? .14 : happy ? -.05 : irate ? -.46 : -.14, shock ? .7 : happy ? .76 : irate ? .85 : .82, .91);
      path("M-57 13 C-73 -6 -42 -27 1 -21 Q36 -17 58 -28 L48 -12 L64 -12 Q49 7 24 9 Q-8 8 -23 17 C-39 25 -51 24 -57 13", silk, 8);
      path("M-56 5 Q-46 14 -18 4 Q-7 -2 41 -1 Q26 5 15 5 Q-4 4 -26 14 Q-53 25 -56 5", cool);
      pop();
    }
    function expression() {
      bilateral(s => {
        eye(s);
        brow();
        oval(113, 298, 31, 11, happy ? "#ff8078" : "#ffb16f");
        line("M95 300 L102 289 M111 302 L118 291 M127 302 L134 291", 4, "#dd6040");
        line("M153 310 L205 293 M156 325 L210 331 M147 339 L191 359", 6);
        if (shock) line("M26 187 L32 173 M142 203 L153 186 M29 215 L25 199", 5, "#ac4334");
      });
      const open = shock ? .86 + .14 * speak : happy ? .65 + .35 * speak : irate ? .12 + .85 * speak : speak * .8;
      if (open > .13) {
        if (shock) {
          local(0, 343, 0, .75 + .32 * speak, open);
          oval(0, 0, 29, 41, "#561534", 8);
          path("M-22 17 Q-8 0 21 17 Q12 36 0 37 Q-17 36 -22 17", coral);
          pop();
        } else {
          local(0, 307, 0, happy ? 1.16 : 1, open);
          path("M-53 4 Q-4 -14 53 4 Q42 68 0 68 Q-42 68 -53 4", "#631832", 9);
          path("M-33 42 Q-20 29 0 36 Q26 30 34 42 Q23 64 0 64 Q-22 64 -33 42", "#ff5f6b");
          if (open > .67) path("M-34 16 L-18 14 L-25 39Z M34 16 L18 14 L25 39Z", silk, 3.5);
          pop();
        }
      } else if (irate) {
        path("M-39 318 Q-28 350 0 342 Q28 350 39 318 L0 303Z", silk, 6);
        line("M-22 332 L-22 322 M0 326 L0 338 M22 332 L22 322", 3.5);
      } else {
        line("M-14 344 Q0 351 14 344", 5);
      }
      if (!shock) {
        path("M-68 298 C-65 328 -19 340 0 303 C19 340 65 328 68 298", milk, 8);
        line("M0 287 L0 303", 7);
        bilateral(() => {
          oval(32, 298, 3.5, 3.5, "#98564d");
          oval(45, 292, 3, 3, "#98564d");
        });
      }
      path("M-19 275 Q-26 262 0 262 Q26 262 19 275 L6 288 Q0 294 -6 288Z", "#ff7471", 7);
      line("M-11 269 L-4 269", 4, silk);
      if (shock) {
        local(178, 232 + 12 * sin(t * 8), -.27);
        path("M0 -33 C-4 -15 -32 7 -14 23 C4 38 25 21 15 -1Z", "#55dbfc", 7);
        line("M-9 6 L-6 0", 5, silk);
        pop();
      }
      if (angry) {
        local(143, 153, -.15 + .12 * sin(t * 17), 1 + .08 * sin(t * 25));
        const vein = "M-27 -7 Q-9 -7 -10 -26 M10 -26 Q7 -6 26 -8 M24 10 Q7 7 9 26 M-8 25 Q-9 9 -24 10";
        line(vein, 17, ink);
        line(vein, 9, "#ff354b");
        pop();
      }
    }
    function gavelHead() {
      // Carved wood, with a chamfered end cap and two polished brass bands.
      path("M-57 -45 L55 -45 C91 -46 94 46 55 45 H-57Z", "#76253a", 10);
      path("M-61 -38 L54 -38 C71 -38 80 -4 69 15 L-56 14", "#b84222");
      path("M-56 -38 L54 -38 Q64 -38 72 -13 L-52 -13", "#e97629");
      path("M-51 -36 L57 -36 L61 -29 L-47 -28", "#ffaf4a");
      line("M-29 -21 Q-6 -27 26 -20 M-33 6 Q-5 15 35 7 M-23 28 Q-2 24 28 31", 4, "#782338");
      path("M18 -44 L37 -44 C62 -42 67 41 37 44 L18 44 C43 37 43 -39 18 -44", gold, 6.5);
      path("M34 -31 L46 -31 L52 -13 L40 -13Z", silk);
      path("M37 15 L52 15 L44 35 L29 36Z", brass);
      path("M-55 -44 L-38 -44 C-5 -44 -7 44 -38 44 L-56 44Z", gold, 7);
      path("M-41 -30 L-24 -30 L-19 -17 L-37 -17Z", silk);
      path("M-43 14 L-20 14 L-27 32 L-43 33Z", brass);
      oval(-56, 0, 27, 45, "#f28b3e", 8);
      oval(-57, 1, 17, 33, "#8c2c30", 5);
      line("M-58 -23 Q-69 -16 -67 5", 4.5, "#ffbf65");
      const light = max(0, sin(3 * t + 1.6)) ** 6;
      if (light > .05) gleam(40, -37, 24 * light);
    }
    function arm() {
      const wristX = -162 + 117 * strike + 19 * sin(PI * strike) - 4 * lift;
      const wristY = 438 + (1 - lift) * (3 * breath + bounce) - 124 * lift + 119 * strike - recoil * .35;
      const angle = -.31 + .017 * cos(4 * t) * (1 - lift) + .44 * lift - (PI / 2 + .13) * strike + .11 * spring;
      if (strike > .3 && strike < 1) {
        local(-145, 119, 0, 1, strike);
        path("M-28 -16 Q-147 61 -116 242 Q-129 91 -28 -16 M-48 -45 Q-117 -10 -136 107 Q-102 -7 -48 -45", milk);
        pop();
      }
      local(wristX, wristY);
      path("M-53 4 Q-124 38 -93 108 Q-74 161 -16 160 Q44 158 55 117 Q72 62 35 11", suit, 12);
      path("M-84 46 Q-113 125 -26 144 L3 138 Q-72 145 -84 46", "#585579");
      path("M-29 116 Q37 106 52 70 Q63 126 4 145", ink);
      oval(-6, 31, 72, 59, cool, 10);
      path("M-70 23 Q-59 70 -21 72 Q-41 81 -63 62", silk);
      // Long axis of the handle is vertical in the wrist frame.
      local(0, 0, angle);
      path("M-17 -190 Q-8 -68 -19 58 C-26 77 25 77 19 58 Q8 -68 17 -190Z", "#a4362a", 10);
      path("M-10 -166 Q-2 -103 -11 51 L-1 51 L3 -166Z", "#f69235");
      path("M-24 -149 Q0 -141 24 -149 L21 -133 Q0 -123 -21 -133Z M-24 45 Q0 52 24 45 L25 63 Q0 79 -25 63Z", gold, 7);
      line("M-14 -139 L-6 -138 M-14 56 L-6 57", 5, milk);
      local(0, -180, 0, .955 + .045 * lift, 1);
      gavelHead();
      pop();
      pop();
      // The thumb and the three visible digits grip the rotating handle.
      local(0, -4, angle * .48);
      path("M-52 13 C-66 -6 -57 -45 -31 -45 Q-14 -56 -1 -45 Q28 -52 28 -27 C64 -33 65 18 39 36 Q20 57 -23 46 Q-48 44 -52 13", fur, 11);
      path("M-39 -32 C-7 -58 25 -38 24 -24 Q55 -28 48 8 Q33 40 11 29 Q-23 46 -37 12", milk);
      path("M-47 -23 Q-36 22 -8 26 Q27 44 47 13 Q35 48 -14 43 Q-60 38 -47 -23", ginger);
      line("M25 -36 Q34 -18 9 -14 Q-1 2 11 13 M-21 -44 Q-32 -32 -22 -16 M0 -45 Q-11 -37 -3 -18", 7);
      line("M-46 9 L-28 12 M-34 26 L-14 29", 6, "#bd4526");
      pop();
      pop();
    }
    ctx.save();
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.translate(312, 2.5 * breath * (1 - lift) + .35 * tuck + bounce * .5);
    gown();
    local(wobble, tuck + bounce - (shock ? 6 : 0), happy ? .032 * sin(t * 6) : .006 * sin(t * 2));
    head();
    expression();
    pop();
    arm();
    ctx.restore();
  };
})();
