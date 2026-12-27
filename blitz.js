// The crown's 20-second cross-examination.
const pool=[
 ['camera','摄像头'],['clock','闹钟'],['phone','手机'],['paper','文件'],['receipt','小票'],['fish','咸鱼'],['cake','蛋糕'],['shoe','跑鞋'],
 ['tissue','纸巾'],['scale','体重秤'],['mic','麦克风'],['jar','坚果罐'],['coffee','咖啡'],['map','地图'],['key','钥匙'],['egg','煎蛋'],
 ['box','快递箱'],['battery','电池'],['mirror','镜子'],['pillow','枕头'],['calendar','日历'],['banana','香蕉'],['badge','奖牌'],['money','钞票']
];
let rush;
function pickEvidence(){
 let num;
 do {num=Math.floor(Math.random()*pool.length)}while(num===rush.number);
 const invert=rush.right>=4&&Math.random()<.45;
 const same=Math.random()<.49;
 const label=same?num:(num+1+Math.floor(Math.random()*(pool.length-1)))%pool.length;
 Object.assign(rush,{number:num,invert,label,truth:invert?!same:same,start:t});
}
function lightning(){
 rush={time:20,combo:0,score:0,right:0,wrong:0,number:-1,top:0,stamp:-10,good:true};
 move('rushStart');sfx('crow');pickEvidence()
}
function fire(){
 move('rush',.17);sfx('gavel');rush.start=t
}
function callBluff(b){
 if(mode!=='rush'||t-rush.stamp<.145)return;
 const ok=b===rush.truth;
 rush.good=ok;rush.stamp=t;
 if(ok){
   rush.right++;rush.combo++;rush.top=max(rush.top,rush.combo);
   rush.points=10+min(10,rush.combo-1)*2;rush.score+=rush.points;
   if(!(rush.combo%5)){sfx('catch');confetti(30);rush.party=t}
   else sfx(b?'stamp':'honk',.73)
 }else{
   rush.wrong++;rush.combo=0;rush.time=max(0,rush.time-2);
   sfx('miss');impact=.75
 }
 pickEvidence();
}
function timeBlitz(){
 if(mode!=='rush')return;
 rush.time=max(0,rush.time-dt);
 if(!rush.time){
  rush.record=rush.score>(saved.record||0);saved.record=max(saved.record||0,rush.score);
  save();move('rushEnd',.31);sfx('gavel');if(rush.record){sfx('win');confetti(75)}
 }
}
function bolt(x,y,z=1){
 tr(x,y,z,-7);poly([-1,-25,20,-25,4,-4,18,-4,-14,28,-5,5,-21,5],gold,K,4);end()
}
function blitzEntry(){
 const x=M?131:147,y=M?71:61;
 const on=hit('blitz','闪电庭 · 20 秒快问快答',x,y,217,89,lightning);
 tr(x,y,on?1.04:1,-6);
 round(-98,-28,199,72,16,K,K,5);
 round(-100,-35,199,71,16,red,K,6);
 bolt(-78,-2,1.29);txt('闪电庭',21,-1,36,paper,129);end()
}
function fastScreen(){
 const ready=mode==='rushStart',done=mode==='rushEnd';
 const fever=rush.combo>=5;
 const col=fever?'red':'sea';
 layer('speed'+col,()=>sunburst(X,H*.41,col));
 let big=M?min(W/720,H/1300):1;
 if(impact&&!relaxed)tr(sin(153*t)*11*impact,0);
 if(done){
  let y=H/2;
  tr(X,y,M?min(1.05,H/1120):.83);
  burst(0,-182,446,275,16,gold,K,9);
  tr(-134,-463,.445);drawJudge(c,t,rush.score>=160?'happy':'shock');end();
  round(-324,-226,652,533,16,K,K,6);
  round(-328,-236,652,532,16,paper,K,8);
  const title=rush.record?'法庭新纪录！':'闪电庭休庭！';
  impactType(title,0,-229,81,white,580);
  txt(rush.score+' 分',0,-68,125,red,504);
  txt('答对 '+rush.right+' 次   ·   最长 '+rush.top+' 连击',0,53,37,K,560);
  line([-269,116,269,116],K,4);
  txt(['见习鹅律师','拍桌专业户','人形测谎仪','法庭闪电侠','乌鸦的噩梦'][min(4,Math.floor(rush.score/125))],0,197,56,K);
  end();
  let by=y+(M?min(1.05,H/1120)*424:337);
  button('retrySpeed','再来一局',X,by,375,94,()=>{lightning();fire()},gold,'again',-2);
  liveText='本次得分 '+rush.score+'，最长连击 '+rush.top;
  backButton();fx();return
 }
 const py=M?H*.404:H*.453,sz=M?min(W*.46,H*.25):min(H*.523,W*.327),separation=M?W*.274:min(W*.341,sz*1.1);
 const now=t-rush.stamp,good=rush.good;
 let j=now<.32?sin(now*9.82)*26:0;
 const cy=py+(M?min(335,H*.178):0);
 tr(X-separation+sz*.55+(good?j:0),cy-sz*.48,-sz*1.17/800,0,sz*1.17/800);drawGoose(c,t,good?'point':'sad',j*.018);end();
 tr(X+separation-sz*.52,cy-sz*.48-(good?j:0),sz/600);drawCrow(c,t,good&&now<.46?'shock':fever?'angry':'smug',clip(1-(t-rush.start)*3));end();
 let desk=cy+sz*.37;wood(0,desk,W,H-desk);
 const cardY=M?py-81:py-8;
 const l=ready?1:1+max(0,.1-(t-rush.start)*.72);
 tr(X,cardY,l*(M?1:.95),ready?-3:3*sin(rush.number)*max(1-l,1));
 round(-205,-183,420,389,18,K,K,8);
 round(-212,-195,420,389,18,paper,K,8);
 box(-174,-214,99,40,'#ffdb55cf');
 round(-191,-171,382,243,12,'#c6edec');dots(-182,-163,360,226,'#00a5b21b',12,2.7);
 tr(0,-43,1,fever?24*sin(rush.number):0);tr(-151,-119,1.51);
 drawProp(c,pool[rush.number][0]);end();end();
 const quote=(rush.invert?'这不是':'这是')+pool[rush.label][1]+'！';
 txt(quote,0,130,47,rush.invert?red:K,380);
 end();
 if(!ready&&now<.49){
    const y=M?desk-48:cardY+246;
    impactType(good?'+'+rush.points:'-2 秒',X,y-now*48,58,good?gold:red,290,-7)
 }
 if(impact&&!relaxed)end();
 if(!ready){
   const r=M?35:31,y=M?68:55;
   disk('pause','暂停',W-r-25,y,()=>{round(-13,-13,9,26,2,K);round(4,-13,9,26,2,K)},()=>{sfx('button');overlay='pause'},r);
   round(26,y-34,196,72,17,K);bolt(58,y,1);txt(rush.score,137,y,39,paper,120);
   const bw=min(W-452,575);
   round(X+49-bw*.5,y-27,bw,54,21,K,K,5);
   let v=max(0,(bw-12)*rush.time/20);if(v)round(X+55-bw*.5,y-22,v,43,min(16,v*.5),rush.time<5?red:gold);
   txt(Math.ceil(rush.time)+'s',X+49,y,31,white,bw-4,'center',K,6);
   const cy2=M?min(py-326,204):128;
   impactType(rush.combo+' 连击！',X,cy2,M&&H<1250?36:48,fever?gold:paper,300);
   let by=M?min(H-151,desk+(H-desk)*.48):H-98;
   const ww=M?295:354;
   button('truth','属实',X-ww*.566,by,ww,M?139:118,()=>callBluff(true),paper,'',-3,62);
   button('lie','异议！',X+ww*.566,by,ww,M?139:118,()=>callBluff(false),red,'',2,60);
   if(M)txt('说错扣 2 秒，连续答对加分',X,by+116,26,paper,W-68,'center',K,6);
   liveText='证物是'+pool[rush.number][1]+'。乌鸦说'+quote;
   if(rush.party&&t-rush.party<1.4){let f=frame;frame=t-rush.party;fx();frame=f}
   return
 }
 box(0,0,W,H,'#17122ec9');
 tr(X,H*.5);
 round(-317,-271,638,583,18,K,K,6);round(-324,-282,638,583,18,paper,K,8);
 impactType('闪电庭',0,-275,105,gold);bolt(-226,-270,1.74);bolt(225,-291,1.74);
 txt('20 秒，拆穿乌鸦的鬼话！',0,-142,42,K,572);
 txt('看图判真假，答错扣 2 秒。',0,-55,32);
 txt('连击越多，单题分数越高。',0,5,32);
 txt('最高纪录  '+(saved.record||0)+' 分',0,87,30,red);
 end();button('rush-go','开始挑战',X,H*.5+205,383,107,fire,gold,'play',-3);
 backButton()
}
