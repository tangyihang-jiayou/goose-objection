/* The prosecutor. All dimensions are in a 600 × 600 local coordinate system. */
(() => {
  'use strict';
  const ink = '#181629', feather = '#32324e', lit = '#565471', blue = '#8f91b1';
  const suit = '#ba215a', ruby = '#fa4064', wine = '#70184b', dark = '#461442';
  const white = '#fff9e6', shade = '#b5b7d9', gold = '#ffbd22', fire = '#ed6912';
  const silver = '#e0edf2', ice = '#83edff', tears = '#3aa7ef';
  const paths = new Map();
  function path(d) {
    if (!paths.has(d)) paths.set(d, new Path2D(d));
    return paths.get(d);
  }

  window.drawCrow = function drawCrow(c, t, mood, talk = 0) {
    const {sin, cos, PI, min, max, abs} = Math;
    const angry = mood === 'angry', shock = mood === 'shock', cry = mood === 'cry';
    const panic = shock || cry, smug = !panic && !angry;
    const mouth = min(1, max(0, talk));
    const phase = t * PI * 2;
    const breath = sin(phase * .49);
    const beat = (t + 0.55) % 3.86;
    const push = smug ? Math.exp(-(((beat-.89)/.23)**2)) : 0;
    const blink = panic ? 1 : 1 - .97 * Math.exp(-(((beat-2.35)/.052)**2));
    const x = shock ? 13 + 4 * sin(phase*10) : cry ? 4*sin(phase*5) : angry ? -3 : 0;
    const y = shock ? -4 + sin(phase*11)*3 : cry ? 8+abs(sin(phase*3))*6 :
      angry ? 6 + sin(phase*3)*3 : 3 * breath;
    function draw(p, f, w = 0, s = ink) {
      if (f) {c.fillStyle = f; c.fill(p);}
      if (w) {c.strokeStyle = s; c.lineWidth = w; c.stroke(p);}
    }
    function q(d, f, w, s) {draw(path(d), f, w, s);}
    function stroke(d, w, s) {q(d, null, w, s);}
    function oval(a,b,rx,ry,f,w,s,r=0) {
      const p = new Path2D();
      p.ellipse(a,b,rx,ry,r,0,2*PI);
      draw(p,f,w,s);
    }
    function frame(x,y,r=0,sx=1,sy=sx) {
      c.save(); c.translate(x,y); c.rotate(r); c.scale(sx,sy);
    }
    function pivot(x,y,r,sx=1,sy=sx) {
      frame(x,y,r,sx,sy); c.translate(-x,-y);
    }
    function star(x,y,r,rot=0) {
      frame(x,y,rot,r/24);
      q('M0 -24 Q3 -4 20 0 Q3 2 0 24 Q-3 2 -20 0 Q-3 -4 0 -24Z', '#fff', 2.7, '#ffefaa');
      c.restore();
    }
    function drop(x,y,size,r=0) {
      frame(x,y,r,size/40);
      q('M-1 -24 C-6 -11 -18 0 -15 12 C-12 28 14 26 15 9 C16 -3 5 -14 -1 -24Z',ice,4.5);
      q('M-13 6 Q-5 22 13 8 Q10 22 -2 20 Q-11 18 -13 6Z',tears);
      oval(-6,2,4,7,'#fff',0,null,.27);
      c.restore();
    }

    function suitAndCravat() {
      q('M48 636 Q47 527 91 468 Q122 425 211 394 L336 353 Q436 368 506 409 Q557 433 568 521 L584 637Z', suit,13);
      q('M55 606 Q55 522 98 470 L140 440 L147 551 L133 615Z', wine);
      q('M76 523 Q105 453 150 449 L169 409 Q105 428 76 523Z', ruby);
      q('M138 574 Q128 492 178 433 L341 407 L317 621 L154 621Z',dark,8);
      q('M125 464 L144 416 Q169 393 225 369 L200 458 L197 608 L113 504 L141 473 L111 469Z', ruby,9);
      q('M153 472 L184 450 L191 583 L135 508 L170 484 Z',suit);
      q('M430 398 Q534 410 555 489 Q529 459 482 462 L450 489 L390 520Z', ruby);
      q('M397 422 L503 471 L435 594 L285 630 L228 604Z',wine);
      q('M218 397 L393 350 L454 403 L369 445 L429 464 L195 628 L201 581Z', suit,10);
      q('M401 365 L437 402 L327 451 L385 474 L222 589 L234 578 L321 475 L302 447Z', ruby);
      q('M340 460 L378 466 L217 596Z', wine);
      stroke('M386 380 L426 402 L327 445 M360 457 L404 469 L291 550',4,'#ff917d');
      q('M201 364 Q285 385 390 332 L357 415 L278 479 L230 444 L176 411Z',shade,9);
      q('M181 390 L212 407 L223 439 L184 424Z M286 419 L350 391 L276 465Z', white);
      q('M200 416 Q204 463 156 489 L173 501 L146 525 L165 534 Q147 550 142 563 Q190 580 245 564 L267 554 L255 535 L296 520 L277 501 L298 487 Q253 470 250 418Z',white,9);
      q('M199 460 L222 460 Q213 494 167 521 L192 515 L163 563 L148 560 L172 533 L157 525 L188 496 L170 488Z M244 449 L255 466 L287 484 L262 493 L275 509 L249 512 L226 480 L230 465Z M240 518 L256 542 L245 557 L221 565Z',shade);
      stroke('M172 501 L191 496 M168 534 L196 525 M215 550 L222 510 M242 494 L251 507 M271 500 L255 497',5);
      oval(229,434,35,30,fire,8);
      oval(229,429,32,26,gold,5);
      q('M205 430 L223 409 L252 425 L232 451Z', '#852452',4);
      q('M209 428 L224 414 L245 426 L226 432Z',ruby);
      oval(221,423,5,4,'#fff');
      // Gold pin on the lapel
      frame(377,409,.17);
      q('M0 -24 L8 -16 L20 -18 L21 -6 L27 2 L18 11 L15 22 L3 19 L-8 25 L-14 15 L-25 12 L-22 1 L-26 -10 L-14 -15 L-10 -24Z',gold,5);
      oval(0,0,13,13,fire,4);
      q('M-9 -1 L0 -11 L9 -1 L0 10Z', '#fff5a3');
      c.restore();
    }
    function feathers() {
      q('M177 320 C127 312 100 241 120 184 Q136 103 224 83 Q265 44 338 35 L321 57 Q410 13 465 40 L424 64 Q486 57 524 99 L472 104 Q509 115 531 161 L489 153 Q515 184 497 239 Q513 247 536 248 Q532 273 506 288 L538 303 Q525 332 473 333 L499 355 Q464 379 413 364 Q384 404 303 413 Q231 426 193 385Z',feather,13);
      q('M147 165 Q166 103 248 92 Q278 65 312 51 L296 76 Q369 39 438 43 L392 75 Q466 63 506 94 Q429 84 387 129 Q343 111 291 143 L302 110 Q270 108 228 132 Q185 118 147 165Z',lit);
      q('M241 99 L274 80 L262 96 Q297 78 368 65 L323 82 L335 86 Q279 87 241 99Z M385 90 Q425 75 469 84 Q414 87 392 102 L400 93Z',blue);
      q('M129 176 Q135 239 200 264 L406 198 Q472 189 489 164 Q497 224 473 245 L512 259 L473 277 L519 303 L444 321 L474 351 L400 350 Q382 393 301 405 L216 382Z',ink);
      q('M389 267 L452 217 L433 262 L489 267 L458 288 L488 294 Q455 334 392 331 Q356 363 318 343Z',feather);
      q('M392 286 L441 253 L432 278 L462 282 L434 300 L445 304 Q390 326 376 311Z',lit);
      stroke('M462 142 Q473 169 458 197 M424 326 L459 320',6);
      if(shock) {
        q('M128 177 Q215 72 351 111 Q427 124 450 197 Q310 263 128 241Z','#272640');
        stroke('M158 134 L153 159 M181 120 L177 159 M208 117 L205 177 M235 104 L231 183 M259 98 L255 155 M282 92 L278 152 M307 89 L305 150 M333 94 L333 141 M354 102 L358 143 M377 111 L383 150',7,ink);
      }
      if (angry) {
        q('M372 281 Q404 259 444 263 L437 281 L465 290 Q422 320 373 308Z', '#c83c53');
        stroke('M395 303 L405 279 M417 301 L427 277 M436 299 L444 284',5);
      }
    }
    function normalEyes() {
      pivot(230,239,0,1,blink);
      q('M128 197 L212 220 L194 268 Q136 259 128 197Z M253 222 L411 184 Q396 261 306 267 Q258 272 253 222Z', white, 7);
      q('M134 202 L205 224 L202 238 L143 224Z M256 223 L401 191 L393 208 L259 242Z', angry ? '#ffb3a7' : '#bad0e1');
      oval(167,232,14,23,ink);
      oval(303,236,19,28,ink);
      oval(164,232,6,11,angry ? ruby : gold);
      oval(298,236,9,14,angry ? ruby : gold);
      oval(302,235,6,11,ink);
      oval(309,225,6,6,'#fff');
      oval(169,223,4,4,'#fff');
      if(smug) {
        q('M145 246 L191 265 L172 271 L153 259Z M270 262 Q310 249 372 239 L340 269 L277 273Z',feather);
        stroke('M145 246 L191 265 M270 262 Q310 249 372 239',6);
      } else {
        stroke('M152 258 L175 264 M295 269 Q335 270 364 253',4);
      }
      c.restore();
    }
    function panicEyes() {
      if (shock) {
        oval(160,226,52,66,white,10);
        oval(319,222,81,76,white,10);
        oval(148,226,10,15,ink);
        oval(297,227,13,19,ink);
        oval(294,220,5,5,'#fff');
        stroke('M121 174 Q151 145 183 163 M267 162 Q329 115 387 173 M394 271 L412 265 M393 281 L406 279',5);
      } else {
        q('M133 209 Q165 218 192 192 Q186 236 154 236Z M268 189 Q320 224 383 204 Q331 254 268 189Z',lit);
        stroke('M125 208 L189 237 L133 265 M383 196 L274 233 L386 266',18);
        stroke('M124 208 L189 237 L133 265 M383 196 L274 233 L386 266',8,'#fff5c9');
      }
    }
    function eyebrows() {
      if (shock) {
        q('M89 162 Q137 78 192 123 Q194 143 174 134 Q144 120 89 162Z M248 129 Q262 82 322 107 L394 149 Q307 116 275 142 Q256 154 248 129Z',ink,5);
      } else if(cry) {
        q('M100 196 Q157 187 184 142 Q213 113 204 159 Q181 208 100 196Z M254 144 Q256 106 283 140 Q307 184 398 177 Q298 218 254 144Z',ink,6);
      } else {
        pivot(229,217,0,1,angry ? 1.23 : 1);
        q('M87 137 Q113 162 174 168 Q207 170 222 207 L211 221 Q194 209 164 206 Q99 194 87 137Z M236 204 Q248 177 307 166 Q383 154 423 120 Q416 174 344 194 L255 222Z',ink,6);
        if(angry) q('M95 140 Q160 154 219 220 L210 230 Q168 198 121 186Z M234 211 L375 155 Q360 195 244 232Z',ink,6);
        q('M110 166 Q144 181 174 180 L192 189 Q153 186 110 166Z M272 190 Q365 169 396 149 Q377 170 326 181Z',lit);
        c.restore();
      }
    }
    function beak() {
      const gape = shock ? .36 + mouth*.13 : cry ? .16 + mouth*.22 : angry ? mouth*.31 : .015 + mouth*.25;
      const a = 330, b = 313;
      const h = (x,y) => [a+(x-a)*cos(gape)+(y-b)*sin(gape),b+(y-b)*cos(gape)-(x-a)*sin(gape)];
      if (angry) {
        const [bx, by] = h(86, 349);
        const [mx, my] = h(205, 369);
        draw(new Path2D('M81 291 L326 303 L338 323 Q'+mx+' '+my+' '+bx+' '+by+'Z'), '#49102f', 9);
        pivot(330,313,-gape);
        q('M83 348 Q130 331 220 329 L258 333 L330 322 Q287 385 121 358Z', white,6);
        stroke('M130 342 L141 369 M179 330 L193 358 M233 332 L244 356 M278 332 L284 352',4);
        q('M78 345 Q202 376 343 318 Q313 388 176 388 Q127 386 78 345Z',fire,10);
        q('M96 353 Q166 374 268 347 Q170 412 96 353Z',gold);
        stroke('M149 369 Q175 377 206 369',5,'#ffe596');
        c.restore();
        q('M77 291 L246 282 L338 318 Q259 335 199 329 Q133 335 88 342Z',white,6);
        stroke('M131 305 L132 334 M176 300 L181 330 M226 297 L232 328 M274 302 L284 328',4);
        q('M339 317 Q283 288 238 241 Q214 218 181 243 C139 275 43 236 20 307 Q14 334 34 362 Q47 319 86 315 Q209 300 339 317Z',gold,11);
        q('M312 309 Q179 299 89 311 Q46 316 34 349 Q42 289 129 288 Q221 289 254 264Z',fire);
        q('M42 294 Q67 266 155 264 Q192 244 206 243 L181 261 Q237 252 247 267 L203 266 Q96 270 42 294Z','#fff39c');
        oval(180,277,15,6,ink,0,null,-.27);
        oval(218,270,6,4,ink);
        stroke('M327 296 Q350 314 344 336',8);
        return;
      }
      const [bx,by]=h(90,334);
      const [mx,my]=h(194,350);
      draw(new Path2D('M67 308 L322 286 L342 312 Q'+mx+' '+my+' '+bx+' '+by+'Z'), '#49102f', 8);
      if (mouth>.1 || panic) {
        pivot(330,313,-gape);
        q('M106 338 Q117 306 155 318 Q187 298 220 337 L189 358 L120 353Z', '#ff6279',5);
        stroke('M154 318 L160 327',4,'#c12356');
        c.restore();
      }
      pivot(330,313,-gape);
      q('M79 327 Q218 366 340 301 Q327 346 259 369 Q146 407 79 327Z',fire,10);
      q('M100 341 Q182 373 285 335 Q210 407 100 341Z',gold);
      stroke('M148 360 Q176 370 212 365',5,'#ffe596');
      c.restore();
      if(smug) {
        q('M72 306 L326 279 Q261 345 175 346 Q102 344 72 306Z',white,6);
        q('M184 316 L306 288 L276 312 L166 337 L107 327Z', shade);
        stroke('M163 315 L170 342 M221 306 L227 335 M269 302 L271 317',4);
      }
      q('M344 276 Q298 304 270 277 L239 244 Q211 216 181 243 C139 275 52 254 25 315 Q16 334 32 355 Q46 328 89 328 Q263 338 344 276Z',gold,11);
      q('M321 292 Q243 332 89 323 Q48 323 32 344 Q56 301 129 303 Q250 315 279 279 Q299 297 321 292Z',fire);
      q('M46 303 Q61 282 155 264 Q192 244 206 243 L181 261 Q237 252 247 267 L203 266 Q91 282 46 303Z','#fff39c');
      oval(180,278,15,6,ink,0,null,-.27);
      oval(218,269,6,4,ink);
      stroke('M333 265 Q359 275 359 302',8);
    }
    function glasses() {
      if(shock) {
        frame(337,379+12*sin(phase*1.8),.34+.1*sin(phase*1.8),.87);
        c.translate(-228,-229);
      } else if(cry) {
        frame(210,317+6*sin(phase*3),.23,.95);
        c.translate(-228,-229);
      } else {
        frame(228,230-16*push+3*mouth,-.045*push);
        c.translate(-228,-229);
      }
      const left = 'M99 188 L211 213 L196 276 Q193 286 177 282 L135 269 Q118 264 113 248Z';
      const right = 'M242 215 L427 172 L403 249 Q398 265 377 269 L273 287 Q255 289 251 275Z';
      stroke('M399 208 L484 185 M198 235 Q226 220 247 236',20);
      stroke('M399 208 L484 185 M198 235 Q226 220 247 236',8,silver);
      for(const rim of [left,right]) {
        q(rim,panic ? 'rgba(145,226,250,.60)' : 'rgba(137,230,255,.12)',19);
        q(rim,null,8,silver);
        c.save(); c.clip(path(rim));
        q('M99 196 L131 185 L191 291 L167 287Z M294 180 L324 171 L400 284 L378 292Z M335 180 L348 176 L416 276 L405 281Z','rgba(235,254,255,.42)');
        if (smug && beat<1.5 && beat>.72) {
          const pos = (beat-.72)*650;
          frame(pos,0,-.55);
          c.globalAlpha *= .95;
          c.fillStyle = '#fff';
          c.fillRect(-210,50,52,400);
          c.fillRect(-146,50,10,400);
          c.restore();
        }
        c.restore();
      }
      stroke('M103 191 L205 214 M249 215 L418 176',4,'#fff');
      if(shock) {
        const crack = 'M305 204 L327 225 L317 230 L350 259 M287 281 L310 248 L292 243 L324 233 M320 230 L354 216 L371 223 L415 205';
        stroke(crack,6,'#54617d');
        stroke(crack,2.5,'#ffffff');
      }
      if(smug) {
        const flash = Math.exp(-(((beat-1.21)/.145)**2));
        star(416,181,12+flash*29,-.24 + flash*.44);
      }
      c.restore();
    }
    function nearWing() {
      // The raised index feather pivots on the cuff.
      const twist = smug ? -.067 - .017*breath - .015*push : angry ? -.15 : cry ? -.09 : .25;
      const y0 = smug ? 6*breath-17*push : angry ? -12+sin(phase*3)*15 : cry ? 8+sin(phase*3)*10 : 0;
      frame(492,435+y0,twist);
      if (angry) {
        q('M-50 -9 Q-69 -28 -77 -63 Q-87 -84 -66 -110 Q-57 -140 -37 -127 Q-16 -160 9 -133 Q32 -146 49 -116 Q79 -116 82 -84 Q93 -30 41 -1 L34 11Z',feather,12);
        q('M-52 -24 Q-85 -90 -67 -99 L-11 -76 Q9 -43 40 -85 L43 -68 Q70 -73 74 -89 Q77 -31 30 -13Z',ink);
        q('M-64 -95 Q-53 -115 -46 -113 L-43 -95Z M-30 -112 Q-19 -144 -7 -119 L-19 -101Z M14 -118 Q27 -130 35 -116 L12 -95Z M45 -93 Q62 -118 70 -94Z',lit);
        stroke('M-37 -127 L-53 -88 M9 -133 L-16 -80 M49 -116 L25 -67 M-73 -78 Q-43 -103 -18 -87 Q7 -71 -24 -49 L-39 -51',8);
      } else if (smug) {
        q('M-60 -5 C-72 -37 -98 -59 -94 -86 Q-89 -107 -64 -91 C-75 -116 -102 -181 -82 -202 Q-60 -219 -27 -116 Q-18 -138 5 -119 Q31 -133 39 -106 Q71 -114 69 -77 Q67 -31 24 -6 L23 16Z',feather,11);
        q('M-81 -79 Q-40 -72 -28 -33 L-17 -54 Q16 -52 57 -85 Q56 -46 11 -16 L-55 -16Z',ink);
        q('M-80 -190 Q-69 -202 -39 -112 L-46 -90Z M-11 -114 Q0 -113 7 -79 L-14 -97Z M13 -111 Q30 -124 36 -81Z M49 -98 Q64 -94 59 -77Z',lit);
        stroke('M-65 -91 Q-31 -73 -25 -53 M-27 -116 L-12 -73 M5 -119 Q19 -94 14 -80 M39 -106 L41 -83',7);
      } else {
        q('M-62 6 Q-111 -17 -118 -70 Q-123 -100 -95 -92 L-76 -77 Q-114 -149 -89 -153 Q-69 -159 -45 -105 Q-41 -182 -17 -172 Q4 -163 -1 -105 Q39 -164 56 -137 Q69 -121 33 -74 Q71 -104 76 -79 Q84 -43 31 9Z',feather,10);
        q('M-107 -80 Q-92 -78 -64 -48 Q-56 -74 -18 -72 L-35 -59 Q-8 -43 56 -77 Q43 -25 17 1 L-55 12Z',ink);
        q('M-89 -141 Q-70 -131 -56 -96Z M-33 -99 L-15 -159 L-13 -105Z M7 -94 L48 -131 L21 -90Z',lit);
        stroke('M-79 -79 L-62 -53 M-48 -97 L-39 -78 M0 -104 L-9 -78 M32 -72 L18 -57',6);
      }
      q('M-87 -20 Q-40 -50 45 -21 L37 25 L-80 33Z',white,9);
      q('M-49 -26 Q-3 -31 36 -16 L31 16 L-53 8Z',shade);
      stroke('M-70 -11 L-71 3 M-43 -18 L-46 -4',5);
      c.restore();
      frame(0,y0);
      q('M367 650 L367 624 Q353 578 387 525 L377 500 L395 493 L397 441 Q437 412 549 445 L554 489 Q592 552 554 627 L554 650Z',suit,12);
      q('M408 445 Q444 427 541 449 L549 484 Q502 452 410 472Z',ruby);
      q('M540 451 L547 494 L528 482 Q566 531 547 614 L407 618 Q477 576 450 507 Q495 524 504 511 L476 481 L516 483 L517 447Z',wine);
      stroke('M402 492 Q417 483 459 499 M390 526 L408 541 M478 560 L504 565',6);
      oval(519,535,11,13,gold,5);
      oval(523,578,11,13,gold,5);
      c.restore();
    }
    function farWing() {
      if(!panic && !angry) return;
      frame(115, (angry ? 542 : cry ? 536 : 512)+sin(phase*2)*5,panic ? -.16 : .3, .77);
      if(panic) {
        q('M-64 9 Q-121 -59 -109 -123 Q-98 -158 -68 -97 Q-72 -174 -47 -170 Q-25 -168 -23 -117 Q-6 -168 17 -147 Q31 -136 7 -84 Q46 -116 49 -84 Q49 -39 18 1Z',feather,12);
        stroke('M-65 -101 L-54 -73 M-23 -117 L-23 -71 M7 -85 L0 -62',7);
      } else {
        q('M-70 14 Q-130 -38 -117 -84 Q-111 -113 -84 -104 Q-75 -130 -46 -116 Q-31 -141 -5 -116 Q25 -133 36 -102 L42 -78 Q69 -61 23 29Z',feather,11);
        stroke('M-84 -104 L-65 -55 M-46 -116 L-31 -64 M-5 -116 L9 -77 M42 -78 Q6 -86 -15 -64 Q-20 -43 20 -39',8);
        q('M-109 -84 Q-98 -109 -86 -68Z M-73 -94 Q-73 -119 -47 -78Z M-35 -108 Q-34 -120 -11 -90Z',lit);
      }
      q('M-82 32 L-91 -15 L32 -30 L32 29Z',white,10);
      q('M-70 230 L-107 34 L-100 5 Q-60 -13 47 -8 L64 81 L53 220Z',suit,14);
      q('M-93 13 Q-39 -2 39 0 L43 29 Q-28 12 -95 34Z',ruby);
      stroke('M12 77 L50 58',7);
      c.restore();
    }
    function sob() {
      const f = (t*2.7)%1;
      frame(342,239,.13+sin(phase*3)*.045);
      q('M-9 8 Q-15 -21 6 -16 Q29 -32 43 -9 Q71 -7 61 23 Q40 69 66 114 Q94 167 71 219 Q55 245 38 211 Q20 217 21 191 Q34 147 5 108 Q-14 80 -9 8Z',ice,7);
      q('M-5 8 Q6 41 4 50 Q5 98 32 118 Q53 164 43 191 Q40 211 66 214 Q51 235 43 201 Q19 217 25 182 Q31 146 0 99 Q-11 83 -5 8Z',tears);
      stroke('M1 1 L13 -3 M28 21 Q22 45 32 64 M48 113 Q65 146 60 171',10,'#fff');
      drop(50+f*25,241+f*62,40*(1-f),-.34);
      c.restore();
      frame(129,239,.45+sin(phase*3)*.06,-.75,.95);
      q('M-21 10 Q-13 -16 10 -5 Q33 -14 40 11 Q25 47 43 92 Q57 132 28 142 Q-4 148 5 97 Q2 74 -18 53 Q-33 41 -21 10Z',ice,7);
      q('M-10 21 Q12 43 16 93 L13 120 Q20 146 39 126 Q22 167 9 123 Q12 74 -17 42Z',tears);
      stroke('M-4 5 L13 9 M23 31 L22 55',7,'#fff');
      drop(23+f*21,158+f*47,33*(1-f),-.34);
      c.restore();
    }
    function steam() {
      frame(477,95-.5*breath,.21 + sin(phase*2)*.05,.94 + sin(phase*3)*.05);
      const sign = 'M-42 -9 Q-13 -4 -11 -36 M12 -42 Q5 -5 41 -11 M40 11 Q5 5 11 43 M-10 41 Q-3 6 -44 9';
      stroke(sign,20);
      stroke(sign,10,'#ff414b');
      c.restore();
    }
    c.save();
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.clip(path('M0 0 H600 V600 H0Z'));
    frame(x*.45,y*.45);
    suitAndCravat();
    c.restore();
    frame(x,y);
    pivot(298,347,shock?.06:cry?-.08:angry?-.075:-.025+.012*breath);
    feathers();
    panic ? panicEyes() : normalEyes();
    eyebrows();
    beak();
    glasses();
    if(cry) sob();
    if(angry) steam();
    if(shock) {
      drop(540,162+9*breath,57,.62);
      drop(548,229+7*breath,29,1.1);
      drop(81,151+7*breath,36,-.65);
    }
    c.restore();
    c.restore();
    farWing();
    nearWing();
    c.restore();
  };
})();
