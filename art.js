'use strict';
const screenArt=document.getElementById('art');
let c=screenArt.getContext('2d',{alpha:false}), W,H,ratio,M,X,unit,ox,oy,px,degree=Math.PI/180;
const K='#181629', paper='#fffae8',red='#f53342',gold='#ffda25',teal='#00aaac',white='#fff', navy='#20346a';
const {sin,cos,min,max,abs,pow,PI}=Math, tau=2*PI, clip=(x,a=0,b=1)=>min(b,max(a,x)), ease=x=>1-pow(1-clip(x),3);
function tr(x,y,scale=1,rot=0,ys=scale){c.save(); c.translate(x,y);c.rotate(rot*degree);c.scale(scale,ys)}
function end(){c.restore()}
function ink(fill,stroke,sw){if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=sw;c.strokeStyle=stroke;c.stroke()}}
function poly(pts,fill,stroke=null,sw=4,close=true){c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);if(close)c.closePath();ink(fill,stroke,sw)}
function line(pts,stroke=K,sw=5){poly(pts,null,stroke,sw,false)}
function path(d,fill,stroke=null,sw=5){const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(stroke){c.lineWidth=sw;c.strokeStyle=stroke;c.stroke(p)}}
function round(x,y,w,h,r,fill,s=null,b=5){c.beginPath();c.roundRect(x,y,w,h,r);ink(fill,s,b)}
function box(x,y,w,h,f,s=null,b=4){c.fillStyle=f;c.fillRect(x,y,w,h);if(s){c.lineWidth=b;c.strokeStyle=s;c.strokeRect(x,y,w,h)}}
function oval(x,y,a,b,fill,s=null,sw=4){c.beginPath();c.ellipse(x,y,a,b,0,0,tau);ink(fill,s,sw)}
function circle(x,y,a,f,s=null,sw=4){oval(x,y,a,a,f,s,sw)}
function grad(x,y,ex,ey,...colors){const g=c.createLinearGradient(x,y,ex,ey);colors.forEach((a,i)=>g.addColorStop(i/(colors.length-1),a));return g}
function font(size){c.font='900 '+size+'px Court,"PingFang SC","Microsoft YaHei",sans-serif'}
const widths=new Map();
function txt(str,x,y,size,color=K,limit=3000,align='center',s='',sw=4){
 str=String(str);font(size);c.textAlign=align;c.textBaseline='alphabetic';
 const d=size+':'+str;let m=widths.get(d);
 if(!m){const a=c.measureText(str);m=[a.width,(a.actualBoundingBoxAscent-a.actualBoundingBoxDescent)*.5];widths.set(d,m)}
 tr(x,y,min(1,limit/(m[0]||1)),0,1);
 if(s){c.strokeStyle=s;c.lineWidth=sw;c.strokeText(str,0,m[1])}if(color){c.fillStyle=color;c.fillText(str,0,m[1])}end()
}
function star(x,y,r,f=gold,s=K,b=5,rot=0,n=5,inner=.52){
 const pts=[];for(let i=0;i<2*n;i++){const a=i*PI/n+rot*degree-PI/2;const l=i%2?r*inner:r;pts.push(x+l*cos(a),y+l*sin(a))}
 poly(pts,f,s,b)
}
function spark(x,y,r,rot=0,f=gold,s=K){tr(x,y,r/30,rot);path("M0 -38 Q5 -6 29 0 Q5 5 0 38 Q-4 7 -29 0 Q-6 -5 0 -38Z",f,s,4);end()}
function dots(x,y,w,h,ink,sz=14,r=3){c.fillStyle=ink;c.beginPath();for(let j=0;j<h/sz;j++)for(let i=0;i<w/sz;i++){
 const a=x+i*sz+(j%2?sz/2:0),b=y+j*sz;c.moveTo(a+r,b);c.arc(a,b,r,0,tau)
 }c.fill()}
