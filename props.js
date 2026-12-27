// Evidence illustrations. Coordinates are local to a 200 × 156 canvas.
(() => {
  'use strict';
  const ink = '#181629', white = '#fffef3', cream = '#fff3ca', lilac = '#bcc6e3',
    red = '#ff4852', ruby = '#b12049', pink = '#ff93a4', gold = '#ffd744',
    amber = '#f39424', lemon = '#ffef7a', aqua = '#69eaf2', teal = '#008ca9',
    ice = '#c8faff', sea = '#319ada', navy = '#494874', green = '#5ed990';
  const paths = new Map();

  window.drawProp = function drawProp(ctx, id) {
    ctx.save();
    ctx.lineCap = ctx.lineJoin = 'round';
    function paint(path, color, weight, stroke) {
      if (color) {
        ctx.fillStyle = color;
        ctx.fill(path);
      }
      if (weight) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = weight;
        ctx.stroke(path);
      }
    }
    function p(data, color, weight = 6, stroke = ink) {
      let path = paths.get(data);
      if (!path) paths.set(data, path = new Path2D(data));
      paint(path, color, weight, stroke);
    }
    const line = (data, color = ink, weight = 4) => p(data, null, weight, color);
    const flat = (data, color) => p(data, color, 0);
    function oval(x, y, rx, ry, color, weight = 6, stroke = ink, angle = 0) {
      const path = new Path2D();
      path.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
      paint(path, color, weight, stroke);
    }
    function clipOval(x, y, rx, ry) {
      const path = new Path2D();
      path.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      ctx.clip(path);
    }
    const dot = (x, y, r, color = ink) => oval(x, y, r, r, color, 0);
    function rect(x, y, w, h, radius, color, weight = 6, stroke = ink) {
      const path = new Path2D();
      if (path.roundRect) path.roundRect(x,y,w,h,radius);
      else {
        path.moveTo(x + radius, y);
        path.arcTo(x + w, y, x + w, y + h, radius);
        path.arcTo(x + w, y + h, x, y + h, radius);
        path.arcTo(x, y + h, x, y, radius);
        path.arcTo(x, y, x + w, y, radius);
        path.closePath();
      }
      paint(path, color, weight, stroke);
    }
    // Optical center and scale, including the hand-drawn outlines.
    function frame(cx, cy, zoom) {
      ctx.translate(100, 78);
      ctx.scale(zoom, zoom);
      ctx.translate(-cx, -cy);
    }
    function tilt(deg, x = 100, y = 78) {
      ctx.translate(x, y);
      ctx.rotate(deg * Math.PI / 180);
      ctx.translate(-x, -y);
    }
    function shine(x, y, r, fill = gold) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(r / 12, r / 12);
      p('M0 -14 Q2 -2 11 0 Q2 2 0 14 Q-2 2 -11 0 Q-2 -2 0 -14Z', fill, 3.5);
      ctx.restore();
    }
    switch (id) {
      case 'camera':
        frame(99.25, 74.75, 1.047);
        p('M158 89 L178 92 Q184 94 184 99 L184 133 Q184 137 179 138 L158 141Z', lilac);
        p('M92 84 L112 73 L126 116 L159 104 L160 124 L120 140 Q114 142 110 135Z', navy);
        p('M119 107 L125 119 L156 108 L156 116 L120 129 L103 87 L111 84Z', lilac, 0);
        oval(106, 95, 14, 13, lilac, 5);
        dot(106, 95, 5);
        p('M20 55 L133 15 L174 36 L175 70 Q175 75 170 78 L68 121Z', lilac);
        flat('M71 98 L172 55 L172 72 L70 117Z', '#828cb9');
        line('M141 69 L140 76 M149 66 L148 73 M157 63 L156 70', ink, 4);
        p('M20 42 L138 9 L181 28 L181 48 L70 91 L16 71Z', white);
        flat('M76 77 L178 34 L178 46 L76 85Z', '#d4e2ff');
        line('M66 71 L181 28', ink, 4);
        line('M94 68 L114 60', red, 5);
        p('M20 43 L68 66 Q76 69 76 78 L74 115 Q74 125 64 121 L24 100 Q17 96 17 87 L15 52 Q15 41 20 43Z', navy);
        oval(44, 84, 18, 25, ink, 4, ink, -.47);
        oval(42, 84, 13, 19, teal, 3, aqua, -.47);
        oval(42, 84, 8, 12, ink, 0, ink, -.47);
        dot(38, 76, 5, white);
        dot(47, 89, 2.8, aqua);
        dot(64, 76, 4, red);
        break;
      case 'clock':
        frame(103, 76.75, 0.914);
        ctx.translate(0, 5);
        tilt(10);
        p('M65 107 L48 132 Q41 143 56 140 L81 122 M133 108 L151 130 Q161 141 144 140 L115 121', navy);
        line('M60 41 L47 29 M138 41 L150 28 M100 35 L100 14', ink, 8);
        rect(87, 6, 26, 12, 5, gold, 5);
        p('M25 46 C13 12 48 -8 71 12Z M128 12 C152 -8 187 14 175 46Z', red);
        line('M30 27 Q33 18 40 16 M143 11 L148 11', white, 5);
        oval(103, 80, 58, 55, ruby, 7);
        oval(98, 77, 56, 55, red, 6);
        oval(98, 77, 44, 44, cream, 4);
        flat('M56 79 A42 42 0 0 1 138 65 Q103 27 56 79', '#f4c899');
        for (let i = 0; i < 12; i++) {
          ctx.save();
          tilt(i * 30, 98, 77);
          if (i % 3) dot(98, 41, 2.5, navy);
          else line('M98 40 V45', ink, 5);
          ctx.restore();
        }
        line('M80 63 L98 77 L119 57', ink, 7);
        line('M92 70 L115 99', red, 4);
        dot(98, 77, 6, ink);
        dot(98, 77, 2.7, gold);
        line('M14 63 L29 59 M21 78 L31 72 M172 60 L188 65 M169 74 L179 81', ink, 5);
        break;
      case 'phone':
        frame(101.5, 78.25, 0.963);
        ctx.save();
        tilt(-12, 82, 78);
        rect(40, 12, 83, 133, 14, '#29294b', 7);
        rect(40, 10, 78, 129, 12, navy, 5);
        rect(47, 19, 64, 111, 6, aqua, 4);
        flat('M49 67 L93 21 H109 V35 L49 98Z M49 107 L109 45 V57 L49 119Z', ice);
        rect(62, 13, 34, 15, 6, ink, 0);
        line('M72 21 H83', lilac, 3);
        line('M69 123 H88', ink, 4);
        p('M53 50 H76 Q83 50 83 56 V65 Q83 70 77 70 H64 L53 75Z', white, 3);
        line('M60 59 H75', navy, 3);
        ctx.restore();
        p('M76 37 Q76 22 93 22 H153 Q174 22 174 42 V67 Q174 84 157 84 H124 L101 101 L102 84 H93 Q76 84 76 68Z', green, 7);
        flat('M80 60 Q88 75 101 75 H156 Q166 75 170 67 Q170 80 156 80 H122 L105 93 V80 H95 Q80 80 80 67Z', '#20ae84');
        line('M86 41 Q86 32 96 32 H107', '#caffcd', 5);
        [102,125,148].forEach(x => dot(x, 54, 7, white));
        break;
      case 'paper':
        frame(103.75, 75.75, 1.003);
        tilt(-10);
        rect(45, 16, 111, 121, 6, lilac);
        p('M52 11 H128 L162 42 V130 Q162 136 156 136 H57 Q52 136 52 131Z', white);
        flat('M125 17 V50 L158 59 V44Z', lilac);
        p('M127 11 V37 Q127 43 133 43 H162Z', cream, 5);
        line('M69 31 H105', ink, 7);
        line('M69 53 H112 M69 66 H145 M69 79 H133 M69 92 H106', navy, 4);
        line('M67 115 Q88 94 83 112 T91 116 L102 114', sea, 4);
        ctx.save();
        tilt(28,139,110);
        oval(139,110,28,28, '#ffe1cb', 5, '#ec3140');
        p('M139 91 L144 103 L157 104 L147 113 L150 126 L139 119 L128 126 L131 113 L121 104 L134 103Z', '#ec3140', 0);
        ctx.restore();
        break;
      case 'receipt':
        frame(96.5, 72, 0.986);
        tilt(9);
        p('M58 23 Q62 7 79 7 H145 Q163 6 161 32 H72Z', lilac);
        p('M145 7 Q130 8 133 38 L137 120 L126 131 H53 L49 30 Q47 8 66 7Z', white);
        flat('M121 10 H135 Q126 17 130 49 L133 103 H120Z', '#dde5fc');
        line('M68 26 H110', ink, 7);
        for (let i = 0; i < 3; i++) {
          ctx.save();
          ctx.translate(0,i*13);
          line(i === 1 ? 'M66 45 H80 M109 45 H117' : 'M66 45 H92 M109 45 H117', navy, 4);
          ctx.restore();
        }
        line('M63 82 h4 M75 82 h4 M87 82 h4 M99 82 h4 M111 82 h4', navy, 3);
        line('M91 94 H119', red, 6);
        p('M29 104 H113 C108 125 120 134 136 128 L127 138 L115 133 L101 143 L89 136 L76 145 L64 137 L53 145 L45 136 Q28 127 29 104Z', cream);
        line('M47 114 L49 125 M54 114 L56 125 M63 114 L65 125 M72 114 L74 125 M79 114 L81 125 M89 114 L91 125 M98 114 L100 125', ink, 3);
        shine(159,78,12);
        break;
      case 'fish':
        frame(99.75, 72.25, 1.036);
        tilt(-14);
        p('M79 47 Q92 20 117 23 L114 32 L126 32 L119 50 M92 105 Q109 133 126 130 L119 107', teal);
        p('M131 73 Q154 58 178 47 Q188 65 175 79 Q190 94 180 114 Q153 105 133 88Z', aqua, 7);
        flat('M155 83 Q173 91 179 103 L178 110 L149 95Z', sea);
        line('M154 76 L169 64 M156 85 L170 95', teal, 4);
        p('M21 63 Q59 23 109 43 Q137 54 153 80 C128 121 63 134 19 92 L10 79Z', '#77e4df', 7);
        flat('M21 71 Q78 106 149 76 Q123 113 77 115 Q38 113 15 79Z', white);
        flat('M27 62 Q75 23 125 57 Q55 38 27 62', '#347cb5');
        line('M62 46 Q91 78 61 113', ink, 5);
        line('M14 81 L30 86 L25 91', ink, 4);
        oval(46, 70, 15, 16, white, 4);
        line('M40 64 L52 76 M52 64 L40 76', ink, 4);
        p('M81 87 Q92 70 110 74 Q104 92 81 87Z', teal, 4);
        line('M87 57 q6 10 12 0 M106 59 q6 10 12 0 M118 74 q6 10 12 0', teal, 4);
        line('M86 100 Q104 100 120 91', lilac, 3);
        line('M36 98 L40 96 M46 102 L50 100', pink, 4);
        break;
      case 'cake':
        frame(100.25, 69.5, 1.083);
        tilt(-5);
        p('M24 75 L42 119 Q121 147 174 124 L174 67 L126 39Z', amber, 7);
        flat('M30 81 Q85 107 140 97 L139 130 Q83 130 44 116Z', gold);
        p('M37 97 Q113 119 174 96 V109 Q119 132 40 108Z', pink, 4);
        line('M139 89 V133', ink, 4);
        p('M23 68 L129 34 Q158 33 175 59 Q184 74 175 86 Q165 92 160 79 Q153 78 153 92 Q145 109 137 94 Q134 83 127 86 Q114 101 103 86 Q99 82 96 95 Q86 110 78 95 L76 83 Q73 79 67 84 Q58 94 50 81 L24 78Z', white, 6);
        line('M25 67 L138 76 Q155 70 174 59', '#f3b8bd', 4);
        oval(109, 52, 33, 11, '#fbc5c4', 0);
        p('M89 33 Q83 15 106 19 Q131 9 135 34 Q141 53 115 60 Q97 62 89 33Z', red);
        flat('M128 24 Q126 50 102 49 Q112 65 130 49 Q136 37 128 24', ruby);
        p('M104 23 L90 12 L108 13 L113 6 L120 15 L134 12 L126 24 L111 21 L104 29Z', green, 4);
        line('M101 32 L102 35 M114 31 L115 34 M124 36 V38 M111 44 L112 46', cream, 3);
        shine(53,32,12);
        break;
      case 'shoe':
        frame(100.25, 77.25, 1.030);
        tilt(-12);
        p('M15 91 Q19 75 53 72 L90 44 L89 29 Q114 23 124 44 Q139 61 157 38 Q164 28 170 37 L179 92 L169 112 L27 116 Q11 107 15 91Z', red, 7);
        flat('M116 44 L123 49 Q149 68 164 40 L170 63 Q146 92 122 81 L87 99 L77 86Z', ruby);
        p('M14 96 Q20 107 78 98 Q147 78 179 87 Q187 95 184 111 L157 117 H119 Q103 129 39 123 Q9 121 14 96Z', white, 6);
        flat('M19 108 Q41 120 100 110 L123 105 L177 100 L181 109 L153 114 L117 114 Q88 126 35 119 Q22 118 19 108Z', lilac);
        p('M55 72 Q33 67 16 86 L15 98 Q36 107 70 100Z M149 85 Q158 54 170 56 L179 87Z', white, 4);
        p('M120 56 L91 79 L108 78 L95 93 L141 68 L119 70 L136 56Z', gold, 3);
        line('M66 62 L79 76 M78 53 L90 66 M90 44 L101 55', ink, 11);
        line('M66 62 L79 76 M78 53 L90 66 M90 44 L101 55', white, 5);
        line('M37 116 L40 123 M50 116 L53 123 M64 116 L67 123 M151 105 L153 114 M164 104 L166 112', ink, 4);
        line('M17 45 H49 M32 33 H64', ink, 5);
        break;
      case 'tissue':
        frame(99, 75, 1.080);
        tilt(6);
        p('M15 77 L59 52 H173 L185 96 L149 133 H24Z', aqua, 7);
        p('M140 75 L173 52 L185 96 L149 133Z', sea);
        p('M15 77 L59 52 H173 L140 77Z', ice);
        flat('M141 103 L145 129 H27 L24 111 Q81 130 141 103', '#36c1d8');
        flat('M156 99 L172 73 L175 82 L159 109Z', '#69eaf2');
        oval(95, 65, 45, 6, navy, 3.5);
        p('M64 65 Q74 51 68 42 Q47 22 52 17 Q91 11 113 27 Q133 20 149 8 Q143 32 125 47 Q118 55 122 65 Q96 72 64 65Z', white);
        flat('M72 31 Q89 36 97 66 L75 64 Q92 62 72 31 M105 65 Q128 23 138 23 L124 42 Q115 52 119 63Z', lilac);
        line('M97 42 Q106 30 114 26', ink, 4);
        for (let i = 0; i < 6; i++) {
          ctx.save();
          tilt(i*60,83,104);
          dot(83,93,7.6,white);
          ctx.restore();
        }
        dot(83,104,9,amber);
        dot(83,103,7,gold);
        line('M33 87 H51 M59 87 H61', white, 4);
        break;
      case 'scale':
        frame(105, 78.75, 1.025);
        tilt(-8);
        p('M24 102 L36 41 Q38 24 54 24 H146 Q163 24 165 43 L177 103 V119 Q177 138 160 138 H40 Q24 138 24 119Z', navy, 7);
        p('M24 103 L36 34 Q38 18 54 18 H146 Q163 18 165 34 L177 103 Q177 123 158 123 H43 Q24 123 24 103Z', '#a687ff', 6);
        flat('M27 102 Q75 119 156 105 Q173 100 172 92 Q179 121 157 120 H41 Q27 120 27 102', '#7651bb');
        line('M48 59 L40 104 M153 59 L162 104', ink, 16);
        line('M48 59 L40 104 M153 59 L162 104', navy, 9);
        line('M61 97 H140 M64 86 H137 M66 76 H135', '#7651bb',4);
        line('M46 37 Q46 28 56 28 H66', '#e2d8ff', 5);
        p('M64 45 Q100 19 136 45 L122 66 H77Z', cream, 5);
        line('M76 43 L79 48 M87 39 L89 44 M100 38 V43 M113 39 L111 44 M124 44 L121 48', ink, 3);
        line('M100 60 L119 43', red, 5);
        dot(100,60,6,ink);
        dot(100,60,2.5,red);
        break;
      case 'mic':
        frame(101, 77.5, 1.014);
        line('M62 118 C7 123 22 156 53 141 Q88 124 120 141', ink, 8);
        p('M94 48 L146 92 L67 137 Q58 140 43 115Z', navy, 7);
        flat('M54 105 L93 56 L105 73 L62 116Z', '#968ddd');
        p('M93 47 L144 93 L124 104 Q95 98 80 66Z', gold, 5);
        line('M54 105 L76 130 M83 107 L97 96', ink, 6);
        line('M84 106 L90 101', red, 3.5);
        oval(133,55,45,45, lilac,7);
        ctx.save();
        clipOval(133,55,42,42);
        oval(120,42,43,42,white,0);
        for(let i=-4; i<=4; i++) {
          ctx.save();
          ctx.translate(0, i * 12);
          line('M89 30 L177 80 M89 80 L177 30', '#767ba2', 3.5);
          ctx.restore();
        }
        p('M91 30 L104 22 Q128 63 174 71 L166 85 Q120 79 91 30Z', gold, 5);
        line('M104 35 Q123 60 146 67', white, 4);
        ctx.restore();
        line('M101 44 Q97 56 107 69', white, 5);
        shine(45,48,15);
        shine(64,26,8);
        break;
      case 'jar':
        frame(98, 76.5, 0.960);
        tilt(8);
        p('M52 27 H148 V41 Q160 46 160 58 V123 Q160 143 138 143 H62 Q40 143 40 123 V59 Q40 46 52 41Z', ice, 7);
        flat('M151 49 L154 52 L155 123 Q153 136 139 137 H70 Q120 114 151 49Z', '#7be1f0');
        p('M52 66 Q72 53 83 65 Q100 43 113 60 Q132 49 148 67 V121 Q148 131 137 131 H65 Q52 131 52 121Z', '#8e4246', 4);
        for (const [x,y,a] of [[71,73,-32],[101,67,53],[132,72,20],[69,97,24],[99,94,-19],[131,98,24],[74,116,-60],[108,116,65]]) {
          ctx.save();
          ctx.translate(x,y);
          tilt(a,0,0);
          p('M0 -16 C18 -7 16 13 1 13 C-14 13 -20 -3 0 -16Z', '#ffb946', 4);
          flat('M-10 -2 Q-10 7 0 4 Q10 1 8 -6 Q17 8 0 11 Q-8 10 -10 -2', '#cc6737');
          line('M-4 -5 L-6 -1', lemon, 3);
          ctx.restore();
        }
        line('M48 56 V96 M48 107 V111 M151 114 V80', white, 5);
        rect(45, 11, 110, 24, 7, red, 6);
        flat('M48 19 Q110 31 152 20 V30 Q149 32 145 32 H51Z', ruby);
        line('M56 19 H77 M85 19 H90', '#ffd4ae', 4);
        line('M54 42 H146', '#55a7c1', 4);
        break;
      case 'coffee':
        frame(102, 76.25, 0.963);
        tilt(-12);
        p('M49 40 H151 L138 132 Q138 143 128 143 H72 Q61 143 61 132Z', cream, 7);
        flat('M128 41 H148 L134 132 Q133 139 127 139 H86 L119 135Z', '#dc995e');
        p('M47 57 H153 L147 115 H53Z', '#e77733');
        flat('M127 60 H150 L145 112 H120Z', '#ae3936');
        line('M64 68 L67 93', '#ffc256', 5);
        oval(100, 85, 26, 26, gold, 5);
        p('M104 64 L82 89 H98 L92 107 L119 80 H103Z', ink, 2);
        p('M42 40 L46 21 Q46 13 56 13 H144 Q154 13 154 21 L158 40Z', navy, 6);
        rect(37, 30, 126, 15, 5, '#2d2d52', 6);
        line('M55 23 H91 M100 23 H106', lilac, 4);
        line('M48 36 H72', navy, 4);
        shine(32, 84, 11);
        shine(173, 61, 13);
        break;
      case 'map':
        frame(95, 76.5, 1.000);
        tilt(5);
        p('M20 43 L75 25 L128 45 L175 21 L189 116 L130 143 L72 126 L11 146Z', '#a8e788', 7);
        flat('M77 30 L126 47 L129 139 L75 123Z', '#43c382');
        flat('M18 92 L66 64 L103 78 L180 90 L182 106 L105 95 L72 82 L15 113Z', '#58c7fe');
        line('M23 54 L56 86 L37 130 M56 86 L97 52 M56 86 L114 111 L178 60 M114 111 L113 134 M161 78 L179 115', cream, 8);
        line('M75 26 L72 127 M128 46 L130 142', ink, 4.5);
        line('M31 102 L45 116 M32 117 L45 102 M52 107 L58 105 M80 110 L87 113 M99 116 L106 114 M115 108 L117 103', ruby, 5);
        p('M127 92 Q94 56 94 36 A33 31 0 0 1 160 36 Q160 55 127 92Z', red, 6);
        flat('M154 27 Q157 43 126 73 L127 87 Q163 44 154 27', ruby);
        oval(127,37,13,13, white,5);
        line('M105 33 Q105 26 113 20', '#ffd6c1', 5);
        break;
      case 'key':
        frame(100.75, 76.25, 1.032);
        p('M78 60 L144 13 L181 17 L185 41 L165 57 L155 50 L145 57 L147 72 L135 80 L122 73 L97 93Z', amber, 7);
        p('M76 58 L147 9 L181 17 L182 31 L166 45 L155 39 L140 49 L143 64 L133 70 L121 64 L93 84Z', gold, 5);
        line('M98 62 L151 25 H166', '#be602e', 5);
        line('M105 52 L149 20', lemon, 5);
        oval(63,99,45,44, amber,7);
        oval(60,94,44,43, gold,5);
        flat('M21 86 Q30 50 72 56 L26 116Z M29 119 L75 57 L85 62 L38 127Z', lemon);
        oval(52,101,19,19, navy, 5);
        oval(55,105,14,13, ink, 0);
        line('M29 76 Q42 58 65 61', white, 5);
        shine(54,25,14);
        shine(132,107,15);
        break;
      case 'egg':
        frame(100.75, 80.25, 1.059);
        tilt(-8);
        p('M16 70 Q20 49 45 48 C63 47 58 14 96 16 Q119 18 137 35 C156 47 192 45 187 75 Q187 95 165 110 Q151 137 125 131 C99 122 87 151 61 137 Q44 131 42 118 Q12 113 16 70Z', cream, 7);
        flat('M20 72 Q24 52 46 51 C66 50 61 19 96 20 Q113 20 136 38 C155 50 181 46 181 66 Q178 105 145 106 Q128 116 103 114 Q84 137 61 119 C60 93 15 111 20 72Z',white);
        oval(103,79,42,40, '#fba322',6);
        oval(97,72,35,32,gold,0);
        line('M75 67 Q78 53 92 52',white,7);
        dot(74,78,3.5,white);
        line('M36 73 Q37 64 48 65 M144 115 Q154 112 153 103', '#e7b785', 5);
        dot(56,86,3, '#e7b785');
        dot(159,66,4,'#ffdda8');
        dot(166,77,2.5,'#ffdda8');
        break;
      case 'box':
        frame(97.25, 77.25, 1.040);
        tilt(-5);
        p('M19 42 L82 10 L180 34 L176 112 L114 145 L21 117Z', '#ca6d3e', 7);
        p('M19 42 L113 68 L114 145 L21 117Z', '#f6ab53', 6);
        p('M19 42 L82 10 L180 34 L113 68Z', '#ffd98a');
        flat('M24 85 L28 114 L111 140 L111 128Z', '#e28147');
        p('M54 53 L117 19 L142 25 L79 59 V90 L72 82 L66 86 L61 78 L54 80Z', cream, 3.5);
        p('M130 77 L166 60 L165 90 L130 107Z', white, 4);
        line('M136 83 L158 73 M136 91 L148 86', ink, 4);
        line('M137 118 L138 108 M145 114 L146 104 M152 111 L153 101 M162 106 L163 96', ink, 4);
        p('M35 98 L45 90 L56 104 L49 102 L49 111 L41 109 L41 100Z', ink, 2);
        line('M36 113 L55 119', ink, 4);
        break;
      case 'battery':
        frame(97.25, 80.25, 0.972);
        tilt(-17);
        rect(155,55,34,50,9,navy,7);
        line('M180 64 V80', lilac,4);
        rect(12,28,157,102,14,navy,7);
        rect(12,25,157,95,14,white,6);
        rect(23,37,135,71,7,'#393556',5);
        rect(29,43,31,59,4,red,3);
        line('M37 51 V78', pink, 6);
        p('M100 40 L72 78 H91 L83 105 L122 65 H97Z', gold,4);
        flat('M77 76 L96 50 L90 69 L111 69 L102 76Z', lemon);
        line('M60 14 L57 2 M78 14 L80 3 M44 18 L34 8', ruby, 6);
        break;
      case 'mirror':
        frame(107, 72, 0.862);
        ctx.save();
        tilt(35);
        p('M87 98 H113 Q106 115 117 147 C123 170 77 170 83 147 Q94 115 87 98Z', red);
        line('M93 149 L95 133',pink,5);
        dot(100,151,5,ink);
        oval(100,44,51,61,pink,7);
        oval(100,44,40,49,aqua,5);
        ctx.save();
        clipOval(100,44,37.5,46.5);
        flat('M53 47 L112 -7 H145 L60 73Z M54 85 L149 -6 L150 8 L63 90Z',white);
        flat('M81 99 Q147 54 121 -6 L160 11 L142 93Z',sea);
        ctx.restore();
        line('M53 47 Q51 14 79 -7',white,4);
        rect(84,96,32,15,6,gold,5);
        ctx.restore();
        shine(53, 50, 15);
        shine(162,108,11);
        break;
      case 'pillow':
        frame(100.25, 77, 0.960);
        tilt(-9);
        p('M21 13 Q35 25 58 23 Q103 13 140 24 Q163 30 178 17 Q174 37 183 62 Q190 83 179 105 Q168 128 180 144 Q153 126 125 132 Q87 141 55 128 Q28 124 15 136 Q28 116 16 91 Q8 68 21 45 Q27 33 21 13Z', '#81c9ff', 7);
        flat('M31 29 Q63 39 87 29 Q120 22 144 37 Q164 46 173 29 Q160 60 147 67 Q157 63 171 53 Q181 80 170 92 Q160 94 143 83 Q146 94 160 98 Q153 106 139 108 Q78 123 56 104 Q47 97 53 72 Q36 82 36 58 Q42 53 59 60 Q43 40 31 29Z', '#c3efff');
        flat('M24 75 Q41 114 73 124 Q89 130 110 122 Q129 118 154 119 Q171 109 173 76 Q184 81 174 105 Q167 124 172 135 Q153 124 124 129 Q95 136 59 125 Q37 117 25 126 Q36 111 24 75Z', '#6974db');
        line('M30 30 Q33 43 52 51 M171 34 Q164 51 149 58 M29 116 Q34 101 46 94 M163 124 Q159 109 149 104', '#2b589f', 4.5);
        line('M65 41 Q84 35 109 36 M124 38 L127 39', white, 6);
        break;
      case 'calendar':
        frame(90.25, 74.25, 1.003);
        tilt(7);
        p('M45 55 L147 35 L183 128 H65Z', navy, 6);
        p('M39 25 H158 L147 124 Q145 139 135 139 H21 Q28 129 29 117Z', lilac, 7);
        p('M39 24 H158 Q156 126 124 126 H10 Q31 116 39 24Z', white, 6);
        p('M36 54 L38 29 Q38 21 47 21 H150 Q158 21 158 29 L156 54Z', red, 5);
        for (const x of [59,97,135]) {
          dot(x,36,7,ink);
          rect(x-5,9,10,31,5,cream,4);
        }
        for (let j=0; j<3; j++) for(let i=0; i<5; i++) {
          rect(44 + i*21 - j*5,64+j*19,13,10,2, i>3 ? pink : lilac, 0);
        }
        line('M96 73 Q70 61 62 83 C54 117 106 107 100 80 Q97 70 82 66',red,6);
        break;
      case 'banana':
        frame(103.75, 70.5, 1.036);
        tilt(-6);
        p('M82 84 Q119 77 152 19 L159 11 L176 20 Q176 70 133 103 L86 114Z',cream,7);
        flat('M169 23 Q163 71 106 95 L126 99 Q166 71 173 23Z','#efba67');
        line('M125 66 Q144 52 155 27',white,5);
        p('M106 71 Q89 50 63 48 Q36 46 18 76 Q49 61 66 83Z',gold,6);
        flat('M33 65 Q64 54 88 77 L73 82 Q54 62 33 70Z', amber);
        p('M13 109 Q21 102 28 106 Q83 94 112 66 Q125 72 127 90 L118 114 Q76 144 34 126 L20 128Z', gold,7);
        flat('M29 115 Q70 123 119 93 L115 112 Q73 139 33 123 L22 125Z',amber);
        line('M36 109 Q64 107 91 89', lemon,6);
        p('M13 109 L26 105 L34 125 L19 129Z','#82453e',4);
        p('M108 74 Q136 60 156 90 Q171 112 190 99 Q183 128 152 127 Q128 132 119 107 Q116 83 108 74Z',gold,6);
        flat('M117 77 Q143 123 180 111 Q164 130 138 121 Q126 117 122 99Z',amber);
        line('M126 76 Q142 76 151 92',lemon,5);
        dot(54,121,2.5,'#82453e');
        dot(63,118,2,'#82453e');
        break;
      case 'badge':
        frame(94.5, 75.75, 0.997);
        tilt(-10);
        p('M28 19 H76 L121 83 H68Z',ruby,7);
        p('M123 19 H172 L132 86 H78Z',red,7);
        flat('M47 22 H59 L88 62 L78 65Z M141 22 H154 L128 67 L115 64Z', cream);
        oval(100,96,50,49,amber,7);
        oval(100,90,50,48,gold,6);
        oval(100,90,38,36,amber,4);
        p('M100 58 L110 79 L133 82 L116 98 L121 121 L100 109 L79 121 L84 98 L67 82 L90 79Z',lemon,5);
        flat('M100 65 V92 L74 85 L92 81Z M100 92 L125 85 L113 97 L117 116Z',white);
        line('M61 71 Q70 52 93 49',white,5);
        shine(34,91,13);
        shine(165,70,11);
        break;
      case 'money':
        frame(97.75, 75.75, 1.018);
        tilt(4);
        p('M12 62 L116 12 L184 49 L185 93 L79 145 L12 107Z', '#309672',7);
        flat('M15 70 L78 103 L78 140 L16 105Z', '#adf09d');
        line('M24 82 L78 111 L158 72 M38 100 L78 122 L182 71 M59 121 L78 132 L175 85', ink, 3.5);
        line('M79 100 V143',ink,5);
        p('M12 62 L114 11 L184 48 L79 101Z',green,7);
        p('M39 61 L108 25 Q114 31 122 27 L157 46 Q152 49 157 52 L85 88 Q79 84 72 87 L39 68 Q44 64 39 61Z', '#bbffae',3.5);
        dot(61,64,6,'#309672');
        dot(134,48,6,'#309672');
        oval(99,55,24,15,green,4,ink,-.35);
        p('M58 37 L85 24 L153 61 V110 L124 124 V78Z',gold,5);
        flat('M127 80 L151 66 V108 L127 119Z',amber);
        line('M75 36 L125 64',lemon,6);
        shine(29,26,12);
        break;
    }
    ctx.restore();
  };
})();
