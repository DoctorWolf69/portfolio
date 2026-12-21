// Everything the site says lives here.
const GH='https://github.com/DoctorWolf69/',MAIL='farazsahmad8502@gmail.com';
// TODO before publishing: export a résumé PDF without the phone number and point this at it
const RESUME='../resume/241210116_Syed Faraz Ahmad_Resume_FullStack.pdf';
const PROJECTS={
  nifty:{t:'NIFTY options desk',s:'A live options dashboard with replay and backtesting.',b:['Streams live option ticks and tracks how fast open interest builds at key price levels.','Grades each setup and records paper trades. It never places real orders.','Replays any saved day and tests its signals against recorded prices.'],k:'Python, FastAPI, WebSocket, SQLite',u:GH+'nifty-dashboard'},
  voice:{t:'Mini AI Voice KAM',s:"A voice agent that works out why a seller's sales dropped.",b:['Talks to a marketplace seller, finds the cause, agrees a plan and acts on it through 5 tools.','Python does the calculations, and the model is told to quote only those numbers.','You can interrupt it, and it replies in Hinglish. Uses mock seller data.'],k:'Python, FastAPI, Claude API, ElevenLabs',u:GH+'mini-ai-voice-kam'},
  attendance:{t:'Smart attendance',s:'Face recognition that rejects photos and screens.',b:['The anti-spoofing model accepted 0 of 320 spoofs in testing.','Face model built from scratch: 99.5% test accuracy on 2,800 images of 14 students.','Team of 4. I worked on the face model and system integration.'],k:'Python, TensorFlow, OpenCV, MediaPipe',u:GH+'attendance-ml',l:'See the early prototype'},
  credgraph:{t:'CredGraph',s:'A private map of which logins can reset which accounts.',b:['Finds single points of failure, such as one email that can reset dozens of accounts.','Spots recovery loops, where accounts can only rescue each other.','Runs offline in the browser. No passwords are stored.'],k:'JavaScript, Vite, PWA'},
  giti:{t:'Giti Jewels',s:"A sales app for a jewellery brand's pop-up stalls.",b:['Freelance work that replaced pen and paper: QR scan-to-cart, split payments and customer lookup.','Imported a 1,001-product catalogue and automated WhatsApp invoices and low-stock alerts.','Also built their staff attendance and leave system.'],k:'Next.js, Supabase, n8n, WhatsApp Cloud API'},
  malguard:{t:'MalGuard',s:'A command-line malware scanner.',b:['Checks files by hash and by suspicious patterns, using several threads.','Looks up unknown files on VirusTotal and quarantines infected ones.'],k:'Python, VirusTotal API',u:GH+'malguard'},
  railway:{t:'Railway booking',s:'Train tickets with seat locking and payments.',b:['Pick a coach and seats, add passengers and pay with Stripe in test mode.','Locks seats to prevent double-booking. Includes a full admin side.'],k:'Python, Flask, MySQL, Stripe',u:GH+'railway-mgmt'},
  firemaze:{t:'Fire in the Maze',s:'The course project that inspired this site.',b:['Escape a maze while fire spreads through it, with breadth-first search driving both sides.'],k:'Python, Streamlit, NumPy',u:GH+'fire_maze'}
};
const STORY={
  about:{t:'About me',s:'I like building systems that keep working when something goes wrong.',items:[
    {h:'Now',p:'Computer science student at NIT Delhi, class of 2028. I build full-stack apps, AI agents, trading tools and security projects.'},
    {h:'Before',p:'I grew up in Riyadh. I speak English, Hindi and Urdu.'},
    {h:'Off the keyboard',p:'I help run the Cultural Club on campus.'}]},
  experience:{t:'Experience',s:"Where I've worked.",items:[
    {h:'Giti Jewels',d:'Freelance full-stack developer, Jun to Jul 2026',p:'Moved pop-up stall sales from pen and paper to a mobile app, and built their staff attendance system.'},
    {h:'Skillfied Mentor',d:'Cybersecurity intern, Jan to Mar 2026',p:'Linux administration, network security, vulnerability assessments and system hardening.'},
    {h:'Cultural Club, NIT Delhi',d:'Executive member, Aug 2024 to now',p:'Help plan and run large campus events, coordinating student teams on stage and logistics.'}]},
  education:{t:'Education',s:"Where I've studied.",items:[
    {h:'NIT Delhi',d:'B.Tech Computer Science, 2024 to 2028',p:'Data structures and algorithms, databases, machine learning.'},
    {h:'New Middle East International School, Riyadh',d:'2010 to 2024',p:'93.8% in Class 12. Hosted school events for audiences of 200+.'}]},
  skills:{t:'Skills',s:'What I build with.',items:[
    {h:'Languages',p:'Python, JavaScript, SQL, C, C++'},{h:'Web',p:'React, Next.js, FastAPI, Flask, Node.js, Tailwind CSS'},{h:'Machine learning',p:'TensorFlow, scikit-learn, OpenCV, MediaPipe'},{h:'Data',p:'PostgreSQL, MySQL, SQLite, MongoDB, Supabase'},{h:'Tools',p:'Docker, Git, Linux, n8n, Hyperledger Fabric'}]}
};