function rng(seed=8){let a=seed;return ()=>((a=(Math.imul(1664525,a)+1013904223)>>>0)/4294967296)}
function rays(x,y,color,n=32,spread=.45,r=2400,offset=0){for(let j=0;j<n;j++){let a=offset+j*tau/n,b=a+spread*tau/n;poly([x,y,x+cos(a)*r,y+sin(a)*r,x+cos(b)*r,y+sin(b)*r],color)}}
function burst(x,y,w,h,n,f,s=null,b=8,inner=.68,seed=313){
 let a=[],rand=rng(seed);for(let i=0;i<n*2;i++){const angle=(i+.25*rand())*PI/n,rad=i%2?inner:.83+rand()*.24;a.push(x+cos(angle)*rad*w,y+sin(angle)*rad*h)}
 poly(a,f,s,b)
}
function streaks(x,y,num=85,color='#ffffffac',minrad=.35){
 const rand=rng(27123);
 for(let i=0;i<num;i++){let a=rand()*tau,k=max(8,min(abs(((cos(a)>0?W:0)-x)/cos(a)),abs(((sin(a)>0?H:0)-y)/sin(a))));
 tr(x,y,1,a/degree);
 poly([k*(minrad+rand()*(1-minrad)),0,k+20,0,k+20,1+rand()*8],color);end()}
}
function balance(x,y,z=1,f=gold,o=K){
 tr(x,y,z);
 line([0,-25,0,25],o,10);line([-14,27,14,27],o,10);line([-29,-11,0,-17,29,-11],o,9);
 for(let k of [-1,1]){
 tr(k*27,-10);line([-13,21,0,0,13,21],o,5);path('M-15 19H15Q12 35 0 35Q-12 35 -15 19Z',f,o,4);end()}
 line([0,-25,0,25],f,5);line([-14,27,14,27],f,5);line([-29,-11,0,-17,29,-11],f,4);circle(0,-18,6,f,o,3);end()
}
function sheet(x,y,scale,rot,stamp=true){
 tr(x,y,scale,rot);
 path('M-70 -86Q-22 -72 63 -100Q46 3 83 87Q19 80 -56 105Q-77 47 -70 -86Z','#fffbe0',K,6);
 path('M-66 -79L-45 -67Q-59 -1 -45 96L-55 102Q-73 13 -66 -79M60 -77Q53 14 81 83L55 71L40 -24Z','#d1c6bd');
 line([-42,-48,28,-60],K,9);
 for(let i=0;i<5;i++)line([-41,-19+i*16,32+i%2*6,-31+i*16],'#7b7686',5);
 if(stamp){tr(24,44,1,-16);circle(0,0,26,null,red,5);circle(0,0,20,null,red,2);star(0,0,15,red,null);end()}end()
}
function gavel(x,y,scale,rot){
 tr(x,y,scale,rot);round(-8,-10,16,72,8,'#ca672f',K,6);line([-3,23,-3,53],'#ffb529',4);round(-35,-18,70,36,5,'#c15028',K,6);
 for(let i of [-1,1])round(i*31-7,-24,14,48,5,'#f99433',K,6);
 box(-12,-17,24,34,gold,K,4);box(-9,-12,18,8,'#fff79f');end()
}
function folder(x,y,z){
 tr(x,y,z);
 path('M-32 18V-21Q-32 -26 -25 -26H-8L2 -16H26Q31 -16 31 -11V20Z','#e78a20',K,5);
 box(-24,-11,47,30,white,K,4);
 path('M-31 23L-24 -5Q-24 -8 -18 -8H33Q36 -8 35 -3L29 23Z',gold,K,5);line([-18,0,-9,0],white,4);end()
}
// Poster lettering. Each type layer is drawn as a unit for continuous outlines.
function logo(x,y,z,rot=-6){
 tr(x,y,z,rot);
 c.transform(1,0,-.10,1,0,0);
 const letters=[['鹅',-248,-3,155,-4],['有',-95,4,139,3],['异',48,4,146,-4],['议',196,3,150,1],['!',303,-2,180,9]];
 for(let [dy,color,st,th] of [[14,K,K,33],[5,K,K,32],[0,K,K,24],[5,'shade',null,0],[0,'top',null,0]]){
   letters.forEach(([a,i,j,k,r],n)=>{
     tr(i,j+dy,n===4?1.28:1,r,1);
     let f=color;if(f==='top') f=n===4?'#ff3942':n>1?'#ffdb25':'#fffdee';
     if(f==='shade')f=n===4?'#a21435':n>1?'#ff8412':'#a4cce1';
     txt(a,0,0,k,f,200,'center',st||f,th||1);end()
   })
 }
 end()
}
function banner(x,y,z,rot=-6){
 tr(x,y,z,rot);poly([-181,-24,179,-24,160,0,176,26,-181,26,-163,0],K);txt('动 物 法 庭',0,0,29,paper);for(let i of [-1,1])star(i*118,0,13,gold,null);end()
}
function soundIcon(x,y,on){
 tr(x,y);poly([-18,-7,-11,-7,0,-16,0,16,-11,7,-18,7],K,K,3);
 if(on){path('M7 -7Q14 0 7 7M13 -14Q27 0 13 14',null,K,4)}
 else{line([7,-7,21,7],red,5);line([21,-7,7,7],red,5)}end()
}
function makeLayer(w,h,scale,fn){let a=document.createElement('canvas');a.width=Math.ceil(w*scale);a.height=Math.ceil(h*scale);
 const old=c;c=a.getContext('2d');c.lineCap='round';c.lineJoin='round';c.scale(a.width/w,a.height/h);fn();c=old;return a}
