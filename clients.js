// Client portraits, drawn directly in a transparent 200 × 200 space.
(() => {
  'use strict';
  const K='#181629', W='#fffdf3', cream='#ffebbf', cool='#bfcae4', red='#ff414a',
    crimson='#b2224c', coral='#ff807b', gold='#ffcc29', orange='#f7861f';
  const cache = new Map();

  window.drawClient = function drawClient(ctx, id, mood='idle') {
    const win=mood==='win', lose=mood==='lose';
    ctx.save();
    ctx.lineCap=ctx.lineJoin='round';
    function paint(shape, fill, size, stroke) {
      if (fill) {
        ctx.fillStyle=fill;
        ctx.fill(shape);
      }
      if (size) {
        ctx.strokeStyle=stroke;
        ctx.lineWidth=size;
        ctx.stroke(shape);
      }
    }
    function path(data, fill, size=0, stroke=K) {
      let shape=cache.get(data);
      if (!shape) cache.set(data, shape=new Path2D(data));
      paint(shape, fill, size, stroke);
    }
    function line(data, size=6, stroke=K) {
      path(data,null,size,stroke);
    }
    function oval(x, y, a, b, fill, width=0, stroke=K, angle=0) {
      const shape=new Path2D();
      shape.ellipse(x,y,a,b,angle,0,Math.PI*2);
      paint(shape,fill,width,stroke);
    }
    function at(x,y,scale=1,sY=scale) {
      ctx.save();
      ctx.translate(x,y);
      ctx.scale(scale,sY);
    }
    function both(fn,center=100) {
      for (const sign of [-1,1]) {
        at(center,0,sign,1);
        fn(sign);
        ctx.restore();
      }
    }
    function cheeks(y,offset,shade=coral) {
      both(() => {
        oval(offset,y,14,8,shade);
        line(`M${offset-5} ${y+3} l3 -6 M${offset+2} ${y+3} l3 -6`,2.6,'#fff0c6');
      });
    }
    function eyes(y,offset,style='',center=100) {
      both((side) => {
        at(offset,y);
        if (win) {
          if(style==='panda') line('M-12 3 Q0 -18 12 3',8,W);
          else line('M-12 3 Q0 -18 12 3',8);
        } else if (lose) {
          line('M-9 -23 Q-4 -15 10 -15',5,style==='panda'? W: K);
          oval(0,0,12,14,K,style==='panda'?3:0,W);
          oval(4*side,-5,5.5,5.5,W);
          oval(-5*side,2,2.8,2.8,W);
          path('M-10 9 C-2 3 14 5 14 12 L14 29 C14 40 0 40 0 30 L0 22 Q-2 18 -7 19 Q-17 19 -10 9Z','#4bcaff',3.5);
          line('M-6 13 Q1 10 7 13',3,W);
        } else if(style==='sleep') {
          line('M-10 0 H10',7);
        } else {
          const radius=style==='tiny'?6.5:style==='big'?12:10;
          oval(0,0,radius,radius+2,K,style==='panda'?3:0,W);
          const glint=style==='tiny'?2.4:3.6;
          oval(2.8*side,style==='tiny'?-2.5:-4,glint,glint,W);
        }
        ctx.restore();
      },center);
    }
    function smile(x,y,size=1) {
      at(x,y,size);
      if (win) {
        path('M-18 0 Q0 4 18 0 C16 28 -16 28 -18 0Z',K,5);
        path('M-11 12 Q0 6 11 12 Q0 25 -11 12Z',coral);
      } else if (lose) line('M-11 4 Q0 -5 11 4');
      else line('M-11 1 Q0 7 11 1');
      ctx.restore();
    }
    function beak(y,zoom=1,fill=gold,tip=orange) {
      at(100,y,zoom);
      if (win) {
        path('M-24 2 Q0 48 24 2Z',tip,6);
        path('M-18 5 Q0 35 18 5Z',K,4);
        path('M-11 10 Q0 5 11 10 Q0 22 -11 10',coral);
      } else path('M-23 2 Q0 35 23 2Z',tip,6);
      path(lose?'M-24 9 C-19 -24 19 -24 24 9 Q0 3 -24 9Z':'M-25 4 C-14 -22 14 -22 25 4 Q0 9 -25 4Z',fill,6);
      line('M-10 -3 L-5 -6',3.5,cream);
      ctx.restore();
    }
    switch(id) {
      case 'capy':
        both(() => {
          oval(57,65,19,22,'#b76a39',8);
          oval(57,64,10,13,'#784035');
        });
        path('M23 105 C34 58 50 54 100 54 C150 54 166 58 177 105 C201 163 169 186 101 186 Q-2 186 23 105Z','#db9056',9);
        path('M21 132 Q42 164 112 163 Q167 162 178 124 Q191 183 98 182 Q19 182 21 132Z','#ad5a3c');
        line('M56 76 L72 72 M83 71 H86',6,'#ffbd79');
        cheeks(128,62,'#ff9165');
        oval(100,140,38,29,'#935039');
        both(() => oval(9,128,4.5,6.5,K,0,K,.45));
        line('M100 140 V146',5);
        smile(100,146,win ? .85 : 1.1);
        eyes(100,44,'sleep');
        oval(99,40,29,23,'#fd791a',6);
        path('M74 39 Q103 56 124 33 Q127 59 99 60 Q77 60 74 39Z','#e3481d');
        path('M100 18 Q113 -1 133 13 Q122 29 100 18Z','#74d536',5);
        line('M81 34 L89 29',6,'#ffe67a');
        break;
      case 'rooster':
        path('M65 145 C44 176 71 202 99 176 C121 202 155 175 133 145Z',crimson,8);
        oval(118,164,13,14,red);
        path('M30 107 C21 45 67 42 104 43 C149 43 177 70 171 107 Q194 112 185 138 Q178 151 161 147 Q159 167 132 158 Q105 174 72 158 Q37 166 38 146 Q11 151 12 127 Q12 113 30 107Z',W,9);
        path('M17 125 Q20 140 45 129 Q47 153 72 143 Q85 157 111 151 Q137 148 160 127 L159 138 Q181 130 168 111 Q188 124 178 139 Q172 147 156 141 Q156 162 131 152 Q101 169 72 152 Q42 163 42 140 Q17 151 17 125Z',cool);
        path('M68 62 C30 59 38 11 71 32 C77 -4 119 6 114 33 C149 3 164 53 132 60 Q96 68 68 62Z',red,8);
        path('M51 43 Q78 60 145 41 Q147 58 110 59 Q55 64 51 43Z',crimson);
        line('M86 29 Q90 19 98 23',5,'#ffb896');
        cheeks(123,52);
        beak(120,1.2);
        eyes(95,43,'tiny');
        break;
      case 'cat':
        path('M18 93 Q12 42 28 17 Q39 9 73 40 Q100 32 127 40 Q162 9 172 17 Q188 42 182 93 C211 156 150 185 100 185 C50 185 -11 156 18 93Z','#ffad31',9);
        both(() => {
          path('M46 51 Q56 41 67 32 Q77 48 71 72 Q62 59 46 51Z','#ff8981',4);
          path('M45 53 Q62 57 71 78 L52 65Z','#ffad31');
          path('M30 46 Q26 75 19 72 Q11 69 14 41Z M73 94 L56 85 L77 80Z','#d8551b');
        });
        path('M91 40 Q100 89 109 40Z','#d8551b');
        path('M18 135 Q37 156 54 148 Q100 130 146 148 Q163 156 182 135 C165 195 35 195 18 135Z','#d46629');
        path('M100 111 C67 110 75 132 35 135 Q44 166 100 169 Q156 166 165 135 C125 132 133 110 100 111Z',cream);
        cheeks(125,54);
        both(() => line('M69 118 L89 115 M68 131 L87 139',5));
        eyes(102,38);
        path('M92 116 Q100 111 108 116 Q100 129 92 116Z','#ff7776',4.5);
        if(win) smile(100,132);
        if(lose) smile(100,137);
        if(!lose) line('M100 122 V128 M84 131 Q91 140 100 128 Q109 140 116 131',5.5);
        break;
      case 'snail':
        oval(132,108,58,64,'#ac76ef',9);
        path('M96 154 Q155 155 184 103 Q184 168 119 167Z','#7041ad');
        line('M103 130 C107 153 165 143 165 97 C165 60 121 53 110 74 C94 105 130 122 137 101 Q140 94 132 91',8,'#542478');
        line('M125 55 Q137 52 150 59 M161 66 L163 69',6,'#f9c9ff');
        path('M30 95 L24 50 L42 49 L51 90 H74 L80 45 L98 48 L94 98 Q116 106 116 140 Q125 157 176 152 Q196 162 174 175 Q152 185 66 182 Q2 182 10 130 Q12 106 30 95Z','#d4f44e',8);
        path('M13 133 Q19 166 66 165 Q110 157 156 165 Q171 165 180 157 Q192 176 118 178 H72 Q10 181 13 133Z','#65bb54');
        line('M115 140 Q114 153 105 157',5);
        both(() => {
          oval(32,35,21,25,W,7);
          oval(33,120,12,7,'#ff9766');
        },62);
        smile(62,126,1.08);
        eyes(35,32,'',62);
        line('M29 106 L37 101 M47 100 L48 100',5,W);
        break;
      case 'pigeon':
        path('M44 126 Q8 69 70 40 L52 24 Q63 13 92 26 Q101 10 129 16 L117 31 Q163 30 166 89 L161 120 Q180 140 180 160 Q169 185 100 186 Q31 184 20 160 Q20 140 44 126Z','#82a0d3',9);
        path('M25 152 Q27 143 42 130 Q64 163 155 130 Q172 140 175 158 Q146 182 93 182 Q32 177 25 164Z','#6864bc');
        path('M29 145 Q37 133 47 116 Q70 137 96 130 Q140 134 157 107 Q157 133 170 142 Q157 163 125 162 L105 177 L94 162 Q45 166 29 145Z','#1e7a9e');
        path('M36 132 Q44 128 46 117 Q85 141 157 108 L160 124 Q146 142 121 141 L100 157 L90 145 Q57 149 36 132Z','#3ae1bd');
        path('M38 89 Q41 56 79 43 Q111 29 138 51 Q152 64 151 82 Q144 118 111 114 Q42 119 38 89Z','#bdcfef');
        line('M64 58 L78 51 M89 48 H92',6,W);
        both(() => oval(40,86,17,18,gold,4));
        cheeks(110,48);
        beak(110,1.05,'#474668',K);
        path('M84 102 Q85 87 100 93 Q115 87 116 102 Q100 98 84 102Z',W,4);
        eyes(86,40,'tiny');
        break;
      case 'hamster':
        both(() => {
          oval(57,49,29,31,'#ffac4e',8);
          oval(57,49,18,20,coral,5);
        });
        path('M30 89 Q33 37 100 37 Q167 37 170 89 C208 124 181 166 153 165 Q100 188 47 165 C19 166 -8 124 30 89Z',cream,9);
        path('M34 87 Q42 44 90 42 Q85 105 24 105Z M166 87 Q158 44 110 42 Q115 105 176 105Z','#f89737');
        path('M17 108 Q16 142 100 146 Q169 144 182 110 Q193 158 143 162 Q91 184 50 161 Q5 151 17 108Z','#e49453');
        both(() => oval(54,123,33,30,W));
        cheeks(111,56);
        eyes(83,36,'big');
        oval(100,99,8,6,K);
        if(win) smile(100,108,.95);
        else if(lose) smile(100,112);
        else {
          path('M92 111 H108 V123 Q100 127 92 123Z',W,4);
          line('M100 104 V111 M87 111 Q93 117 100 111 Q107 117 113 111',5);
        }
        path('M100 134 C141 166 118 189 100 189 C82 189 59 166 100 134Z','#34344b',7);
        path('M100 143 Q119 182 100 185 Q81 182 100 143Z',cream);
        both(() => {
          oval(31,156,15,21,cream,6,K,.48);
          line('M23 149 L29 153 M19 157 L26 160',3.6,'#c77c52');
        });
        break;
      case 'panda':
        both(() => {
          oval(57,51,31,32,'#34314e',9);
          oval(57,57,20,20,K);
        });
        path('M16 95 C29 20 171 20 184 95 Q211 183 100 183 Q-11 183 16 95Z',W,9);
        path('M17 117 Q40 163 112 161 Q167 160 184 117 Q181 179 102 179 Q23 179 17 117Z',cool);
        both(() => oval(44,104,27,33,K,0,K,-.47));
        cheeks(136,49);
        eyes(99,42,'panda');
        oval(100,117,11,8,K);
        line('M100 124 V132',5);
        smile(100,131,1.08);
        path('M105 51 Q80 31 87 10 Q114 20 109 45 Q121 18 153 29 Q141 53 105 51Z','#83db46',5.5);
        path('M108 48 Q124 38 145 32 Q133 48 108 48Z','#0bbb73');
        break;
      case 'koi':
        path('M115 63 Q98 15 138 9 L136 28 Q150 13 162 18 Q158 47 132 65Z',red,7);
        both(() => {
          path('M51 94 Q94 77 91 88 Q90 141 61 147Z',orange,7);
          path('M73 112 Q85 99 87 95 Q84 125 76 131Z',gold);
        });
        path('M30 89 C37 29 163 29 170 89 Q191 177 100 182 Q9 177 30 89Z',W,8);
        path('M33 113 Q60 157 118 157 Q149 154 168 113 Q165 177 100 178 Q42 177 33 113Z',cream);
        path('M41 72 Q71 33 130 53 Q147 64 131 81 Q123 89 111 80 C87 57 97 97 74 108 Q47 119 35 93Z',red);
        path('M148 77 Q167 73 168 123 L150 140 Q121 132 127 105Z','#ff681f');
        both(() => {
          oval(49,94,21,24,W,6);
          line('M9 138 Q36 135 46 155 Q54 175 76 153',6);
        });
        cheeks(128,52);
        eyes(94,48,'big');
        oval(100,141,23,21,'#f78332',5);
        oval(100,135,21,12,'#ffb428');
        if(win) smile(100,133,.93);
        else if(lose) smile(100,138,1.15);
        else oval(100,138,11,9,K);
        line('M75 61 Q84 57 93 58',6,'#ffd6b5');
        break;
    }
    ctx.restore();
  };
})();
