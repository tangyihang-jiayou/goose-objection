// Short interactive Foley, generated in real time to match the animation.
let ac, bus, noiseBank, audioDisabled=false;
function audioOn(){
 if(audioDisabled) return;
 try{
 if(!ac){
   ac=new (window.AudioContext||window.webkitAudioContext)();
   bus=ac.createGain();const limiter=ac.createDynamicsCompressor();
   limiter.threshold.value=-13;limiter.ratio.value=5;
   bus.connect(limiter);limiter.connect(ac.destination);
   noiseBank=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);
   const n=noiseBank.getChannelData(0);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1;
   setSound()
 }
 if(ac.state==='suspended')ac.resume().catch(()=>{});
 }catch(e){audioDisabled=true}
}
function setSound(){if(bus)bus.gain.value=saved.muted||document.hidden?0:.64}
function sfx(name,vol=1){
 if(!ac||saved.muted||audioDisabled||document.hidden)return;
 let now=ac.currentTime;
 function hit(kind,hz,end,dur,level,delay=0,attack=.004,Q=.7){
   let at=now+delay,src,tail,freq;
   if(kind==='noise'){
     src=ac.createBufferSource();src.buffer=noiseBank;
     tail=ac.createBiquadFilter();tail.type='bandpass';tail.Q.value=Q;src.connect(tail);freq=tail.frequency
   }else{src=tail=ac.createOscillator();src.type=kind;freq=src.frequency}
   freq.setValueAtTime(hz,at);freq.exponentialRampToValueAtTime(end,at+dur);
   let env=ac.createGain();env.gain.setValueAtTime(.0001,at);env.gain.exponentialRampToValueAtTime(level*vol,at+attack);
   env.gain.exponentialRampToValueAtTime(.0001,at+dur);tail.connect(env);env.connect(bus);src.start(at);src.stop(at+dur+.01)
 }
 function honk(d,p=.8){
   hit('sawtooth',360*p,298*p,.23,.24,d,.045);hit('sawtooth',387*p,303*p,.24,.15,d,.045);
   hit('noise',1780,908,.19,.36,d,.034,3);hit('triangle',690*p,610*p,.21,.18,d,.03)
 }
 function thwack(d,p){
   hit('noise',4325,150,.18,.95,d);hit('sine',185*p,42*p,.38,.86,d);
   hit('triangle',812*p,205*p,.17,.49,d,.001);hit('noise',440,110,.39,.84,d);
   for(let k=1;k<4;k++)hit('noise',950,195,.16,.51/k,d+.074*k)
 }
 switch(name){
 case 'button':hit('triangle',465,120,.12,.46);hit('noise',1400,2300,.068,.12);break;
 case 'paper':for(let i=0;i<3;i++)hit('noise',1450,5230,.19,.28,i*.058,.034);break;
 case 'start':honk(.015);honk(.166,1.15);hit('noise',380,2500,.4,.53,0,.098);break;
 case 'honk':honk(0,1.1);break;
 case 'catch':thwack(0,1.1);honk(.06,1.25);honk(.209,1.08);break;
 case 'miss':hit('sawtooth',170,60,.42,.24);hit('square',118,70,.43,.14,.12);hit('noise',826,140,.46,.24);break;
 case 'slam':thwack(0,.72);hit('noise',141,830,.5,.73,.018);hit('sawtooth',88,24,.46,.21);break;
 case 'gavel':thwack(0,1.52);hit('sine',1172,1060,.12,.21);hit('sine',914,881,.11,.28,.067);break;
 case 'win':honk(.04);honk(.17,1.22);honk(.33,1.48);for(let i=0;i<28;i++)hit('noise',920+Math.random()*2300,500,.12,.42,i*.039,.006);break;
 case 'crow':for(let i=0;i<3;i++){hit('sawtooth',204-i*18,124,.11,.125,i*.106);hit('noise',873,481,.12,.2,i*.106)}break;
 case 'swish':hit('noise',278,2870,.33,.48,.0,.09);break;
 case 'stamp':hit('sine',462,97,.19,.65);hit('noise',2802,584,.18,.48);break;
 }
}
document.addEventListener('visibilitychange',setSound)
