// Every sound is generated here, so there are no audio files. Browsers only allow sound after a click,
// so start() runs from "Enter the maze".
const Sound=(()=>{
  let c,out,meter,fire,noise,muted=false,beat=0;
  try{muted=localStorage.mute==='1'}catch{}
  const S={skip:false};
  const env=(peak,secs,at=c.currentTime,attack=.005)=>{const g=c.createGain();g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(peak,at+attack);g.gain.exponentialRampToValueAtTime(.0001,at+secs);g.connect(out);return g};
  const tone=(f,peak,secs,at,type='sine',to=f,attack)=>{const o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f,at);o.frequency.exponentialRampToValueAtTime(to,at+secs);o.connect(env(peak,secs,at,attack));o.start(at);o.stop(at+secs)};
  const burst=(f,q,peak,secs,pan=0,type='bandpass',to=f)=>{const t=c.currentTime,s=c.createBufferSource(),b=c.createBiquadFilter(),p=c.createStereoPanner();s.buffer=noise;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(to,t+secs);p.pan.value=pan;s.connect(b).connect(p).connect(env(peak,secs,t,.002));s.start(t,Math.random()*2);s.stop(t+secs)};
  const ok=()=>c&&!muted&&!S.skip&&c.state==='running',scale=[0,2,4,7,9,12,14,16,19,21,24,28],hz=n=>262*2**(n/12);
  Object.defineProperty(S,'muted',{get:()=>muted}); // Object.assign would copy a getter's value once
  return Object.assign(S,{
    start(){
      if(c){if(!document.hidden)c.resume();return}
      c=new AudioContext();out=c.createGain();out.gain.value=muted?0:.8;meter=c.createAnalyser();meter.fftSize=4096;out.connect(c.createDynamicsCompressor()).connect(meter).connect(c.destination);
      noise=c.createBuffer(1,c.sampleRate*3,c.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
      const roar=c.createBuffer(1,d.length,c.sampleRate),r=roar.getChannelData(0),lap=c.sampleRate/4|0;let v=0;
      for(let i=0;i<r.length;i++){v=(v+d[i]*.02)/1.02;r[i]=v*3.5}
      for(let i=0;i<lap;i++)r[r.length-lap+i]=r[r.length-lap+i]*(1-i/lap)+r[0]*(i/lap); // no click where the loop joins
      const s=c.createBufferSource(),b=c.createBiquadFilter();s.buffer=roar;s.loop=true;b.type='lowpass';b.frequency.value=700;fire=c.createGain();fire.gain.value=0;s.connect(b).connect(fire).connect(out);s.start();
      document.addEventListener('visibilitychange',()=>document.hidden?c.suspend():c.resume());
    },
    toggle(){muted=!muted;try{localStorage.mute=muted?'1':'0'}catch{}if(c)out.gain.setTargetAtTime(muted?0:.8,c.currentTime,.03);return muted},
    // once per game step: how close the fire is (0 to 1) and how much danger the runner is in
    fire(near,danger){if(!ok())return;fire.gain.setTargetAtTime(.05+near*near*.75,c.currentTime,.25);
      if(Math.random()<near*.75)burst(900+Math.random()*3800,3,.05+Math.random()*.28*near,.012+Math.random()*.04,Math.random()*1.6-.8);
      if(danger>.45&&c.currentTime>beat){beat=c.currentTime+.85-danger*.4;tone(68,.55*danger,.16,c.currentTime,'sine',42);tone(60,.35*danger,.16,c.currentTime+.17,'sine',38)}},
    hush(){if(c)fire.gain.setTargetAtTime(0,c.currentTime,.15)},
    step(){if(ok())burst(260+Math.random()*120,1.2,.16,.05)},
    found(n){if(!ok())return;const t=c.currentTime,f=hz(scale[n-1]??0);tone(f,.22,1.1,t);tone(f*2,.08,.7,t);tone(f*1.5,.16,1.4,t+.11)},
    note(k){if(ok()){tone(hz([0,4,7,9,12][k]),.25,.9,c.currentTime,'triangle');tone(hz([0,4,7,9,12][k])*2,.07,.6,c.currentTime)}},
    power(){if(!ok())return;[0,5,12].forEach((n,i)=>tone(hz(n),.16,.35,c.currentTime+i*.06,'triangle',hz(n)*1.5));burst(5000,.7,.16,.5,0,'highpass')},
    secret(){if(ok())[12,16,19,24,28].forEach((n,i)=>tone(hz(n),.13,1,c.currentTime+i*.08))},
    smash(){if(!ok())return;burst(500,.8,.7,.35,0,'lowpass',90);tone(90,.4,.3,c.currentTime,'triangle',40)},
    train(){if(!ok())return;const t=c.currentTime;for(const[a,b]of[[0,1.2],[1.35,.9]]){tone(hz(-5),.16,b,t+a,'sawtooth',hz(-5),.08);tone(hz(-1),.12,b,t+a,'sawtooth',hz(-1),.08)}burst(160,.7,.35,3.2,0,'lowpass',60)},
    caught(){if(!ok())return;burst(1800,.6,.6,.7,0,'lowpass',120);tone(120,.5,.6,c.currentTime,'triangle',36)},
    end(){if(!c)return;S.hush();if(!ok())return;burst(3000,.5,.3,2.4,0,'lowpass',90);[0,7,12,16,19,24].forEach((n,i)=>tone(hz(n)/2,.16,5,c.currentTime+.35+i*.16,'sine',hz(n)/2,.5))},
    peak(){if(!c)return 0;const a=new Float32Array(4096);meter.getFloatTimeDomainData(a);return a.reduce((m,x)=>Math.max(m,Math.abs(x)),0)}
  });
})();
