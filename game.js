'use strict';
const inputs=document.querySelector('#inputs'), readout=document.querySelector('#read'), poster=document.querySelector('#poster');
let mode='home',overlay='',idx=0,stage=0,t=0,entered=0,dt=0,last=0,hover='',down='',locked=0,frame=0;
let state={},elements=new Map(),hits=[],focusIndex=0,liveText='',oldText='',oldKeys='',effect=[],hitStop=0,impact=0;
const relaxed=matchMedia('(prefers-reduced-motion: reduce)').matches;
let old;
try{old=JSON.parse(localStorage.getItem('goose.trials1'))}catch(e){}
let saved=old||{best:Array(8).fill(-1),muted:false,record:0,score:0};
const save=()=>{try{localStorage.setItem('goose.trials1',JSON.stringify(saved))}catch(e){}};
function resize(){
 const v=screenArt.getBoundingClientRect(),w=v.width,h=v.height;ratio=w/h; M=ratio<1.03;
 unit=M?min(w/720,h/1140):min(w/1240,h/840);
 W=w/unit;H=h/unit;X=W/2;
 ox=0;oy=0;
 px=min(devicePixelRatio||1.0,2,Math.sqrt(3300000/w/h))*unit;
 screenArt.width=Math.round(W*px);screenArt.height=Math.round(H*px);
 c.setTransform(screenArt.width/W,0,0,screenArt.height/H,0,0);c.lineJoin=c.lineCap='round';
 cached.clear();oldKeys='';widths.clear();
}
addEventListener('resize',resize);resize();
const won=()=>saved.best.filter(a=>a>=2).length;
const stars=()=>saved.best.reduce((a,b)=>a+max(b,0),0);
const move=(newMode,lock=.19)=>{mode=newMode;entered=t;locked=t+lock;down=hover='';effect=[];impact=0};
function hit(id,label,x,y,w,h,action){
 if(overlay&&!id.startsWith('pop'))return false;
 hits.push({id,label,x:x-w/2,y:y-h/2,w,h,action});
 return hover===id||down===id
}
function activate(id){
 if(t<locked||document.hidden||overlay==='poster')return;
 const target=hits.find(b=>b.id===id);if(!target)return;
 audioOn();target.action();hover=down='';
}
function updateHits(){
 const k=hits.map(b=>b.id+b.label+Math.round(b.x)+','+Math.round(b.y)).join('|');
 if(k!==oldKeys){
  for(let [id,b] of elements){if(!hits.some(h=>h.id===id)){b.remove();elements.delete(id)}}
  for(let a of hits){
   let b=elements.get(a.id);
   if(!b){
    b=document.createElement('button');b.id=a.id;
    b.onpointerenter=e=>{if(e.pointerType==='mouse')hover=a.id};
    b.onpointerleave=()=>{down=hover=''};
    b.onpointerdown=e=>{if(e.button===0){down=a.id;audioOn();if(a.id==='slam')activate(a.id)}};
    b.onpointerup=b.onpointercancel=()=>{down=''};
    b.onclick=e=>{if(a.id!=='slam'||e.detail===0)activate(a.id)};
    inputs.append(b);elements.set(a.id,b)
   }
   b.textContent=a.label;b.setAttribute('aria-label',a.label);
   b.style.cssText='left:'+a.x*unit+'px;top:'+a.y*unit+'px;width:'+a.w*unit+'px;height:'+a.h*unit+'px';
  }oldKeys=k;
 }
 if(oldText!==liveText){readout.textContent=oldText=liveText}
}
function button(id,label,x,y,w,h,fn,col=gold,icon='',tilt=0,sz=0){
 let on=hit(id,label,x,y,w,h+10,fn),z=down===id?.98:on?1.035:1;
 tr(x,y+(down===id?6:on?-3:0),z,tilt);
 const r=h*.23,pad=icon?h*.74:0;
 round(-w/2+4,-h/2+9,w,h,r,K,K,7);
 round(-w/2,-h/2,w,h,r,col===gold?'#ff8e10':col===red?'#b51736':'#c1d2de',K,8);
 round(-w/2+3,-h/2+4,w-6,h-16,r*.75,col);
 c.save();round(-w/2+4,-h/2+5,w-8,h-19,r*.72,null);c.clip();
 if(col===gold) {poly([-w*.44,h/2,-w*.28,-h/2,-w*.17,-h/2,-w*.32,h/2],'#fff87688');dots(w/4,5,w*.3,h*.45,'#ec771738',10,2.3)}
 end();
 line([-w/2+r,-h/2+8,w/2-r,-h/2+8],'#ffffffaf',4);
 if(icon){
  tr(-w/2+h*.65,-3,h/100);
  if(icon==='play')poly([-14,-21,19,0,-14,21],K,K,5);
  if(icon==='folder')folder(0,0,.83);
  if(icon==='gavel')gavel(0,-4,.81,-32);
  if(icon==='next')line([-7,-17,11,0,-7,17],K,9);
  if(icon==='again')path('M-19 -12A23 23 0 1 1 -22 11M-20 -25L-20 -8L-3 -9',null,K,7);
  end()
 }
 txt(label,pad*.44,-4,sz||h*.48,col===red?white:K,w-pad-h*.44);end()
}
function disk(id,label,x,y,draw,action,r=32){
 const on=hit(id,label,x,y,r*2.13,r*2.13,action);
 tr(x,y,r/32*(down===id?.98:on?1.05:1));circle(2,5,32,K,K,5);circle(0,0,32,on?gold:paper,K,5);draw();end()
}
function soundBtn(x,y,r=32,prefix=''){
 disk(prefix+'sound',saved.muted?'打开声音':'关闭声音',x,y,()=>soundIcon(0,0,!saved.muted),()=>{saved.muted=!saved.muted;save();setSound();sfx('button')},r)
}
function mainMenu(){
 let a=relaxed?0:sin(t*3.75),z=M?min(W*.00125,H*.0007):min(W/1440,H/840);
 let ty=M?H*.26:H*.388,tx=M?X:X-294*z,hero=M?min(W/846,(H-370)/835):1.00*z;
 let hy=M?ty+85*z:H*.5-359*z,hx=M?X-375*hero:X-15*z;
 const hx1=hx+hero*363,hy1=hy+hero*346;
 layer('cover',()=>{sunburst(hx1,hy1);
   // chunk of comic book burst emerging behind the barrister
   tr(hx1,hy1,hero,-3);burst(48,97,567,541,17,paper,K,10,.60,125);
   burst(48,97,537,510,17,'#ffdf29',null,0,.60,125);
   rays(46,97,'#ff943f4a',29,.29,271,.08);
   end()
 });
 if(!M){sheet(X-660*z,147*z+a*7,.75*z,-21+a*5);sheet(X-589*z,H-105*z-a*5,1.05*z,32+a*5);sheet(X+37*z,H-29*z,.83*z,-30-a*3)}
 else {sheet(X-336*hero,hy+227*hero+a*5,.72*hero,-20);sheet(X+344*hero,hy+527*hero-a*6,.8*hero,27)}
 sheet(hx+697*hero,hy+209*hero+a*7,hero*.83,25-a*6);
 tr(hx,hy,hero);
 drawGoose(c,relaxed?0:t,'point',max(0,sin(t*6))*.26,max(0,a)*.9);
 tr(120,316,1+a*.045,7);
 for(let j=0;j<3;j++){tr(-35,j*5,1,-23+j*23);poly([-14,0,-92,-14,-102,11],red,K,6);end()}
 end();end();
 let ly=M?ty-63*z:ty;
 tr(tx,ly,1);logo(0,0,z*(M?.99:1.02),-7);
 banner(-50*z,-154*z,z*.98,-7);end();
 if(!M){
   spark(X-594*z,ty+187*z,24*z+a*3,-10,paper);spark(X-18*z,ty-152*z,24*z-a*3,12);
   spark(X+504*z,H*.14,31*z+a*4,12);spark(X+558*z,H*.17,13*z,12,paper)
 }else{
   spark(X+251*z,ly-176*z,28*z+3*a,10);
   spark(X-270*z,ly-92*z,21*z-4*a,0,paper);
   spark(X-289*hero,hy+641*hero,36*hero+a*5,10);
   spark(X+290*hero,hy+402*hero,22*hero-a*5,-4,paper)
 }
 const bx=M?X:tx-10*z,by=M?H-248*z:ty+229*z;
 button('start',won()===8?'再战法庭':'立即开庭',bx,by,391*z,113*z,()=>{let i=saved.best.findIndex(n=>n<2);start(i===-1?0:i)},gold,'play',-3,59*z);
 button('book','案件簿  '+won()+'/8',bx,by+136*z,300*z,77*z,()=>{sfx('paper');move('book')},paper,'folder',-1,34*z);
 const r=M?38:32,g=r+30;
 disk('help','玩法说明',W-g-r*2.65,g,()=>txt('?',0,0,42),()=>{sfx('paper');overlay='help'},r);
 soundBtn(W-g,g,r);
 blitzEntry();liveText='鹅有异议！动物法庭'
}
function draw(){
 hits=[];liveText='';
 c.save();
 if(mode==='home')mainMenu();else if(mode==='book')book();else if(mode.startsWith('rush'))fastScreen();else trial();
 end();
 if(overlay&&overlay!=='poster')dialog();
 updateHits();
}
function tick(now){dt=last?min(.065,(now-last)*.001):0;last=now;
 if(!overlay&&!document.hidden){t+=dt;frame=t-entered;step();frame=t-entered;}
 draw();requestAnimationFrame(tick)
}