const $=s=>document.querySelector(s),WORK=Object.keys(PROJECTS),KEYS=[...WORK,...Object.keys(STORY)],get=k=>PROJECTS[k]||STORY[k];
const el=(t,p={},...c)=>{const e=Object.assign(document.createElement(t),p);e.append(...c.filter(Boolean));return e};
const anchor=(t,href,className='')=>el('a',{href,textContent:t,className});
const links=()=>el('div',{className:'links'},anchor(MAIL,'mailto:'+MAIL),anchor('GitHub',GH.slice(0,-1)),anchor('LinkedIn','https://www.linkedin.com/in/farazsahmad/'),anchor('Résumé (PDF)',encodeURI(RESUME)));
const items=k=>el('div',{className:'items'},...STORY[k].items.map(i=>el('div',{},el('h3',{textContent:i.h}),i.d&&el('p',{className:'when',textContent:i.d}),el('p',{textContent:i.p}))));
const facts=k=>el('ul',{},...PROJECTS[k].b.map(x=>el('li',{textContent:x})));
const code=k=>PROJECTS[k].u?anchor(PROJECTS[k].l||'View the code',PROJECTS[k].u,'btn'):null;

// ---- one small drawing per project: draw(g, width, height, seconds) ----
const BLUE='#8fd8ff',FIRE='#ff7a2b',INK='#e9edf4',LOW='#3a4458',rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5;return x-Math.floor(x)};
let tiny; // the little maze, worked out once
const ART={
  nifty(g,w,h,t){ // made-up candles sliding past, with a marker under each low
    const n=26,s=w/n,o=t*1.4,f=Math.floor(o),P=i=>.5+.2*Math.sin(i*.31)+.13*Math.sin(i*.83+1)+.07*Math.sin(i*2.1),Y=v=>h*(.92-.84*v);
    g.setLineDash([3,6]);g.strokeStyle=LOW;for(const l of[.3,.7]){g.beginPath();g.moveTo(0,Y(l));g.lineTo(w,Y(l));g.stroke()}g.setLineDash([]);
    for(let j=0;j<=n;j++){const i=f+j,x=(j-(o-f))*s,A=P(i),B=P(i+1),e=.05*rnd(i)+.02;g.fillStyle=g.strokeStyle=B>A?BLUE:LOW;
      g.beginPath();g.moveTo(x+s*.35,Y(Math.max(A,B)+e));g.lineTo(x+s*.35,Y(Math.min(A,B)-e));g.stroke();g.fillRect(x,Y(Math.max(A,B)),s*.7,Math.max(2,Math.abs(Y(A)-Y(B))));
      if(A<P(i-1)&&A<B&&A<.4){g.fillStyle=FIRE;g.beginPath();g.moveTo(x+s*.35,Y(A)+12);g.lineTo(x,Y(A)+22);g.lineTo(x+s*.7,Y(A)+22);g.fill()}}},
  voice(g,w,h,t){ // the caller speaks in white, then the agent answers in blue
    const n=44,s=w/n,q=t%6,agent=q>2.4,env=Math.min(1,(agent?q-2.4:q)*3,(agent?6-q:2.4-q)*3);
    for(let i=0;i<n;i++){const d=Math.abs(i/n-.5)*2,v=(.12+.88*env*Math.abs(Math.sin(t*(agent?5:7)+i*.55)*Math.sin(t*3.1+i*.21)))*(1-d*d*.85)*h*.85;g.fillStyle=agent?BLUE:INK;g.fillRect(i*s+s*.2,(h-v)/2,s*.55,v)}},
  attendance(g,w,h,t){ // a scan, then a verdict: a live face has depth and moves, a photo is flat
    const q=t%5,fake=t%10>5,c=q<2.6?INK:fake?FIRE:BLUE,cx=w*.4,cy=h/2,r=h*.38,b=r*1.15,l=r*.25;
    for(let y=-1;y<=1;y+=.11)for(let x=-.76;x<=.76;x+=.11){const e=(x/.76)**2+y*y;if(e>1)continue;
      const mark=Math.hypot(Math.abs(x)-.3,y+.18)<.12||Math.abs(y-.48)<.06&&Math.abs(x)<.28,z=fake?.5:.35+.65*Math.sqrt(1-e),p=r*(mark?.09:.05);
      g.globalAlpha=mark?1:z*.6;g.fillStyle=c;g.fillRect(cx+x*r-p/2+(fake?0:Math.sin(t*1.2)*r*.07*z),cy+y*r-p/2,p,p)}
    g.globalAlpha=1;g.strokeStyle=c;g.lineWidth=2;
    for(const[X,Y]of[[1,1],[1,-1],[-1,1],[-1,-1]]){g.beginPath();g.moveTo(cx+X*b,cy+Y*(b-l));g.lineTo(cx+X*b,cy+Y*b);g.lineTo(cx+X*(b-l),cy+Y*b);g.stroke()}
    if(q<2.6){g.fillStyle=BLUE;g.fillRect(cx-b,cy-b+2*b*Math.abs(Math.sin(q*1.2)),2*b,2)}
    else{g.fillStyle=c;g.font='650 17px Anybody,sans-serif';g.fillText(fake?'Photo rejected':'Live face',cx+b+16,cy+6)}},
  credgraph(g,w,h,t){ // one login falls and takes everything behind it
    const q=t%7,N=[[.5,.5]],E=[];
    for(let i=0;i<4;i++){N.push([.5+.2*Math.cos(i*1.571+.5),.5+.24*Math.sin(i*1.571+.5)]);E.push([0,i+1])}
    for(let i=0;i<12;i++){const v=i*.5236+.02;N.push([.5+.42*Math.cos(v),.5+.42*Math.sin(v)]);E.push([1+(i/3|0),5+i])}
    const hit=i=>q>2+(i?i<5?.6+i*.15:1.4+(i-5)*.12:0)&&q<6.3,at=i=>[N[i][0]*w+Math.sin(t+i)*3,N[i][1]*h+Math.cos(t*.8+i)*3];
    for(const[x,y]of E){g.strokeStyle=hit(y)?FIRE:LOW;g.beginPath();g.moveTo(...at(x));g.lineTo(...at(y));g.stroke()}
    N.forEach((_,i)=>{g.fillStyle=hit(i)?FIRE:i&&i<5?BLUE:INK;g.beginPath();g.arc(...at(i),i?i<5?7:5:12,0,7);g.fill()})},
  giti(g,w,h,t){ // a scanner passing over a tag (a pattern, not a working code)
    const n=15,s=h*.84/n,x0=(w-n*s)/2,y0=h*.08,L=(t*.45%1.3)*n;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){const c=[[2,2],[n-3,2],[2,n-3]].find(([X,Y])=>Math.abs(x-X)<3&&Math.abs(y-Y)<3),ring=c&&Math.max(Math.abs(x-c[0]),Math.abs(y-c[1]));
      if(c?ring!==1:rnd(x*31+y*17)>.52){g.globalAlpha=y<L?1:.45;g.fillStyle=y<L?BLUE:INK;g.fillRect(x0+x*s,y0+y*s,s-1,s-1)}}
    g.globalAlpha=1;if(L<n){g.fillStyle=BLUE;g.fillRect(x0-18,y0+L*s,n*s+36,2)}},
  malguard(g,w,h,t){ // files scanned left to right; infected ones get boxed in
    const n=18,m=8,s=Math.min(w/(n+1),h/(m+.5)),x0=(w-n*s)/2,y0=(h-m*s)/2,L=(t*5)%(n+14);
    for(let i=0;i<n*m;i++){const x=i%n,y=i/n|0,bad=rnd(i*3+5)>.94,done=x<L,p=s*(done&&!bad?.42:.62);
      g.globalAlpha=done?1:.6;g.fillStyle=done?bad?FIRE:BLUE:LOW;g.fillRect(x0+x*s+(s-p)/2,y0+y*s+(s-p)/2,p,p);
      if(bad&&done){g.globalAlpha=Math.min(1,(L-x)/3);g.strokeStyle=FIRE;g.strokeRect(x0+x*s,y0+y*s,s,s)}}
    g.globalAlpha=1;if(L<n){g.fillStyle=INK;g.fillRect(x0+L*s,y0-4,2,m*s+8)}},
  railway(g,w,h,t){ // two people reach for one seat; it locks for the first
    const n=12,m=5,s=Math.min(w/(n+1),h/(m+1.4)),x0=(w-n*s)/2,y0=(h-(m+.8)*s)/2,q=t%8,pick=n+7;
    for(let i=0;i<n*m;i++){const x=i%n,y=i/n|0,X=x0+x*s+s*.12,Y=y0+(y+(y>2?.8:0))*s+s*.12,p=s*.76;
      if(i===pick&&q>2){const c=Math.max(0,1-(q-2)*1.2);g.fillStyle=FIRE;g.fillRect(X,Y,p,p);g.strokeStyle=INK;for(const d of[-1,1])g.strokeRect(X-4+d*c*s*3,Y-4,p+8,p+8)}
      else if(i!==pick&&rnd(i+3)*9<q+1.5){g.fillStyle=LOW;g.fillRect(X,Y,p,p)}else{g.strokeStyle=BLUE;g.strokeRect(X,Y,p,p)}}},
  firemaze(g,w,h,t){ // breadth-first search twice: once for the fire, once for the way out
    const C=31,R=17,n=C*R;
    if(!tiny){const W=new Uint8Array(n),nb=i=>[i%C?i-1:-1,i%C<C-1?i+1:-1,i-C,i+C].filter(k=>k>=0&&k<n);
      for(let y=1;y<R;y+=2)for(let x=1;x<C;x+=2){const i=y*C+x;W[i]=1;if(rnd(i)<.8)W[nb(i)[rnd(i+9)*4|0]]=1}
      const bfs=s=>{const d=new Int16Array(n).fill(-1),f=[],q=[s];d[s]=0;for(const i of q)for(const k of nb(i))if(!W[k]&&d[k]<0){d[k]=d[i]+1;f[k]=i;q.push(k)}return{d,f}};
      W[C-1]=W[n-1]=W[8*C]=0;const path=[],f=bfs(C-1).f;for(let i=n-1;i!==undefined;i=f[i])path.push(i);tiny={W,fire:bfs(8*C).d,path:path.reverse()}}
    const s=Math.min(w/C,h/R),x0=(w-C*s)/2,y0=(h-R*s)/2,q=t*8%58,B=(i,p,c)=>{g.fillStyle=c;g.fillRect(x0+(i%C+.5-p/2)*s,y0+((i/C|0)+.5-p/2)*s,p*s,p*s)};
    for(let i=0;i<n;i++){if(tiny.W[i])B(i,1,'#2b3447');else if(tiny.fire[i]>=0&&tiny.fire[i]<q){g.globalAlpha=Math.max(.12,1-(q-tiny.fire[i])/12);B(i,.7,FIRE);g.globalAlpha=1}}
    B(tiny.path[Math.min(tiny.path.length-1,q|0)],.9,'#fff')}
};
const still=matchMedia('(prefers-reduced-motion: reduce)').matches&&!location.search.includes('3d'),live=new Set();
const seen=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting?live.add(e.target):live.delete(e.target)));
function art(k){const c=el('canvas',{className:'art'});c.dataset.k=k;c.setAttribute('aria-hidden','true');seen.observe(c);return c}
function paintArt(now){
  for(const c of live){if(!c.isConnected){live.delete(c);seen.unobserve(c);continue}
    const w=c.clientWidth,h=c.clientHeight,D=Math.min(devicePixelRatio||1,2);if(c.width!==(w*D|0)||c.height!==(h*D|0)){c.width=w*D;c.height=h*D}
    const g=c.getContext('2d');g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,w,h);g.lineWidth=1.5;ART[c.dataset.k](g,w,h,still?3.4:now/1000)}
  requestAnimationFrame(paintArt)}
requestAnimationFrame(paintArt);

// ---- the page for people who skip the game ----
function buildPage(){
  const sec=(title,...c)=>el('section',{},el('h2',{textContent:title}),...c);
  $('#doc').append(
    el('div',{className:'hello'},el('h1',{textContent:'Syed Faraz Ahmad'}),el('p',{textContent:STORY.about.items[0].p}),links()),
    sec('Projects',...WORK.map(k=>el('article',{},art(k),el('div',{},el('h3',{textContent:PROJECTS[k].t}),el('p',{className:'lead',textContent:PROJECTS[k].s}),facts(k),el('p',{className:'when',textContent:PROJECTS[k].k}),code(k))))),
    ...['experience','education','skills'].map(k=>sec(STORY[k].t,items(k))),
    sec('A bit more about me',el('p',{className:'lead',textContent:STORY.about.s}),...STORY.about.items.slice(1).map(i=>el('p',{textContent:i.p}))),
    sec('Get in touch',links()));
}