let cached=new Map();
function layer(key,fn){if(!cached.has(key)&&cached.size>=4)cached.delete(cached.keys().next().value);if(!cached.has(key))cached.set(key,makeLayer(W,H,px,fn));c.drawImage(cached.get(key),0,0,W,H)}
function sunburst(x,y,theme='sea'){
 const sea=theme==='sea',hot=theme==='red';
 const bg=c.createRadialGradient(x,y,0,x,y,max(H,W)*.8);bg.addColorStop(0,sea?'#acffdb':hot?'#ffb453':'#fff9bd');bg.addColorStop(.54,sea?'#19ceb9':hot?'#fb3a3b':'#ffd027');bg.addColorStop(1,sea?'#007e99':hot?'#b4003d':'#f57c22');
 box(0,0,W,H,bg);
 rays(x,y,sea?'#00769734':'#c32f1d28',25,.42,3000,.05);
 const d=c.createRadialGradient(x,y,0,x,y,max(H,W)*.62);
 d.addColorStop(.22,'#05245000');d.addColorStop(1,sea?'#01345f66':'#9a1e5250');dots(0,0,W+14,H+14,d,13,3.1);
 streaks(x,y,83,'#fffde594',.58)
}
function wood(x,y,w,h,edge=true){
 box(x,y,w,h,grad(x,y,x,y+h,'#733232','#b0522a','#7b302b'));
 const r=rng(136);
 for(let i=0;i<24;i++){let px=x+r()*w,py=y+18+r()*(h-20);poly([px,py,min(x+w,px+68),py+3,min(x+w,px+122),py],i%2?'#4f172449':'#ffc75841')}
 if(edge){
 box(x,y,w,22,'#ba552b',K,5);box(x,y+3,w,5,'#ffcb6b');box(x,y+14,w,6,'#76292e');
 box(x,y+26,w,8,'#401d2b66')
 }
}
function hall(h){
 const tone='#642539',w2=min(W/2,h*1.75);
 box(0,0,W,h,'#78283b');
 // arched clerestory and the velvet canopy
 tr(X,0,h/600);
 box(-1090,0,2180,620,grad(0,0,0,610,'#ed853f','#ffc474','#de673d'));
 for(let k of [-1,1]){
 tr(0,0,k,0,1);
 for(let i=0;i<3;i++){
 let x=296+331*i;
 round(x,-105,260,550,102,tone,'#8a372a',10);
 round(x+14,-80,232,510,101,grad(x,0,x,395,'#ffaf4d','#fffad1','#fee89d'),'#ffcf74',8);
 for(let j of [0,1,2])box(x+64+j*60,0,12,437,'#cd7141');
 for(let j of [0,1,2])box(x+13,71+j*123,234,12,'#df8743');
 box(x,417,260,120,'#e19054',tone,6);
 for(let j of [0,1,2]){box(x+34+j*85,433,27,86,'#ffd47e',tone,4)}
 let u=x-81;box(u,-10,80,508,'#dda466',tone,7);
 box(u+8,0,13,474,'#ffe594');box(u+26,0,31,474,'#ffce79');box(u+62,0,11,474,'#ac503b');
 for(let j of [0,1,2])box(u-13+j*6,13+j*20,106-12*j,22,'#ffbd51',tone,6);
 }
 // heavy swags each side
 path('M0 -13L863 -16L885 448Q763 471 715 306Q620 286 633 91Q328 251 0 -13','#ae2039',tone,8);
 path('M0 -10Q287 203 624 65Q274 167 109 -8M225 0Q432 69 615 15Q431 121 225 0M701 -5L717 174Q761 315 842 319L810 -20','#ee3b43');
 path('M14 0Q299 227 636 88Q633 246 719 306',null,'#ffca53',13);
 path('M72 -10Q422 131 632 43Q394 156 72 -10M665 22Q639 190 738 226L786 395Q672 241 665 22','#7b1834');
 // center curtains
 path('M187 -7Q171 77 242 276L196 482H332L282 269Q348 76 344 -14Z','#ae2039',tone,8);
 path('M200 -12Q204 80 252 258L224 -18M259 244L288 -37L307 -27Z','#fe4950');
 path('M219 250Q274 275 301 254L299 280Q254 300 221 276Z',gold,tone,5);
 end()
 }
 round(-208,-212,416,672,180,'#893653',tone,10);
 round(-191,-177,382,596,171,'#cc3441','#ffc564',9);
 rays(0,180,'#ff733c85',30,.39,180);
 circle(0,167,148,'#ffac3d',tone,9);circle(0,167,132,'#ffe073',tone,4);
 balance(0,111,1.23,'#fff7b1','#a54730');
 for(let k of [-1,1]){
 tr(0,0,k,0,1);
 poly([300,-1,428,-1,-13,557,-188,557],'#fffede37');poly([468,-1,511,-1,36,558,-28,558],'#fffede27');
 end()}
 end();
 wood(0,h*.69,W,h*.31);
 const a=rng(73);for(let i=0;i<50;i++)circle(a()*W,a()*h,a()*3+1,'#fffdd277');
}
function stand(x,y,w,h,center=false,side=0){
 tr(x,y);c.transform(1,side*.079,0,1,0,0);
 wood(-w/2,0,w,h);round(-w/2-7,-8,w+14,23,5,'#bf5529',K,5);box(-w/2,-5,w,6,'#ffdb79');
 if(center){
    box(-w/2+19,25,w-38,h-21,'#732933','#ffb332',5);
    box(-w/2+28,34,w-56,h-40,'#a93728','#572439',6);
    const r=min(53,w*.145);circle(0,54,r,'#e78a21',K,5);circle(0,54,r*.81,'#8c3c32','#ffd763',5);balance(0,55,r*.016,'#ffe074','#682834')
 } else {
   for(let k=0;k<3;k++)round(-w*.4+k*w*.29,30,w*.24,152,9,'#7d292a','#eb8b47',4)
 }
 end()
}
function courtroom(h){
 layer('hall'+h,()=>hall(h));
 const resp=mode==='answer',done=mode==='judge',tap=mode==='power',bad=!state.ok, dt=frame;
 const chatter=relaxed?0:Math.max(0,cos(dt*28))*clip(2.2-dt);
 let jsize=min(M?W*.44:W*.29,h*(M?.46:.63));
 let jy=max(102,h*(M?.143:.095)),jdesk=jy+jsize*.869;
 let jump=resp&&dt<.6?sin(dt*5.2)*32:0;
 let jt=done?dt:relaxed?0:t;
 let z=done?(1+.36*ease(dt*2.8)):1;
 tr(X,jdesk,z);
 tr(-jsize*.5,-jsize*.869,jsize/600);
 drawJudge(c,jt,done?'slam':resp?bad?'angry':'shock':tap?'shock':'idle',!resp&&stage===0?chatter:0);
 end();stand(0,0,max(jsize*1.29,W*.35),h,true);end();
 let sz=M?min(h*.59,W*.54):min(h*.914,W*.343);
 let gap=h-sz*.815-jdesk-92;
 if(M && gap>72 && !done){
   const cs=min(199,gap+48),yy=jdesk+99+cs*.5;
   const em=resp?(bad?'lose':'win'):'idle';
   tr(X,yy-abs(sin(frame*6))*(resp&&frame<1.1?19:3),1,sin(t*3)*3);
   face(cases[idx].face,0,0,cs,em);
   if(resp&&dt<1.35){
     for(let k of [-1,1])spark(k*cs*.54,-cs*.27,18+4*sin(t*8),18,bad?'#69ccfd':gold)
   }
   end();
   const bw=cs+40,by=yy+cs*.39;
   round(X-bw*.5,by,bw,58,8,'#482233',K,5);round(X-bw*.5+6,by+6,bw-12,46,6,'#793826','#ffcd6a',3);
   txt('被 告 席',X,by+29,25,'#ffdc84');
 }
 let shift=done?-ease(dt*4)*100:0;
 const sep=M?min(W*.282,sz*.63):min(W*.318,sz*1.26);
 const gy=h-sz*.89,cy=h-sz*.94;
 let gm=resp?bad?'sad':'point':tap?'slam':'idle',cm=resp?bad?'smug':'shock':stage===0?'smug':tap?'cry':'angry';
 if(done){gm=state.total>=2?'win':'sad';cm=state.total>=2?'cry':'smug'}
 tr(X-sep+sz*.56+shift+(bad?-jump:jump),gy-(bad?jump:0),-sz*1.15/800,0,sz*1.15/800);
 drawGoose(c,relaxed?0:t,gm,resp&&!bad?chatter:0,tap?.74:jump/22);end();
 tr(X+sep-sz*.5-shift+(!bad?jump:0),cy-(bad?0:jump),sz/600);
 drawCrow(c,relaxed?1:t,cm,resp&&bad||!resp&&stage===1?chatter:0);end();
 for(let k of [-1,1]){const sw=max(X-sep+sz*.48,W*.39);stand(k<0?sw/2:W-sw/2,h-22,sw+30,224,false,k)}
 if(tap){streaks(X,h*.51,50,'#fff8c8a5',.79)}
}
// An objection cuts between two live close-ups before returning to the bench.
function crosscut(h,good,caption){
 const u=frame,tilt=M?34:57;
 const enter=ease(u/.125),leave=ease((u-.59)/.23);
 const cy=h*.52,hh=h*.86,sz=min(h*(M?.65:1.18),W*.66);
 if(u>.82)return;
 tr(X+W*(leave-(1-enter)),cy);
 for(let k of [-1,1]){
   c.save();
   const edge=(k<0?hh*.15:-hh*.15);
   const a=[-W*.61,-hh*.5+tilt,W*.61,-hh*.5-tilt,W*.61,hh*.5-tilt,-W*.61,hh*.5+tilt];
   poly(a,null,null);c.clip();
   if(M){
    poly([-W,hh*k,W,hh*k,W,-100,-W,100],null,null)
   }else{
    poly([W*k,-hh,W*k,hh,-hh*.21,hh,hh*.21,-hh],null,null)
   }
   c.clip();
   const color=k<0?'#02bec3':'#ff3453';
   box(-W,-h,W*2,h*2,color);
   let cx=M?0:k*W*.292,yy=M?k*hh*.237:0;
   rays(cx,yy,'#ffffff50',22,.28,1900,u*.23);
   const offset=(1-ease(u/.22))*W*.4;
   if(k<0){
     tr(cx+sz*.57-offset,yy-sz*.351,-sz/800,0,sz/800);
     drawGoose(c,t,good?'point':'sad',sin(u*12)*.18);end()
   }else{
     tr(cx-sz*.5+offset,yy-sz*.339,sz/600);
     drawCrow(c,t,good?'shock':'smug',u>.25?.7:.25);end()
   }
   for(let j=0;j<23;j++){
    let yy=((j*89)%hh)-hh*.5;
    poly([k*W*.53,yy,k*W*(.15+.29*abs(sin(j*42+u*9))),yy+tilt*k*.3,k*W*.53,yy+4+12*(j%3===0)],'#fff8c4a6')
   }
   end()
 }
 line([-W*.61,-hh*.5+tilt,W*.61,-hh*.5-tilt],K,15);
 line([-W*.61,hh*.5+tilt,W*.61,hh*.5-tilt],K,15);
 if(M)line([-W,100,W,-100],K,12);else line([hh*.12,-hh*.52,-hh*.12,hh*.52],K,12);
 if(stage===1){
   tr(M?W*.344:0,M?-hh*.248:-hh*.287,ease(u*6)*(M?.8:.84),u*33-20);
   round(-96,-80,192,160,19,paper,K,8);tr(-90,-72,.9);drawProp(c,state.prop);end();end()
 }
 let n=1+.25*pow(1-clip(u*3),2);
 tr(0,0,n,-5);
 burst(0,0,M?369:384,M?116:120,17,good?red:navy,K,8,.55);
 impactType(caption,0,-6,M?84:86,white,M?564:631,0);end();
 end()
}