Promise.race([document.fonts.load('900 40px Court').catch(()=>{}),new Promise(r=>setTimeout(r,850))]).then(()=>{requestAnimationFrame(tick)});
document.fonts.ready.then(()=>{widths.clear();cached.clear()});
function face(id,x,y,w,mood='idle'){
 tr(x-w/2,y-w/2,w/200);drawClient(c,id,mood);end()
}
function starsRow(x,y,r,n,played=3,rot=0){
 tr(x,y,1,rot);
 for(let i=0;i<3;i++){
   const on=i<n;
   let xx=(i-1)*r*2.34;
   star(xx,0,r,on?gold:'#62627a',K,5,(i-1)*8);
   if(on){star(xx-r*.12,-r*.14,r*.54,'#fff19d',null);spark(xx+r*.54,-r*.60,8,14,white,null)}
 }
 end()
}
function topHUD(h){
 const a=cases[idx],y=M?69:57,r=M?37:30;
 const x=M?54:52,w=M?312:311;
 round(x-22,y-36,w,72,16,K,K,6);round(x-25,y-39,w,72,16,paper,K,6);
 face(a.face,x+14,y-4,63);
 txt(a.title,x+60,y-4,32,K,w-103,'left');
 const starx=M?W-240:X;
 round(starx-102,y-31,204,62,31,K,K,4);
 starsRow(starx,y-2,26,state.total);
 disk('pause','暂停',W-x-8,y,()=>{round(-13,-13,9,26,2,K);round(4,-13,9,26,2,K)},()=>{sfx('button');overlay='pause'},r)
}
function start(i){
 idx=i;stage=0;
 state={total:0,marks:[],perfect:false,order:[0,1,2],time:0,ok:true};
 for(let n=2;n>0;n--){let m=Math.floor(Math.random()*(n+1));[state.order[n],state.order[m]]=[state.order[m],state.order[n]]}
 sfx('start');move('intro',.25)
}
function next(){
 stage++;
 if(stage===1){sfx('paper');move('ask')}
 else if(stage===2){sfx('swish');move('power',.18)}
 else {move('judge',.35);state.gong=false}
}
function begin(){sfx('crow');move('ask',.24)}
function resolve(num){
 const a=cases[idx];let ok=false;
 if(stage===0){
   ok=a.lie===num;state.reply=ok?a.caught:a.miss;
 }else if(stage===1){
   const id=state.order[num];ok=id===0;state.reply=a.items[id][3];state.prop=a.items[id][0];
 }else{
   let d=abs(state.needle-state.target);
   ok=d<=state.zone;
   state.perfect=d<=state.zone*.39;
   state.reply=ok?a.line:'桌子没拍响，手倒是麻了。';
 }
 state.marks[stage]=ok;state.ok=ok;
 if(ok)state.total++;
 move('answer',.49);
 impact=ok?1:.6;
 if(stage===2&&ok&&navigator.vibrate)navigator.vibrate(state.perfect?[30,40,50]:30);
 sfx(stage===2?'slam':ok?'catch':'miss');
 if(stage===2)sfx(ok?'honk':'miss');
 if(ok)confetti(44);
}
function finish(){
 saved.best[idx]=max(state.total,saved.best[idx]);
 state.secret=state.total===3&&state.perfect;
 saved.secret=saved.secret||{};
 if(state.secret)saved.secret[idx]=true;
 save();move('result',.39);
 sfx(state.total>=2?'win':'miss');if(state.total>=2)confetti(95);
}
function step(){
 timeBlitz();
 if(impact)impact=max(0,impact-dt*2.8);
 if(mode==='intro'&&frame>2.4)begin();
 if(mode==='judge'){
   if(frame>.42&&!state.gong){state.gong=true;sfx('gavel');impact=1}
   if(frame>1.28)finish()
 }
 if(mode==='power'){
   state.target=.56+sin(idx*45.5)*.2;state.zone=.178-idx*.009;
   const k=(frame*(.64+idx*.059))%2;
   state.needle=k>1?2-k:k;
 }
}
function confetti(count){
 if(relaxed)return;
 for(let i=0;i<count;i++){
   const k=i%2?1:-1;
   effect.push({x:X+k*X*.78,y:H*.67,vx:-k*(.04+Math.random()*.48)*W,vy:-H*(.54+Math.random()*.91),r:Math.random()*200,f:[red,gold,paper,'#19e8cd','#ff8022'][i%5]})
 }
}
function fx(){
 if(!effect.length||frame>3)return;
 for(let a of effect){
  tr(a.x+a.vx*frame,a.y+a.vy*frame+H*.568*frame*frame,1,a.r+frame*270);
  box(-6,-11,14,23*sin(frame*8+a.r),a.f);end()
 }
}
function lines(text,x,y,w,size,fill=K,lh=1.26){
 if(text.length*size<w*1.075){txt(text,x,y,size,fill,w);return}
 let k=Math.ceil(text.length/2);
 for(let i=0;i<text.length;i++)if('，。！、？'.includes(text[i])&&Math.abs(i-k)<text.length*.21)k=i+1;
 txt(text.slice(0,k),x,y-size*lh*.5,size,fill,w);txt(text.slice(k),x,y+size*lh*.5,size,fill,w)
}
function basePanel(y){
 const h=H-y;
 layer('board'+y,()=>{
 box(0,y,W,h,grad(0,y,0,H,'#352e54','#211e38','#15142b'));dots(0,y,W,h,'#0a051f4a',15,3.4);
 box(0,y,W,9,'#efa046',K,5);box(0,y+5,W,4,'#ffea86');
 for(let k of [-1,1]){
 tr(X+k*W*.5,H,-k,0,1);
 poly([0,0,136,0,0,-63],'#4c4268');poly([0,0,68,0,0,-34],gold);end()}
 })
}
function speech(y,name,say,side=0,color=red){
 const w=M?min(W-58,800):min(W-160,1078),h=M?158:115;
 tr(X,y);
 round(-w/2+5,5,w,h,19,K,K,6);
 round(-w/2,0,w,h,19,paper,K,6);
 const x=w*.31*side;
 if(side){
 tr(x,0,side,0,1);poly([-15,5,31,-38,31,5],paper);line([-21,0,31,-38,31,0],K,6);end()
 }
 const tw=name.length*28+52;
 tr((M?0:-w/2+tw*.5+31),0,1,-2);
 round(-tw*.5,-24,tw,48,9,color,K,5);txt(name,0,-1,27,white,tw-20);end();
 lines(say,0,h*.55,w-46,M?36:40,K,1.26);end()
}
function promptBar(y,s){
 const w=s.length*30+45;
 for(let k of [-1,1]){
 tr(X,y,k,0,1);poly([w/2,0,w/2+55,-4,w/2+55,4],gold);end()}
 txt(s,X,y,30,gold,W-110)
}
function choice(n,label,x,y,w,h,slanted){
 const id='option'+n,action=()=>resolve(n),on=hit(id,label,x,y,w,h+10,action);
 tr(x,y+(down===id?5:on?-5:0),on?1.018:1,slanted);
 round(-w*.5+3,-h*.5+8,w,h,14,K,K,6);
 round(-w*.5,-h*.5,w,h,14,on?gold:paper,K,6);
 const r=M?27:24;
 circle(-w*.5+r+20,0,r,on?K:'#d63946',K,4);
 txt('ABC'[n],-w*.5+r+20,-1,29,white);
 txt(label,31,0,M?38:34,K,w-102);
 end()
}
function exhibits(topY){
 const a=cases[idx],w=M?min((W-80)/3,262):313,h=M?302:171;
 let gap=M?14:33;
 for(let i=0;i<3;i++){
  const x=X+(w+gap)*(i-1),obj=a.items[state.order[i]],id='option'+i;
  const on=hit(id,obj[1]+' '+obj[2],x,topY+h/2,w,h+10,()=>resolve(i));
  tr(x,topY+(down===id?5:on?-8:0),on?1.02:1,(i-1)*2);
  round(-w/2+5,8,w,h,14,K,K,5);round(-w/2,0,w,h,14,on?'#ffed8d':paper,K,6);
  if(M){
    round(-w/2+11,11,w-22,141,8,i===1?'#f7dba2':'#b3e5e3');
    tr(-89,13,.884);drawProp(c,obj[0]);end();
    txt(obj[1],0,187,34,K,w-22);
    line([-w/2+19,216,w/2-19,216],'#ccad97',3);
    lines(obj[2],0,256,w-24,25,'#594454',1.17);
  }else{
    oval(-88,69,56,55,'#b8e3de');tr(-150,21,.65);drawProp(c,obj[0]);end();
    txt(obj[1],54,68,34,K,w-143);
    line([-w/2+23,120,w/2-23,120],'#ccad97',2);txt(obj[2],0,144,24,'#604251',w-30)
  }
  tr(0,2,1,-4);box(-32,-8,64,16,'#ffcb56ba');end();end();
 }
}
function ask(y){
 let a=cases[idx];
 let words=stage?a.charge:a.fact;
 liveText=a.title+'。'+a.claim+words;
 speech(y+16,stage?'乌鸦检察官':'已知事实',words,stage?1:0,stage?'#c4204b':'#2262bc');
 const py=y+(M?229:167);
 promptBar(py,stage?'出示哪件证物反击？':'点出控方证词里的破绽');
 tr(0,(1-ease(frame*4))*67);
 if(stage===1)exhibits(py+(M?47:43));
 else if(M){
  for(let i=0;i<3;i++)choice(i,a.quote[i],X,py+91+111*i,min(602,W-92),88,(i-1)*-1)
 }else{
  for(let i=0;i<3;i++)choice(i,a.quote[i],X+(i-1)*382,py+119,355,123,(i-1)*2)
 }
 end()
}
function power(y){
 const a=cases[idx];
 liveText='终极陈词，指针进绿色区域时拍桌，命中金色更佳。';
 speech(y+16,'鹅律师 · 最后陈词',a.line,-1,'#2251a7');
 const py=y+(M?233:169);
 promptBar(py,'指针进绿区拍桌，金心暴击！');
 const w=M?min(W-110,724):817,target=state.target*w,zone=state.zone*w,n=state.needle*w;
 const yy=py+(M?94:64);
 tr(X-w/2,yy);
 round(-10,-33,w+20,66,15,paper,K,6);round(-4,-27,w+8,54,10,'#b22a46',K,4);
 box(target-zone,-25,zone*2,50,'#32d698');box(target-zone*.39,-25,zone*.78,50,gold);
 for(let i=1;i<30;i++)box(i*w/30,-24,2,9,'#1816295a');
 star(target,0,18,white,K,3);
 round(n-6,-41,12,82,5,white,K,5);poly([n-18,-58,n+18,-58,n,-32],white,K,5);end();
 button('slam','拍 桌！',X,py+(M?260:155),M?420:327,M?130:86,()=>resolve(0),gold,'gavel',-2,M?67:49);
}
function impactType(str,x,y,size,col=gold,maxW=1000,rot=-6){
 tr(x,y,1,rot);c.transform(1,0,-.115,1,0,0);
 txt(str,3,10,size,K,maxW,'center',K,size*.18);
 txt(str,0,0,size,col,maxW,'center',K,size*.155);
 txt(str,0,0,size,col,maxW,'center',col,1);end()
}
function answer(y){
 let ok=state.ok,who=ok?'鹅律师':stage===0||stage===2?'审判长':'乌鸦检察官';
 let header=ok?(stage===2?state.perfect?'完美拍桌！':'气势压制！':stage===1?'铁证如山！':'异议成立！'):(stage===2?'手滑了！':'异议驳回！');
 liveText=header+state.reply;

 if(frame<.82&&!relaxed){
  crosscut(y,ok,header)
 }else{
  tr(X,y-60,1,-4);
  poly([-235,44,-195,-31,225,-46,203,34],ok?red:navy,K,6);
  impactType(header,0,-8,64,white,448,0);
  end()
 }
 const sy=y+(M?58:42);
 speech(sy,who,state.reply,ok?-1:stage===1?1:0,ok?'#1a58ac':'#c4204b');
 const ry=sy+(M?246:149);
 if(!ok&&stage<2){
   const a=cases[idx];
   txt(stage?'关键物证  ·  '+a.items[0][1]+'，'+a.items[0][2]:'破绽在「'+a.quote[a.lie]+'」',X,ry,M?31:29,gold,W-90)
 }else{
   txt(ok?'★  说服力 +1':'拍桌失误  ·  未得星',X,ry,M?36:28,gold)
 }
 const yy=sy+(M?391:249);
 button('next',['出示物证','拍桌陈词','听取判决'][stage],X,yy,M?376:318,M?110:82,next,gold,'next',-2);
}
function trial(){
 if(mode==='result'){result();fx();return}
 const h=H-(M?607:393);
 if(impact&&!relaxed)tr(impact*11*sin(t*173),impact*8*cos(t*147));
 courtroom(h);basePanel(h);topHUD(h);
 if(mode==='ask')ask(h);
 if(mode==='power')power(h);
 if(mode==='answer')answer(h);
 if(mode==='judge'){
   impactType('本庭宣判！',X,h+(H-h)*.44,M?90:106,gold,W-98);
   if(state.gong)streaks(X,h*.6,100,'#fff5bdbc',.64)
 }
 if(mode==='intro'){
   const a=cases[idx];liveText=a.claim;
   let z=ease(frame*6);
   box(0,0,W,H,'#191228ac');
   tr(X+(1-z)*W,H*.5,1,-4);
   burst(0,-93,355,274,16,gold,K,9);
   face(a.face,0,-148,294);
   round(-166,-36,332,56,12,red,K,6);
   txt('第 0'+(idx+1)+' 案  ·  委托人 '+a.client,0,-8,25,paper);
   impactType(a.title,0,99,107,white,625,0);
   round(-331,180,662,100,15,paper,K,7);
   lines(a.claim,0,229,612,34);end();
   hit('skip','进入庭审',X,H/2,W,H,begin)
 }
 if(impact&&!relaxed)end();
 fx()
}
// Case files, verdicts, and the printable front page.
function goHome(){overlay='';sfx('paper');move('home')}
function backButton(){
 const g=M?62:54;
 disk('home','回到首页',g,g,()=>{line([4,-14,-10,0,4,14],K,7)},goHome,M?36:31)
}
function book(){
 liveText='案件簿，胜诉 '+won()+' 案，收集 '+stars()+' 星。点击案件即可开庭。';
 layer('shelf',()=>sunburst(X,H*.65,'gold'));
 let cols=M?2:4,w=M?303:257,h=M?196:217,v=M?24:29,dy=h+v;
 let y=H/2-(M?1.5:.5)*dy+(M?90:63);
 tr(X,y-h/2-(M?145:177));
 impactType('案件簿',0,0,M?80:83,white);
 round(-243,74,486,58,28,K);
 txt('胜诉 '+won()+'/8     ★ '+stars()+'/24     反诉 '+Object.keys(saved.secret||{}).length+'/8',0,102,28,gold);end();
 for(let i=0;i<8;i++){
   let a=cases[i],x=X+(i%cols-(cols-1)/2)*(w+25),yy=y+Math.floor(i/cols)*dy;
   const b=saved.best[i],id='case'+i,secret=saved.secret?.[i];
   const on=hit(id,'第'+(i+1)+'案 '+a.title,x,yy,w,h,()=>start(i));
   tr(x,yy+(down===id?4:on?-5:0),on?1.025:1,((i+1)%3-1)*1.4);
   round(-w/2+4,-h/2+7,w,h,17,K,K,6);round(-w/2,-h/2,w,h,17,on?'#fffa98':paper,K,6);
   txt('0'+(i+1),-w*.375,-h*.342,25,'#8d6758');
   face(a.face,0,-h*.236,h*.515,b<0?'idle':b>=2?'win':'lose');
   if(b>=2){tr(w*.343,-h*.28,1,14);circle(0,0,32,null,red,4);circle(0,0,27,null,red,2);txt(secret?'反诉':'胜诉',0,0,20,red);end()}
   txt(a.title,0,h*.104,33,K,w-30);
   starsRow(0,h*.337,20,b);end()
 }
 backButton();soundBtn(W-(M?62:54),M?62:54,M?36:31)
}
function dialog(){
 let help=overlay==='help';
 box(0,0,W,H,'#141024cf');
 const y=H/2,h=help?724:575;
 tr(X,y);round(-310,-h/2+10,630,h,28,K,K,8);
 round(-316,-h/2,632,h,28,paper,K,8);
 impactType(help?'辩护手册':'中场休庭',0,-h/2+6,74,gold);
 end();
 if(help){
  const info=[
   ['找破绽','对照事实，点出乌鸦说错的那一句。'],
   ['甩证据','选一件能直接推翻指控的物证。'],
   ['拍桌子','等指针进绿区，立刻点拍桌！']
  ];
  for(let i=0;i<info.length;i++){
    const py=y-247+i*119;
    circle(X-233,py+11,28,red,K,4);txt(i+1,X-233,py+9,31,white);
    txt(info[i][0],X-181,py,34,K,422,'left');
    txt(info[i][1],X-181,py+49,27,'#4b4755',449,'left')
  }
  const py=y+120;
  round(X-267,py,534,95,14,navy);txt('每轮一星，两星胜诉。',X,py+25,28,paper);txt('全对再拍中金心，解锁隐藏反诉！',X,py+66,28,gold);
  button('pop-go','知道了',X,y+285,297,84,()=>{overlay='';sfx('button')})
 }else{
   txt(mode==='rush'?'闪电庭 · 当前得分 '+rush.score:cases[idx].claim,X,y-174,33,K,546);
   button('pop-play','继续辩护',X,y-47,405,100,()=>{overlay='';sfx('button')},gold,'play',-2);
   button('pop-retry','重新开庭',X,y+80,405,82,()=>{overlay='';if(mode==='rush'){lightning();fire()}else start(idx)},paper,'again',1);
   button('pop-exit','回到首页',X,y+193,405,82,goHome,paper,'',-1);
   soundBtn(X+257,y-h/2+62,32,'pop-')
 }
}
function verdictPage(x,y,scale,rot,photo=false){
 const a=cases[idx],win=state.total>=2,secret=state.secret,faceY=-67;
 tr(x,y,scale,rot);
 round(-326,-405,660,831,10,K,K,7);
 round(-333,-415,660,831,10,paper,K,8);
 const col=win?'#ce2433':navy;
 line([-299,-383,293,-383],K,6);
 txt('动 物 庭 报',-298,-336,61,K,362,'left');
 txt('特 刊   /   0'+(idx+1),292,-346,23,K,190,'right');
 txt(a.title,292,-308,26,K,197,'right');
 line([-299,-280,293,-280],K,6);line([-299,-268,293,-268],K,2);
 c.save();c.beginPath();c.rect(-296,-249,586,338);c.clip();
 box(-296,-250,586,342,win?'#41dacf':'#78a2da');rays(0,0,'#ffffff55',19,.46,650);
 dots(-296,-230,586,334,'#16304226',14,3);
 face(a.face,133,faceY+19,245,win?'win':'lose');
 tr(62,-241,-.532,0,.532);drawGoose(c,photo?.72:t,win?'point':'sad',0);end();
 if(win){spark(248,-192,29);spark(34,-140,18)}
 end();c.strokeStyle=K;c.lineWidth=5;c.strokeRect(-296,-249,586,338);
 const headline=secret?'反诉成功！':win?'胜诉！':'败诉…';
 let z=photo||relaxed?1:1+pow(1-clip(frame/.24),2)*.78;
 tr(-4,96,z,-7);
 round(-242,-61,484,122,6,paper,col,9);
 round(-229,-49,458,98,0,null,col,3);txt(headline,2,-5,86,col,405);end();
 starsRow(-3,219,35,state.total);
 lines(secret?a.extra:win?a.win:a.lose,-2,305,573,36,K,1.19);
 line([-298,363,290,363],K,4);txt('鹅有异议！',-294,385,23,K,190,'left');txt('首席辩护律师  /  大白鹅',289,385,19,K,302,'right');end()
}
function result(){
 const win=state.total>=2,a=cases[idx];
 liveText=(win?'胜诉！':'败诉！')+(state.secret?a.extra:win?a.win:a.lose);
 layer('report'+win,()=>sunburst(X,H/2,win?'sea':'red'));
 if(M){
  const z=min(1,(H-455)/830),y=H*.5-84;
  verdictPage(X,y,z,-3);
 }else verdictPage(X-264,H*.5,.863,-4);
 const bx=M?X:X+328;
 let y=M?min(H-206,H*.5-84+min(1,(H-455)/830)*415+115):H/2-47;
 if(!M){impactType(win?state.secret?'金牌反诉！':'辩护成功！':'请求重审！',bx,192,87,win?gold:white,506)}
 const last=won()===cases.length&&idx===7;
 let cb=()=>{if(win){if(last){move('book');sfx('paper')}else start((idx+1)%8)}else start(idx)};
 button('continue',win?last?'查看战绩':'下一案':'申请重审',bx,y,444,M?108:114,cb,gold,win?'next':'again',-2);
 button('share','晒战报',bx-128,y+135,229,82,showPoster,paper,'',-2,36);
 button('files','案件簿',bx+128,y+135,229,82,()=>{sfx('paper');move('book')},paper,'folder',1,35);
 backButton();
 if(!M||H-y>297){
  const text=state.secret?'反诉记录已收入案件簿':win?'全对并拍中金心，触发隐藏反诉':'拿到两颗星就能胜诉';
  round(bx-238,y+227,476,58,28,K);txt(text,bx,y+255,27,paper,442)
 }
}
function showPoster(){
 overlay='poster';sfx('paper');
 const a=makeLayer(720,1120,1.5,()=>{
   box(0,0,720,1120,'#10bcb6');rays(360,480,'#fff3',30,.4);
   logo(360,104,.69,-4);verdictPage(360,617,.934,-3,true);
   round(121,1055,478,42,20,K);txt('动物法庭   /   胜诉 '+won()+' 案   ·   '+stars()+' 星',360,1074,25,gold);
 });
 poster.style.display='flex';const src=a.toDataURL('image/png');
 poster.querySelector('img').src=poster.querySelector('a').href=src;
 inputs.inert=true;poster.querySelector('button').focus()
}
function closePoster(){overlay='';inputs.inert=false;poster.style.display='none'}
poster.querySelector('button').onclick=closePoster;
poster.addEventListener('click',e=>{if(e.target===poster)closePoster()});
addEventListener('keydown',e=>{
 if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;
 if(overlay==='poster'){if(e.key==='Escape')closePoster();return}
 if(e.key==='Escape'){
    if(overlay){overlay='';return}
    if(mode==='book'||mode==='result'||mode==='rushStart'||mode==='rushEnd'){goHome();return}
    if(mode!=='home')overlay='pause';return
 }
 if(overlay)return;
 if(mode==='rush'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();activate(e.key==='ArrowLeft'?'truth':'lie');return}
 let k=e.key.toLowerCase(),i='abc'.indexOf(k);
 if('123'.includes(k))i=Number(k)-1;
 if(i>=0&&mode==='ask'){activate('option'+i);return}
 if(k===' '||k==='enter'){
   if(e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible')&&k==='enter')return;
   e.preventDefault();let id={home:'start',rushStart:'rush-go',rushEnd:'retrySpeed',intro:'skip',power:'slam',answer:'next',result:'continue'}[mode];if(id)activate(id)
 }
});
document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden&&(mode==='power'||mode==='rush')&&!overlay)overlay='pause'})
