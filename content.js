// Everything the site says lives here.
const GH='https://github.com/DoctorWolf69/',MAIL='farazsahmad8502@gmail.com';
const RESUME='Syed-Faraz-Ahmad-Resume.pdf'; // made from ../resume/resume_fullstack.html without the phone number
// t title, s one-line summary, b details, k tools, u code link, d live demo link
const PROJECTS={
  nifty:{t:'NIFTY options desk',s:"A live dashboard for trading options on NIFTY, India's main stock index.",b:['It reads live option prices and shows where traders are building up positions, which hints at the levels the market may react to.','It grades each possible trade and records it as a practice trade. It never places real orders.','You can replay any saved day and check how its signals would have done against the recorded prices.'],k:'Python, FastAPI, WebSocket, SQLite',u:GH+'nifty-dashboard'},
  voice:{t:'Mini AI Voice KAM',s:'An AI account manager that talks to online sellers and helps them fix falling sales.',b:["KAM means key account manager. The agent talks to a seller, finds out why sales dropped, agrees a plan and carries it out.",'Python does all the calculations, and the AI is told to quote only those numbers, so it is less likely to make figures up.','You can interrupt it like a real person, and it replies in Hinglish. The seller data is made up for the demo.'],k:'Python, FastAPI, Claude API, ElevenLabs',u:GH+'mini-ai-voice-kam'},
  attendance:{t:'Smart attendance',s:"Takes class attendance by face, and can't be fooled by holding up a photo.",b:['It checks that a real person is there before marking them present. In testing it accepted 0 of 320 fake faces.','We built the face recognition model from scratch. It reached 99.5% test accuracy on 2,800 images of 14 students.','Made by a team of 4. I worked on the face model and on joining the parts into one system.'],k:'Python, TensorFlow, OpenCV, MediaPipe',u:GH+'attendance-ml',l:'See the early prototype'},
  credgraph:{t:'CredGraph',s:'Shows what you would lose if one of your accounts got hacked.',b:['It maps which logins can reset which accounts, then points out the weak spots, such as one email that unlocks dozens of others.','It also finds recovery loops, where two accounts can only rescue each other, so losing both locks you out.','Everything stays in your browser and works offline. It never asks for a password.'],k:'JavaScript, Vite, PWA'},
  giti:{t:'Giti Jewels',s:"A sales app I built for a jewellery brand's pop-up stalls.",b:['Staff used to write sales on paper. Now they scan a QR code to add an item, split the payment and look up the customer.','It holds a catalogue of 1,001 products, sends invoices on WhatsApp and warns the team when stock runs low.','I also built the system they use for staff attendance and leave.'],k:'Next.js, Supabase, n8n, WhatsApp Cloud API'},
  malguard:{t:'MalGuard',s:'A malware scanner that runs from the command line.',b:['It compares each file with known malware and looks for suspicious patterns inside it, scanning several files at once.','If it does not recognise a file, it asks VirusTotal, a public malware database. Infected files are moved to quarantine.'],k:'Python, VirusTotal API',u:GH+'malguard'},
  land:{t:'Land registry',s:'Land records on a blockchain, so nobody can quietly change who owns a plot.',b:['A seller lists a plot, a buyer asks for it and a land inspector approves or rejects the sale.','Those rules run on Hyperledger Fabric, a blockchain shared by a few known organisations. A plot can only be requested while it is free, and every change is saved for good.','Made with a friend, on their laptop, so the commits are under their name. I set up the blockchain network in Docker, built the React site and its Node.js server, and wrote the scripts that start the network.'],k:'React, Node.js, Hyperledger Fabric, Docker',u:GH+'land_registry'},
  railway:{t:'Railway booking',s:'A train booking site, from choosing a seat to paying for it.',b:['Pick a coach and seats, add passengers and pay by card. Payments run in test mode, so no real money moves.','While you pay, your seat is locked, which stops two people booking the same one. Staff get their own admin side.'],k:'Python, Flask, MySQL, Stripe',u:GH+'railway-mgmt'},
  firemaze:{t:'Fire in the Maze',s:'The course project that inspired this site.',b:['A runner has to escape a maze while fire spreads through it.','Both use breadth-first search, which explores a maze one step at a time in every direction. The fire uses it to spread, and the runner uses it to find a way out.'],k:'Python, Streamlit, NumPy',u:GH+'fire_maze'}
};
const STORY={
  about:{t:'About me',s:"I'm Faraz, a computer science student who likes building things people can actually use.",items:[
    {h:'What I do',p:"I'm studying at NIT Delhi and graduate in 2028. I build full-stack apps, AI agents, trading tools and security projects, and I like systems that keep working when something goes wrong."},
    {h:"Where I'm from",p:'I grew up in Riyadh, Saudi Arabia, and moved to India for college. I speak English, Hindi and Urdu.'},
    {h:'Outside of code',p:"I'm on the executive team of our Cultural Club, where I help plan and run campus events."}]},
  experience:{t:'Experience',s:"Where I've worked, and what I did there.",items:[
    {h:'Giti Jewels',d:'Freelance full-stack developer, Jun to Jul 2026',p:'Built the mobile app that replaced pen and paper at their pop-up stalls, plus a system for staff attendance and leave.'},
    {h:'Skillfied Mentor',d:'Cybersecurity intern, Jan to Mar 2026',p:'Practised finding weak points in systems and fixing them, through labs in Linux, network security and system hardening.'},
    {h:'Cultural Club, NIT Delhi',d:'Executive member, Aug 2024 to now',p:'Help plan and run large campus events, coordinating the student teams who handle the stage and logistics.'}]},
  education:{t:'Education',s:"Where I've studied.",items:[
    {h:'NIT Delhi',d:'B.Tech in Computer Science, 2024 to 2028',p:'National Institute of Technology, Delhi. Courses include data structures and algorithms, databases and machine learning.'},
    {h:'New Middle East International School, Riyadh',d:'2010 to 2024',p:'Scored 93.8% in Class 12, the final school exams. Hosted school events for audiences of 200+.'}]},
  skills:{t:'Skills',s:'The tools I use, and what I use them for.',items:[
    {h:'Languages',p:'Python, JavaScript, SQL, C, C++'},{h:'Websites and apps',p:'React, Next.js, FastAPI, Flask, Node.js, Tailwind CSS'},{h:'Machine learning',p:'TensorFlow, scikit-learn, OpenCV, MediaPipe'},{h:'Storing data',p:'PostgreSQL, MySQL, SQLite, MongoDB, Supabase'},{h:'Running and automating',p:'Docker, Git, Linux, n8n, Hyperledger Fabric'}]}
};

const $=s=>document.querySelector(s),WORK=Object.keys(PROJECTS),KEYS=[...WORK,...Object.keys(STORY)],get=k=>PROJECTS[k]||STORY[k];
const el=(t,p={},...c)=>{const e=Object.assign(document.createElement(t),p);e.append(...c.filter(Boolean));return e};
const anchor=(t,href,className='')=>el('a',{href,textContent:t,className});
const links=()=>el('div',{className:'links'},el('span',{className:'mail'},anchor(MAIL,'mailto:'+MAIL),el('button',{className:'copy',type:'button',textContent:'Copy',onclick:e=>copyMail(e.currentTarget)})),anchor('GitHub',GH.slice(0,-1)),anchor('LinkedIn','https://www.linkedin.com/in/farazsahmad/'),anchor('Résumé (PDF)',encodeURI(RESUME)));
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(a)track(a.href.startsWith('mailto')?'click-email':a.href.includes('.pdf')?'click-resume':'click-'+new URL(a.href,location).hostname)});
const items=k=>{const line=k==='experience'||k==='education';return el('div',{className:line?'items timeline':'items'},...(line?[...STORY[k].items].reverse():STORY[k].items).map(i=>el('div',{},el('h3',{textContent:i.h}),i.d&&el('p',{className:'when',textContent:i.d}),el('p',{textContent:i.p}))))};
const facts=k=>el('ul',{},...PROJECTS[k].b.map(x=>el('li',{textContent:x})));
const demo=k=>PROJECTS[k].d?anchor('Try the demo',PROJECTS[k].d,'btn'):null;
const code=k=>PROJECTS[k].u?anchor(PROJECTS[k].l||'View the code',PROJECTS[k].u,'btn'):null;

// ---- skills: logo tiles that show which projects use them ----
// name: [logo on simple-icons, brand colour]
const SKILL={Python:['python','#3776ab'],JavaScript:['javascript','#f7df1e'],SQL:['','#e38c00'],C:['c','#a8b9cc'],'C++':['cplusplus','#2b7fd4'],React:['react','#61dafb'],'Next.js':['nextdotjs','#e9edf4'],FastAPI:['fastapi','#05a58f'],Flask:['flask','#e9edf4'],'Node.js':['nodedotjs','#5fa04e'],'Tailwind CSS':['tailwindcss','#06b6d4'],
  TensorFlow:['tensorflow','#ff6f00'],'scikit-learn':['scikitlearn','#f7931e'],OpenCV:['opencv','#7a5cff'],MediaPipe:['mediapipe','#00b2c9'],PostgreSQL:['postgresql','#4f7ff0'],MySQL:['mysql','#4f8fc0'],SQLite:['sqlite','#3b9be0'],MongoDB:['mongodb','#47a248'],Supabase:['supabase','#3fcf8e'],Docker:['docker','#2496ed'],Git:['git','#f05032'],Linux:['linux','#fcc624'],n8n:['n8n','#ea4b71'],'Hyperledger Fabric':['','#8fa3c7']};
const badges=()=>el('div',{className:'items skills'},...STORY.skills.items.map(g=>el('div',{},el('h3',{textContent:g.h}),el('div',{className:'tiles'},...g.p.split(', ').map(n=>{
  const[logo,c]=SKILL[n]||['','#8fa3c7'],icon=logo&&el('i'),b=el('span',{className:'tile'},icon,n);b.style.setProperty('--c',c);if(icon)icon.style.setProperty('--m',`url(https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/${logo}.svg)`);return b})))));

// ---- one small drawing per project: draw(g, width, height, seconds) ----
const BLUE='#7480ff',FIRE='#ff7a2b',INK='#e9edf4',LOW='#3a4458',rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5;return x-Math.floor(x)};
let tiny; // the little maze, worked out once
const cl=v=>Math.max(0,Math.min(1,v)),ease=v=>(v=cl(v),v*v*(3-2*v));
// blocks seen from above at an angle: x runs along the scene, y comes towards us, z is up
function iso(g,u,x0,y0){
  const at=(x,y,z)=>[x0+(x*.97+y*.4)*u,y0+(y*.64-x*.14-z*.92)*u],path=(p,c)=>{g.beginPath();p.forEach((v,k)=>g[k?'lineTo':'moveTo'](...at(...v)));if(c)g.closePath()};
  const poly=(c,...p)=>{path(p,1);g.fillStyle=c;g.fill()},side=(c,d,...p)=>{poly(c,...p);if(d)poly(`rgba(5,6,9,${d})`,...p)};
  return{at,poly,side,line:(c,...p)=>{path(p);g.strokeStyle=c;g.stroke()},ball:(x,y,z,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(...at(x,y,z),r*u,0,7);g.fill()},
    box(x,y,z,a,b,c,col){side(col,.42,[x,y,z],[x,y+b,z],[x,y+b,z+c],[x,y,z+c]);side(col,.22,[x,y+b,z],[x+a,y+b,z],[x+a,y+b,z+c],[x,y+b,z+c]);side(col,0,[x,y,z+c],[x,y+b,z+c],[x+a,y+b,z+c],[x+a,y,z+c])}}}
// a head built from a few outlines, with the features pushed in and out of the front
let head;
function makeHead(){
  const mix=(T,y)=>{for(let i=1;i<T.length;i++)if(y<=T[i][0]){const[a,b]=T[i-1],[c,d]=T[i],k=(y-a)/(c-a),e=k*k*(3-2*k);return b+(d-b)*e}return 0};
  const wide=[[-1.2,0],[-1.12,.36],[-.92,.62],[-.55,.77],[-.1,.77],[.3,.71],[.6,.59],[.85,.42],[1.02,.24],[1.1,0]],front=[[-1.2,0],[-1.12,.38],[-.92,.62],[-.55,.78],[-.1,.76],[.3,.76],[.6,.76],[.85,.72],[1.02,.52],[1.1,0]],back=[[-1.2,0],[-1.12,.4],[-.92,.7],[-.55,.92],[-.1,.9],[.3,.66],[.6,.4],[.85,.2],[1.02,.1],[1.1,0]];
  const bump=(x,y,X,Y,a,b,k)=>k*Math.exp(-(((x-X)/a)**2)-((y-Y)/b)**2),both=(x,y,X,...r)=>bump(x,y,X,...r)+bump(x,y,-X,...r);
  const face=(x,y)=>bump(x,y,0,.17,.13,.13,.27)+bump(x,y,0,-.05,.085,.24,.15)+both(x,y,.11,.21,.07,.06,.07)+both(x,y,.31,-.14,.17,.1,-.15)+both(x,y,.31,-.13,.09,.05,.06)+both(x,y,.29,-.34,.2,.07,.07)+both(x,y,.45,.16,.16,.16,.06)+bump(x,y,0,.47,.2,.045,.075)+bump(x,y,0,.535,.22,.02,-.06)+bump(x,y,0,.6,.17,.05,.075)+bump(x,y,0,.72,.2,.05,-.04)+bump(x,y,0,.92,.2,.12,.08);
  const A=36,V=34,pts=[],faces=[],spot=(x,y)=>{const W=mix(wide,y)||1;return[x,y,mix(front,y)*Math.sqrt(Math.max(0,1-(x/W)**2))**.8+face(x,y)]};
  for(let j=0;j<=V;j++){const y=-1.2+2.3*j/V;for(let i=0;i<A;i++){const s=i/A*2-1,a=Math.PI*Math.sign(s)*Math.abs(s)**1.45,x=mix(wide,y)*Math.sin(a),c=Math.cos(a);pts.push([x,y,c>0?mix(front,y)*c**.8+face(x,y)*Math.min(1,c*2):mix(back,y)*c])}}
  for(let j=0;j<V;j++)for(let i=0;i<A;i++){const n=(i+1)%A,I=[j*A+i,j*A+n,(j+1)*A+n,(j+1)*A+i],[a,b,c,d]=I.map(k=>pts[k]),u=c.map((v,k)=>v-a[k]),v=d.map((w,k)=>w-b[k]),N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...N)||1,y=(a[1]+c[1])/2,x=(a[0]+c[0])/2,z=(a[2]+c[2])/2;
    faces.push({i:I,n:N.map(k=>k/l),y,dark:z>.4&&(Math.abs(y-.535)<.03&&Math.abs(x)<.23||Math.abs(y+.33)<.035&&Math.abs(Math.abs(x)-.3)<.15)||y<-.62-.25*Math.max(0,.6-Math.abs(x))||z<-.05&&y<.45})}
  return{pts,faces,eyes:[spot(-.3,-.13),spot(.3,-.13)]}}
// the skill blocks at the top of the page: they drop in, stack up, and light when tapped
const PILE=[[0,['Python','JavaScript','SQL']],[.8,['FastAPI','React','Flask']],[-.1,['TensorFlow','OpenCV','MediaPipe']],[3.1,['Supabase','n8n']]],pile={over:'',t0:0,hit:[],tap:{}};
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)); // brand colour, darkened enough for white text
// the way out, at the bottom of the page: the fire follows your scroll and the cube runs ahead of it
const FONT={A:'01110,10001,10001,11111,10001,10001,10001',B:'11110,10001,10001,11110,10001,10001,11110',C:'01111,10000,10000,10000,10000,10000,01111',D:'11110,10001,10001,10001,10001,10001,11110',E:'11111,10000,10000,11110,10000,10000,11111',G:'01111,10000,10000,10011,10001,10001,01111',H:'10001,10001,10001,11111,10001,10001,10001',I:'11111,00100,00100,00100,00100,00100,11111',J:'00111,00010,00010,00010,00010,10010,01100',K:'10001,10010,10100,11000,10100,10010,10001',L:'10000,10000,10000,10000,10000,10000,11111',M:'10001,11011,10101,10101,10001,10001,10001',N:'10001,11001,10101,10011,10001,10001,10001',O:'01110,10001,10001,10001,10001,10001,01110',P:'11110,10001,10001,11110,10000,10000,10000',Q:'01110,10001,10001,10001,10101,10010,01101',S:'01111,10000,10000,01110,00001,00001,11110',T:'11111,00100,00100,00100,00100,00100,00100',U:'10001,10001,10001,10001,10001,10001,01110',V:'10001,10001,10001,10001,10001,01010,00100',W:'10001,10001,10001,10101,10101,10101,01010',X:'10001,10001,01010,00100,01010,10001,10001',Y:'10001,10001,01010,00100,00100,00100,00100','4':'10001,10001,10001,11111,00001,00001,00001','0':'01110,10001,10011,10101,11001,10001,01110',F:'11111,10000,10000,11110,10000,10000,10000',A:'01110,10001,10001,11111,10001,10001,10001',R:'11110,10001,10001,11110,10100,10010,10001',Z:'11111,00001,00010,00100,01000,10000,11111'};
const spell=word=>{const L=[...word].flatMap((ch,k)=>FONT[ch].split(',').flatMap((row,y)=>[...row].flatMap((v,x)=>v==='1'?[{k,x:k*6+x,z:6-y}]:[]))).sort((a,b)=>b.x-a.x||a.z-b.z);return{L,solid:new Set(L.map(b=>b.x+','+b.z)),E:word.length*6}};
const wayOut={word:'FARAZ',rate:5,p:0,to:1,flare:[0,0,0,0,0],last:0,at:null};
const blend=(a,b,k)=>`rgb(${a.map((v,i)=>v+(b[i]-v)*k|0)})`;
function padlock(g,a,b,s){g.strokeStyle=INK;g.lineWidth=Math.max(1.5,s*.33);g.beginPath();g.arc(a,b-s*.55,s*.55,Math.PI,0);g.lineTo(a+s*.55,b);g.moveTo(a-s*.55,b-s*.55);g.lineTo(a-s*.55,b);g.stroke();g.fillStyle=INK;g.fillRect(a-s,b-s*.1,s*2,s*1.35);g.fillStyle=FIRE;g.fillRect(a-s*.16,b+s*.3,s*.32,s*.55)}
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
  attendance(g,w,h,t){ // a real head turns and has depth; a photo on a phone turns and stays flat, so it is rejected
    const M=head??=makeHead(),q=t%12,fake=q>6,p=q%6,R=h*.35,cx=w*.4,cy=h*.5,yaw=Math.sin(p*1.05-.5)*.75,scan=-1.3+cl((p-.7)/2)*2.7,done=p>2.8,tone=done?(fake?FIRE:BLUE):BLUE,C=Math.cos(yaw),Sn=Math.sin(yaw);
    g.globalAlpha=Math.min(1,p*3,(6-p)*3);
    const put=(x,y,z)=>{const X=x*C+z*Sn,Z=z*C-x*Sn,k=5.5/(5.5-Z);return[cx+X*k*R,cy+y*k*R,Z]},rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),lit=rgb(tone),raw=[126,140,168];
    const quad=(p,c)=>{const X=(p[0][0]+p[2][0])/2,Y=(p[0][1]+p[2][1])/2,m=v=>v>0?.4:-.4;g.fillStyle=c;g.beginPath();for(let i=0;i<4;i++)g[i?'lineTo':'moveTo'](p[i][0]+m(p[i][0]-X),p[i][1]+m(p[i][1]-Y));g.fill()}; // a touch oversized, so no gaps show
    if(fake){const W=.98,H=1.27,e=Sn>0?-W:W;quad([put(e,-H,0),put(e,H,0),put(e,H,-.16),put(e,-H,-.16)],'#5b6a85');quad([put(-W,-H,0),put(W,-H,0),put(W,H,0),put(-W,H,0)],'#34466b');quad([put(-W+.08,-H+.12,0),put(W-.08,-H+.12,0),put(W-.08,H-.12,0),put(-W+.08,H-.12,0)],'#0c1322')}
    const flat=v=>put(v[0]*.95,v[1]*.95,.001),P=M.pts.map(v=>fake?flat(v):put(...v)),F=[];
    for(const f of M.faces){const a=P[f.i[0]],b=P[f.i[1]],c=P[f.i[2]],d=P[f.i[3]];
      if(fake?f.n[2]<.05:(c[0]-a[0])*(d[1]-b[1])-(c[1]-a[1])*(d[0]-b[0])<=0)continue;F.push([a[2]+b[2]+c[2]+d[2],[a,b,c,d],f])}
    if(!fake)F.sort((a,b)=>a[0]-b[0]);
    for(const[,pts,f]of F){const n=f.n,nx=fake?n[0]:n[0]*C+n[2]*Sn,nz=fake?n[2]:n[2]*C-n[0]*Sn,b=.16+.84*Math.max(0,nx*-.4+n[1]*-.42+nz*.81)**1.25,c=f.y<scan?lit:raw,m=f.dark?.45:1;quad(pts,`rgb(${c.map(v=>v*b*m|0)})`)}
    for(const e of M.eyes){const v=fake?flat(e):put(...e),r=R*.052;if(!fake&&Math.abs(yaw+e[0]*1.1)>1.1)continue;g.fillStyle='#eef4ff';g.beginPath();g.ellipse(v[0],v[1],r*1.75*C,r,0,0,7);g.fill();g.fillStyle='#0b1020';g.beginPath();g.ellipse(v[0],v[1],r*.8*C,r*.85,0,0,7);g.fill()}
    g.lineWidth=2;const b=R*1.5,k=R*.3;g.strokeStyle=done?tone:INK;for(const[X,Y]of[[1,1],[1,-1],[-1,1],[-1,-1]]){const x=cx+X*b*.86,y=cy+Y*b*.92;g.beginPath();g.moveTo(x,y-Y*k);g.lineTo(x,y);g.lineTo(x-X*k,y);g.stroke()}
    if(p>.7&&!done){g.fillStyle=BLUE;g.shadowColor=BLUE;g.shadowBlur=14;g.fillRect(cx-b*.86,cy+scan*R,b*1.72,2);g.shadowBlur=0}
    if(done){g.fillStyle=tone;const x=cx+b*.86+R*.22,f=Math.max(13,Math.min(24,w*.042));g.font=`700 ${f}px Anybody,sans-serif`;g.fillText(fake?'Photo':'Real face',x,cy-2);g.fillStyle='#aab3c2';g.font=`400 ${f*.72}px Anybody,sans-serif`;g.fillText(fake?'Flat, rejected':'Marked present',x,cy+f*.95)}
    g.globalAlpha=1},
  credgraph(g,w,h,t){ // a virus gets into the one weak login, and the infection spreads to every account it can reset
    const q=t%8,N=[[.5,.5]],E=[],RED='#ff4d5e',red=[255,77,94],T=1.7,back=ease((q-6.5)/.9);
    for(let i=0;i<4;i++){N.push([.5+.2*Math.cos(i*1.571+.5),.5+.24*Math.sin(i*1.571+.5)]);E.push([0,i+1])}
    for(let i=0;i<12;i++){const v=i*.5236+.02;N.push([.5+.42*Math.cos(v),.5+.42*Math.sin(v)]);E.push([1+(i/3|0),5+i])}
    const due=i=>T+(i?i<5?.45+i*.12:1.15+(i-5)*.09:0),at=i=>[N[i][0]*w+Math.sin(t+i)*3,N[i][1]*h+Math.cos(t*.8+i)*3];
    for(const[x,y]of E){const[a,b]=at(x),[c,d]=at(y),k=cl((q-due(x))/(due(y)-due(x)));g.strokeStyle=LOW;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke();
      if(k>0&&back<1){g.globalAlpha=1-back;g.strokeStyle=RED;g.lineWidth=2.2;g.beginPath();g.moveTo(a,b);g.lineTo(a+(c-a)*k,b+(d-b)*k);g.stroke();g.lineWidth=1.5;g.globalAlpha=1}}
    N.forEach((_,i)=>{const s=q-due(i),k=s>0?1-back:0,base=hex(i?i<5?BLUE:INK:INK),R=(i?i<5?7:5:12)*(1+.6*Math.max(0,1-s/.35)*(s>0)),[a,b]=at(i);
      if(k>.5){g.fillStyle=`rgba(${red},.18)`;g.beginPath();g.arc(a,b,R*2.2,0,7);g.fill()}g.fillStyle=blend(base,red,k);g.beginPath();g.arc(a,b,R,0,7);g.fill()});
    if(q<T){const v=ease(q/T),[hx,hy]=at(0),x=-.08*w+(hx+.08*w)*v,y=.12*h+(hy-.12*h)*v+Math.sin(q*7)*h*.04*(1-v),r=Math.max(6,Math.min(w,h)*.035);   // the virus
      g.save();g.translate(x,y);g.rotate(t*2.5);g.strokeStyle=g.fillStyle=RED;g.lineWidth=2;for(let k=0;k<8;k++){const a=k*.785;g.beginPath();g.moveTo(Math.cos(a)*r,Math.sin(a)*r);g.lineTo(Math.cos(a)*r*1.6,Math.sin(a)*r*1.6);g.stroke();g.beginPath();g.arc(Math.cos(a)*r*1.7,Math.sin(a)*r*1.7,r*.22,0,7);g.fill()}
      g.shadowColor=RED;g.shadowBlur=r*1.5;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.restore();g.lineWidth=1.5}
    else if(q<T+.8){const[a,b]=at(0),v=(q-T)/.8;g.strokeStyle=RED;g.globalAlpha=1-v;g.lineWidth=3;g.beginPath();g.arc(a,b,12+v*Math.min(w,h)*.45,0,7);g.stroke();g.lineWidth=1.5;g.globalAlpha=1}   // impact
    if(q>3.5&&back<1){const f=Math.max(12,Math.min(17,w*.034)),m='One weak login, 16 accounts lost';g.globalAlpha=Math.min(1,(q-3.5)*3)*(1-back);g.font=`700 ${f}px Anybody,sans-serif`;g.textAlign='center';const tw=g.measureText(m).width;
      g.fillStyle='rgba(5,6,9,.85)';g.fillRect(w/2-tw/2-10,h-f*1.9,tw+20,f*1.6);g.fillStyle=RED;g.fillText(m,w/2,h-f*.75);g.textAlign='left';g.globalAlpha=1}},
  giti(g,w,h,t){ // pop-up stall: scan the tag, tap to pay, and the invoice flies to the customer's phone
    const q=t%9.5,u=Math.min(w/20.4,h/10.9),{at,poly,box,line}=iso(g,u,(w-19.8*u)/2,h/2+1.95*u),end=1-ease((q-8.7)/.6);
    poly('#0d121c',[-.6,-.6,0],[-.6,5.5,0],[17.6,5.5,0],[17.6,-.6,0]);
    const gem=(x,y,z,c)=>{box(x,y,z,.95,.95,.55,'#34466b');const[a,b]=at(x+.48,y+.48,z+1.15),s=u*.42;g.fillStyle=c;g.beginPath();g.moveTo(a-s,b-s*.3);g.lineTo(a-s*.5,b-s*.8);g.lineTo(a+s*.5,b-s*.8);g.lineTo(a+s,b-s*.3);g.lineTo(a,b+s*.8);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.moveTo(a-s*.4,b-s*.3);g.lineTo(a+s*.4,b-s*.3);g.lineTo(a,b+s*.8);g.fill()};
    // back wall and shelf; one piece leaves the shelf to be sold
    box(.2,0,0,.3,.3,6,'#4a5f8c');box(9.6,0,0,.3,.3,6,'#4a5f8c');poly('#141a26',[.5,.2,.2],[9.6,.2,.2],[9.6,.2,5.2],[.5,.2,5.2]);box(.7,.2,1.75,8.8,1.1,.2,'#22304a');
    const m=ease(q/.9),sold=q<8.7;for(let k=0;k<5;k++)if(k!==2||q>9.1)gem(1+k*1.75,.25,1.95,k%2?FIRE:BLUE);
    for(const x of[.2,9.6])box(x,2.2,0,.3,.3,5.6,'#4a5f8c');box(.4,2.7,0,9.4,2,1.7,'#2c3d5e');poly(FIRE,[.4,4.7,1.25],[9.8,4.7,1.25],[9.8,4.7,1.5],[.4,4.7,1.5]);
    if(sold){g.globalAlpha=end;gem(4.5-m*.6,.25+m*2.95,1.95-m*.25+Math.sin(m*3.14)*.9,BLUE);
      if(q>1&&q<2.5){const v=Math.abs(Math.sin((q-1)*2.1)),z=1.7+v*1.6;poly('rgba(116,128,255,.28)',[3.3,2.8,z],[3.3,4.6,z],[5.6,4.6,z],[5.6,2.8,z]);line(BLUE,[3.3,4.6,z],[5.6,4.6,z])}g.globalAlpha=1}          // scan
    box(6.9,3.3,1.7,1.1,.9,.35,'#5b6a85');poly(q>3.4&&q<8.7?FIRE:BLUE,[7.05,3.45,2.06],[7.05,4.05,2.06],[7.85,4.05,2.06],[7.85,3.45,2.06]);             // card reader
    if(q>2.5&&q<4.3){const v=ease((q-2.5)/.8)-ease((q-3.6)/.6);g.globalAlpha=v;box(6.8+(1-v)*2.5,3.35,2.25+(1-v)*2,1.4,.85,.08,INK);g.globalAlpha=1;const z=(q-3.35)/.6;if(z>0&&z<1){const[a,b]=at(7.4,3.8,2.2);g.globalAlpha=1-z;g.strokeStyle=FIRE;g.beginPath();g.arc(a,b,u*(.5+z*1.8),0,7);g.stroke();g.globalAlpha=1}}
    for(let k=0;k<8;k++){const a=k*1.29-.1,b=a+1.29,c=k%2?INK:FIRE,hem=[[a,2.8,5.6],[b,2.8,5.6],[b,2.8,5.2],[(a+b)/2,2.8,5],[a,2.8,5.2]];poly(c,[a,-.2,6.4],[b,-.2,6.4],[b,2.8,5.6],[a,2.8,5.6]);poly(c,...hem);poly('rgba(5,6,9,.25)',...hem)} // awning
    // the customer's phone
    const P=12.9,F=3.1,got=q>5.7&&sold,on=(x,z,a,c,col)=>poly(col,[P+x,F,z],[P+x+a,F,z],[P+x+a,F,z+c],[P+x,F,z+c]);box(P,F-.45,.15,3.9,.45,7,'#5b6a85');on(.2,.4,3.5,6.5,'#0c1322');on(.2,6.2,3.5,.7,'#22304a');on(.45,4.9,2,.75,LOW);
    if(got){const v=ease((q-5.7)/.35);g.globalAlpha=v*end;const z=2.2-(1-v)*.8;on(1.05,z,2.4,2.3,BLUE);on(1.3,z+1.6,1.4,.25,'#0c1322');on(1.3,z+1.1,1.9,.18,'#2f3a8f');on(1.3,z+.75,1.6,.18,'#2f3a8f');on(2.5,z+.2,.75,.3,FIRE);g.globalAlpha=1}
    if(q>4.2&&q<5.75){const v=ease((q-4.2)/1.5),x=7+v*7.2,y=3.6-v*.4,z=2.2+v*1+Math.sin(v*3.14)*2.6;poly(INK,[x,y,z],[x+1.2,y,z+.1],[x+1.2,y,z+1.7],[x,y,z+1.6]);for(const k of[.45,.8,1.15])line('#7f90b0',[x+.2,y,z+k],[x+1,y,z+k+.07])}},   // invoice
  malguard(g,w,h,t){ // files ride a belt through a scanner; infected ones are pushed off into a locked cage
    const u=Math.min(w/21.2,h/10),{at,poly,box,line}=iso(g,u,(w-20.9*u)/2,h/2+.6*u),D=3.1,V=1.9,go=t*V,n=Math.floor(go/D),Z=1.3,bad=k=>((k%5)+5)%5===2;
    poly('#0d121c',[-.4,-.4,0],[-.4,8,0],[18.4,8,0],[18.4,-.4,0]);
    for(const x of[1,6,11.5,16.5])for(const y of[.9,3])box(x,y,0,.35,.35,Z-.3,'#34466b');box(0,.8,Z-.35,18,2.7,.35,'#2c3d5e');for(let x=(go%1.2);x<18;x+=1.2)line('#141a26',[x,.8,Z],[x,3.5,Z]);
    const doc=(x,y,z,c,a=1)=>{if(a<=0)return;g.globalAlpha=a;box(x,y,z,1.5,.28,2,c);for(const k of[.5,.95,1.4])line('rgba(5,6,9,.55)',[x+.28,y+.28,z+k],[x+(k>1?.9:1.22),y+.28,z+k]);g.globalAlpha=1};
    const S=6.6,O=11.6,seen=[];let caught=0;                                                                 // scanner at S, infected files leave at O
    for(let k=n+1;k>n-8;k--){const x=go-k*D-1.6;if(x>17.8||x<-1.6)continue;seen.push([x,k])}
    seen.sort((a,b)=>b[0]-a[0]);const edge=x=>Math.min(cl((x+1.4)/1.2),cl((17-x)/1.2)),color=(x,k)=>x<S+.4?'#8794ad':bad(k)?FIRE:BLUE;
    for(const[x,k]of seen)if(x>=S+1&&!(bad(k)&&x>O))doc(x,2,Z,color(x,k),edge(x));
    box(S,.2,0,1.3,.5,4.3,'#4a5f8c');for(const[x,k]of seen)if(x<S+1)doc(x,2,Z,color(x,k),edge(x));
    const hit=seen.some(([x,k])=>bad(k)&&x>S+.4&&x<S+3.4);poly(hit?'rgba(255,122,43,.35)':'rgba(116,128,255,.28)',[S+.65,.7,Z],[S+.65,3.6,Z],[S+.65,3.6,4.3],[S+.65,.7,4.3]);
    box(S,3.6,0,1.3,.5,4.3,'#4a5f8c');box(S-.15,.1,4.3,1.6,4.1,.6,'#5b7099');box(S+.4,2,4.9,.5,.5,.4,hit&&t*6%2<1?FIRE:hit?INK:BLUE);
    // cage
    const cx=11.2,cy=5,cw=4.6,cd=2.4,ch=2.7;poly('#141a26',[cx,cy,.02],[cx,cy+cd,.02],[cx+cw,cy+cd,.02],[cx+cw,cy,.02]);for(let k=0;k<=6;k++)line('#4a5670',[cx+k*cw/6,cy,0],[cx+k*cw/6,cy,ch]);
    const last=5*Math.floor((n-2)/5)+2;for(const k of[last-5,last,last+5]){const x=go-k*D-1.6,d=(x-O)/V;if(d<=0)continue;const v=cl(d/.8);if(d>D*5/V+.5)continue;doc(O+v*1.1,2+v*4,Z*(1-v*v)+Math.sin(v*3.14)*1.3,FIRE,1-cl((d-D*5/V+.1)/.5))}
    for(let k=0;k<=3;k++)line('#8794ad',[cx,cy+k*cd/3,0],[cx,cy+k*cd/3,ch]);for(let k=0;k<=6;k++)line('#aab6cc',[cx+k*cw/6,cy+cd,0],[cx+k*cw/6,cy+cd,ch]);
    for(const z of[0,ch])line('#aab6cc',[cx,cy,z],[cx,cy+cd,z],[cx+cw,cy+cd,z],[cx+cw,cy,z],[cx,cy,z]);padlock(g,...at(cx+cw-1.1,cy+cd,1.5),u*.5)},
  railway(g,w,h,t){ // a train stops, its roof lifts off and it fills up; two people want one seat, it locks for the first, the second is moved
    const q=t%12,u=Math.min(w/23.8,h/9.6),x0=(w-23.4*u)/2,y0=h/2+1.1*u;
    const go=-((1-cl(q/1.7))**3)*32+Math.max(0,q-9)**2*9,up=ease((q-1.9)/.8)-ease((q-8.1)/.8);  // where the train is; how far the roof is off
    const{at,poly,box,ball,line}=iso(g,u,x0,y0);
    for(let x=-6;x<32;x+=1.1)line('#232a37',[x,.3,-.5],[x,4.7,-.5]);for(const y of[1,4])line('#4a5670',[-8,y,-.45],[34,y,-.45]);  // track
    const L=15,F=.35,H=2.3,G=go,alpha=(a,f)=>{if(a>.01){g.save();g.globalAlpha=a;f();g.restore()}};
    const wheels=xs=>{for(const v of xs){const[X,Y]=at(G+v,5,-.02),a=G/.48;g.fillStyle='#0c1018';g.strokeStyle='#8794ad';g.beginPath();g.arc(X,Y,u*.46,0,7);g.fill();g.moveTo(X-Math.cos(a)*u*.46,Y-Math.sin(a)*u*.46);g.lineTo(X+Math.cos(a)*u*.46,Y+Math.sin(a)*u*.46);g.stroke()}};
    // engine: a block with a sloping nose
    const e=G+L+.5,b=at(e+6.4,2.5,.9),b2=at(e+14,2.5,.9),gl=g.createLinearGradient(...b,...b2);gl.addColorStop(0,'rgba(255,227,184,.4)');gl.addColorStop(1,'rgba(255,227,184,0)');poly(gl,[e+6.4,2.2,1],[e+14,-1.5,.2],[e+14,6.5,.2],[e+6.4,3.2,.8]);
    box(e,0,F,3.4,5,2.5,'#2c3d5e');poly('#3a5079',[e+3.4,0,F+2.5],[e+3.4,5,F+2.5],[e+6.6,4.2,F+.9],[e+6.6,.8,F+.9]);poly('#22304a',[e+3.4,5,F],[e+6.6,4.2,F],[e+6.6,4.2,F+.9],[e+3.4,5,F+2.5]);
    poly(BLUE,[e+3.7,.8,F+2.35],[e+3.7,4.2,F+2.35],[e+5.1,3.9,F+1.65],[e+5.1,1.1,F+1.65]);poly(BLUE,[e+1.9,5,F+1.3],[e+3.3,5,F+1.3],[e+3.3,5,F+2.1],[e+1.9,5,F+2.1]);poly(FIRE,[e,5,F+.55],[e+3.4,5,F+.55],[e+6.6,4.2,F+.3],[e+6.6,4.2,F+.55],[e+3.4,5,F+.85],[e,5,F+.85]);
    wheels([L+1.5,L+2.7,L+5.2]);box(G+L,2,F,.5,1,.3,'#5b6a85');
    // coach: floor and far wall, then seats back to front with the people walking down the aisle between them
    box(G,0,F-.3,L,5,.3,'#1a2231');poly('#141a26',[G,0,F],[G+L,0,F],[G+L,0,F+H],[G,0,F+H]);for(let k=0;k<7;k++)poly('#22304a',[G+.8+k*2,0,F+1],[G+2.2+k*2,0,F+1],[G+2.2+k*2,0,F+1.9],[G+.8+k*2,0,F+1.9]);line('#5b6a85',[G,0,F+H],[G+L,0,F+H],[G+L,5,F+H]);
    const X=r=>.8+r*2.35,Y=[.2,1.15,3,3.95],A=[2,3],B=[4,1];
    const person=(x,y,z,c)=>{box(x,y,z,.5,.58,.75,c);ball(x+.25,y+.29,z+1.1,.32,c)};
    const seat=(r,k)=>{const n=r*4+k+7,a=r===A[0]&&k===A[1],m=r===B[0]&&k===B[1],mine=a&&q>5,moved=m&&q>6.9,s=2.7+rnd(n+3)*4.6,full=!a&&!m&&rnd(n+40)<.8,x=G+X(r),y=Y[k];
      const c=mine?FIRE:moved?INK:full&&q>s?'#7f90b0':BLUE;box(x+.12,y,F,.95,.82,.4,c);if(mine)person(x+.35,y+.1,F+.4,FIRE);else if(moved)person(x+.35,y+.1,F+.4,INK);else if(full)alpha(cl((q-s)*4),()=>person(x+.35,y+.1,F+.4+(1-ease((q-s)*3))*.8,'#7f90b0'));box(x,y,F,.18,.82,1,c)};
    const walk=(path,v)=>{let k=Math.min(path.length-2,Math.floor(cl(v)*(path.length-1)));const f=cl(v)*(path.length-1)-k,p=path[k],n=path[k+1];return[G+p[0]+(n[0]-p[0])*f,p[1]+(n[1]-p[1])*f]};
    const row=k=>{for(let r=5;r>=0;r--)seat(r,k)};row(0);row(1);
    if(q>3&&q<5){const[x,y]=walk([[.2,2.1],[X(A[0])*.5,2.1],[X(A[0])+1.1,2.1],[X(A[0])+1.1,3.2]],(q-3)/1.9);person(x,y,F+Math.abs(Math.sin(q*9))*.1,FIRE)}
    if(q>3.2&&q<6.9){const[x,y]=q<5.8?walk([[14.3,2.1],[X(A[0])+4,2.1],[X(A[0])+1.4,2.1]],(q-3.2)/1.9):walk([[X(A[0])+1.4,2.1],[X(B[0])+.35,2.1],[X(B[0])+.35,1.6]],(q-5.8)/1.1);person(x,y,F+(q<5.1||q>5.8?Math.abs(Math.sin(q*9))*.1:0),INK)}
    row(2);row(3);
    alpha(1-up,()=>{poly('#1f2a40',[G,5,F],[G+L,5,F],[G+L,5,F+H],[G,5,F+H]);poly('#141a26',[G,0,F],[G,5,F],[G,5,F+H],[G,0,F+H]);
      for(let k=0;k<7;k++)poly('rgba(116,128,255,.75)',[G+.8+k*2,5,F+1],[G+2.2+k*2,5,F+1],[G+2.2+k*2,5,F+1.9],[G+.8+k*2,5,F+1.9])});
    poly(FIRE,[G,5,F+.1],[G+L,5,F+.1],[G+L,5,F+.35],[G,5,F+.35]);wheels([1.5,2.8,12,13.3]);
    alpha((1-up)**1.5,()=>{box(G-.1,-.1,F+H+up*3,L+.2,5.2,.35,'#34466b');for(const v of[3,8,12])box(G+v,1.7,F+H+.35+up*3,1.4,1.6,.25,'#4a5f8c')});  // roof
    if(q>5&&up>.02)alpha(up,()=>{ // the padlock drops onto the seat that is taken
      const k=ease((q-5)/.35),[a,b]=at(G+X(A[0])+.55,Y[A[1]]+.35,F+2.5+(1-k)*2),s=u*.52;padlock(g,a,b,s);
      const z=cl((q-5.1)/.7);if(z<1){g.globalAlpha*=1-z;g.strokeStyle=FIRE;g.beginPath();g.arc(a,b+s*.5,s*(1+z*4),0,7);g.stroke()}})},
  blocks(g,w,h,t){
    const A=5.4,B=2.6,D=2.1,u=Math.min(w/19,h/13.4),x0=(w-18.4*u)/2,y0=h/2+4.3*u,{at,box}=iso(g,u,x0,y0),q=still?9:t-(pile.t0||=t)-.35,late=[];let n=0; // a tapped block hops out in front, so it is drawn last
   pile.hit=[];pile.u=u;
    g.textAlign='center';g.textBaseline='middle';
    PILE.forEach(([dx,row],z)=>{for(let k=row.length-1;k>=0;k--){const name=row[k],v=(q-n++*.09)/.55;if(v<0)continue;
      const tap=cl(1-(t-(pile.tap[name]??-9))/1.1),on=tap>0,over=name===pile.over,x=dx+k*(A+.25)+(rnd(n)-.5)*.3,y=(rnd(n+40)-.5)*.7,H=z*D+(v<1?(1-v*v)*15:Math.max(0,Math.sin((v-1)*7))*.35*Math.max(0,1.45-v))+Math.abs(Math.sin(tap*Math.PI*2))*tap*1.2+(over?.25:0),brand=hex(SKILL[name][1]),draw=()=>{
      if(on){const[a,b]=at(x+A/2,y+B,H+D/2),G=g.createRadialGradient(a,b,0,a,b,A*u);G.addColorStop(0,`rgba(${brand},${.6*tap})`);G.addColorStop(1,`rgba(${brand},0)`);g.fillStyle=G;g.fillRect(a-A*u,b-A*u,A*2*u,A*2*u)}
      box(x,y,H,A,B,D-.06,blend([26,32,50],brand,on?.9:over?.72:.5));
      const[a,b]=at(x,y+B,H);pile.hit.push([name,a,b]);g.save();g.transform(.97,-.14,0,.95,a,b-(D/2)*.92*u);g.fillStyle=INK;g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=u*.3;g.font=`750 ${u*1.05}px Anybody,sans-serif`;const m=g.measureText(name).width,f=Math.min(1,A*u*.86/m);g.scale(f,f);g.fillText(name,A*u/2/f,0);g.restore()};if(on)late.push(draw);else draw()}});late.forEach(d=>d());
    g.textAlign='left';g.textBaseline='alphabetic'},
  exit(g,w,h,t){
    const S=wayOut,dt=Math.min(.1,t-S.last);S.last=t;S.p=still?1:S.p+(S.to-S.p)*(1-Math.exp(-dt*S.rate));const{L:LETTERS,solid,E}=S.shape||=spell(S.word);
    const u=Math.min(w/(E+9.5),h/15.4),{at,poly,side,box,line}=iso(g,u,(w-(E+8.6)*u)/2+2*u,h/2+4.2*u),p=S.p,front=-4+p*(E+5),run=Math.min(E+3.6,-1+p*(E+7)),noise=(a,b)=>.5+.5*Math.sin(t*(5+a%3)+a*2.3+b*1.7);S.at={u,x0:(w-(E+8.6)*u)/2+2*u,y0:h/2+4.2*u};
    poly('#0a0e16',[-2,-1,0],[-2,4,0],[E+6.4,4,0],[E+6.4,-1,0]);
    const heat=(x,lead=3)=>cl((front-x)/lead),flame=(x,y,z,s,a)=>{g.globalAlpha=Math.min(1,a);box(x+.5-s/2,y+.5-s/2,z,s,s,s*(1+a),a>.75?'#ffd08a':FIRE);g.globalAlpha=1};
    for(let x=E;x>=-1;x--){const k=heat(x,2);if(k){g.globalAlpha=k*.3;poly(FIRE,[x,-1,0],[x,4,0],[x+1,4,0],[x+1,-1,0]);g.globalAlpha=1}}
    // the exit
    const glow=.75+.25*Math.sin(t*2.5);g.globalAlpha=.9;poly(BLUE,[E+2.4,1.2,.02],[E+2.4,3.6,.02],[E+4.8,3.6,.02],[E+4.8,1.2,.02]);g.globalAlpha=.13*glow;poly(BLUE,[E+2.4,2.4,0],[E+4.8,2.4,0],[E+4.8,2.4,7],[E+2.4,2.4,7]);g.globalAlpha=1;
    {const[a,b]=at(E+3.6,2.4,7.6);g.fillStyle=BLUE;g.textAlign='center';g.font=`750 ${Math.max(11,u*1.15)}px Anybody,sans-serif`;g.fillText('Exit',a,b);g.textAlign='left'}
    // the name
    const cold=[120,134,164],hot=[255,118,38],white=[255,214,150];S.flare=S.flare.map(v=>Math.max(0,v-dt*.4));
    for(const b of LETTERS){const f=S.flare[b.k],k=Math.min(1.5,heat(b.x)*(.34+.5*noise(b.x,b.z))*(1.1-b.z*.07)+f*(1+.4*noise(b.z,b.x))),c=k<1?blend(cold,hot,k):blend(hot,white,(k-1)*2),X=b.x,Z=b.z;
      side(c,.2,[X,1,Z],[X+1,1,Z],[X+1,1,Z+1],[X,1,Z+1]);if(!solid.has(X-1+','+Z))side(c,.45,[X,0,Z],[X,1,Z],[X,1,Z+1],[X,0,Z+1]);
      if(!solid.has(X+','+(Z+1))){poly(c,[X,0,Z+1],[X,1,Z+1],[X+1,1,Z+1],[X+1,0,Z+1]);if(k>.4)flame(X,0,Z+1,.35+.5*noise(X*3,Z),k*(.45+.5*noise(X,Z*2)))}}
    // fire on the path, and the cube ahead of it
    for(let x=E;x>=-1;x--){const k=heat(x,1.5)*(.35+.65*Math.exp(-(front-x)/7));if(k>.05)for(const y of[1.3,2.7]){const m=noise(x*1.7,y*3);if(m>.35)flame(x+rnd(x+y)*.4,y,0,.3+.55*m*k,k*(.4+.6*m))}}
    const hop=p<.985?Math.abs(Math.sin(run*1.6))*.5:Math.max(0,Math.sin(t*3))*.35;{const[a,b]=at(run,2.4,.6+hop),G=g.createRadialGradient(a,b,0,a,b,u*3.4);G.addColorStop(0,'rgba(206,210,255,.5)');G.addColorStop(1,'rgba(206,210,255,0)');g.fillStyle=G;g.fillRect(a-u*3.4,b-u*3.4,u*6.8,u*6.8)}box(run-.6,1.8,hop,1.2,1.2,1.2,'#ffffff');
    for(let j=0;j<34;j++){const life=(t*(.25+rnd(j)*.3)+rnd(j+9))%1,x=rnd(j+20)*E,k=Math.max(heat(x),S.flare[Math.min(S.flare.length-1,x/6|0)]);if(!k)continue;const[a,b]=at(x+Math.sin(t+j)*.6,1,2+life*8),z=Math.max(1.5,u*.16)*(1-life*.6);g.globalAlpha=(1-life)*k;g.fillStyle='#ffb26b';g.fillRect(a,b,z,z)}g.globalAlpha=1},
  land(g,w,h,t){ // a plot is listed, requested and approved; each step is chained as a block that cannot be changed
    const q=t%10.5,u=Math.min(w/21,h/10.4),{at,poly,box,line}=iso(g,u,(w-20.4*u)/2,h/2+.75*u),fade=Math.min(1,q*3,(10.5-q)*2.5);g.globalAlpha=fade;
    const STEP=[[1,'Listed',BLUE],[3.3,'Requested','#ffc861'],[5.6,'Approved','#7dffb0']],now=STEP.filter(s=>q>s[0]).at(-1);
    // the map: nine plots, the middle one for sale
    for(let a=2;a>=0;a--)for(let b=0;b<3;b++){const x=a*3.3,y=b*2.25,me=a===1&&b===1,lift=me?ease((q-.4)/.5)*.35:0;
      box(x,y,0,3,2,.25+lift,me&&now?blend([40,56,48],hex(now[2]),.55):['#1d3a2c','#21402f','#1a3328'][(a+b)%3]);
      if(!me&&(a+b)%2){box(x+.9,y+.5,.25,1.1,.9,.8,'#3b4f79');poly('#4a5f8c',[x+.9,y+.5,1.05],[x+.9,y+1.4,1.05],[x+1.45,y+1.4,1.45],[x+1.45,y+.5,1.45])}
      if(me){box(x+.9,y+.45,.25+lift,1.2,1,1,'#5b7099');const z=1.25+lift;poly('#7f90b0',[x+.9,y+.45,z],[x+.9,y+1.45,z],[x+1.5,y+1.45,z+.5],[x+1.5,y+.45,z+.5]);
        if(now){const[px,py]=at(x+1.5,y+1,2.9+lift+Math.sin(t*3)*.12),f=Math.max(12,u*.95);g.font=`750 ${f}px Anybody,sans-serif`;const m=g.measureText(now[1]).width;g.fillStyle='rgba(5,6,9,.85)';g.fillRect(px-m/2-8,py-f,m+16,f*1.45);g.fillStyle=now[2];g.textAlign='center';g.fillText(now[1],px,py);g.textAlign='left'}}}
    // the chain
    const X=11.6,cx=k=>X+k*2.45,bad=q>7.4&&q<9.3,hit=bad&&q>7.9;
    for(let k=0;k<3;k++){const[s,,c]=STEP[k],v=ease((q-s-.15)/.45);if(v<=0)continue;if(k)line(LOW,[cx(k-1)+1.6,1.3,1.2],[cx(k)+.1,1.3,1.2]);
      const sh=hit&&k===1?Math.sin(t*60)*.12:0;box(cx(k)+sh,.6,(1-v)*6,1.7,1.4,1.5,hit&&k===1?'#ff5a4a':blend([40,52,80],hex(c),.7));
      if(v>.9)padlock(g,...at(cx(k)+.85+sh,2,.95),Math.max(4,u*.28))}
    if(bad){const v=ease((q-7.4)/.5),[a,b]=at(cx(1)+.85,2,2.6),[sx,sy]=at(cx(1)+.85,3.2,6);g.strokeStyle='#ff5a4a';g.lineWidth=2;g.setLineDash([5,5]);g.beginPath();g.moveTo(sx,sy);g.lineTo(sx+(a-sx)*v,sy+(b-sy)*v);g.stroke();g.setLineDash([]);g.lineWidth=1.5;
      if(hit){const f=Math.max(12,u*.85);g.font=`750 ${f}px Anybody,sans-serif`;g.fillStyle='#ff8574';g.textAlign='center';g.fillText('Edit refused',sx,Math.max(f+2,sy-6));g.textAlign='left'}}
    g.globalAlpha=1},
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
document.documentElement.classList.toggle('still',still);
if(!still){document.body.classList.add('opening');setTimeout(()=>document.body.classList.remove('opening'),8000)} // never keep the intro hidden if the maze fails to load
const seen=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting?live.add(e.target):live.delete(e.target)));
function art(k){const c=el('canvas',{className:'art'});c.dataset.k=k;c.setAttribute('aria-hidden','true');seen.observe(c);return c}
function paintArt(now){
  const onPage=document.body.classList.contains('page');
  for(const c of live){if(!c.isConnected){live.delete(c);seen.unobserve(c);continue}
    if(!onPage&&c.closest('#page'))continue; // the page is built at load for search engines; only draw it while it's open
    if(c.parentNode.q>=1)continue; // hidden under the next project
    if(c.dataset.k==='attendance'&&!still&&(c.skip=!c.skip))continue; // the head is the heaviest drawing: every other frame is enough
    const w=c.clientWidth,h=c.clientHeight,D=Math.min(devicePixelRatio||1,2);if(c.width!==(w*D|0)||c.height!==(h*D|0)){c.width=w*D;c.height=h*D}
    const g=c.getContext('2d',{willReadFrequently:c.dataset.k==='attendance'});g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,w,h);g.lineWidth=1.5;ART[c.dataset.k](g,w,h,still?({railway:7.4,giti:6.6,credgraph:4.6,attendance:4,land:8.2}[c.dataset.k]||3.4):now/1000)}
  requestAnimationFrame(paintArt)}
requestAnimationFrame(paintArt);

// ---- the page for people who skip the game ----
// the name catches fire letter by letter
function ignited(t){let n=0;const h=el('h1',{},...t.split(' ').flatMap((w,j)=>[j?' ':'',el('span',{},...[...w].map(c=>{const i=el('i',{textContent:c});i.style.setProperty('--i',n++);return i}))]));h.setAttribute('aria-label',t);return h}
// the top bar names the section you are in, and in Projects which one; a change slides the old label out and the new one in
let shown='',whenWhere=0;
function where(pg){
  const now=performance.now();if(now-whenWhere<150){clearTimeout(where.t);where.t=setTimeout(()=>where(pg),160);return}whenWhere=now; // ponytail: checked at most every 150 ms, reading every section's position on each scroll event slowed scrolling
  const H=pg.clientHeight,s=[...$('#doc').children].filter(e=>e.getBoundingClientRect().top<H*.35).at(-1),bits=[];
  if(s&&s.tagName==='SECTION'){bits.push(s.querySelector('h2').textContent);const A=[...s.querySelectorAll('article')],i=A.findLastIndex(a=>a.getBoundingClientRect().top<H*.5),n=x=>String(x).padStart(2,'0');if(i>=0)bits.push(`${n(i+1)} / ${n(A.length)}`,A[i].querySelector('h3').textContent)}
  const key=bits.join('|');if(key===shown)return;shown=key;const box=$('#where');
  for(const old of box.children){old.className='out';setTimeout(()=>old.remove(),still?0:450)}
  $('#where').title=bits.length?'Jump to a section':'';
  if(bits.length)box.append(el('span',{className:'in'},el('b',{textContent:bits[0]}),bits[1]&&el('i',{textContent:bits[1]}),bits[2]&&el('em',{textContent:bits[2]})));
}
function jumpMenu(){
  const m=$('#jump');if(!m.hidden){m.hidden=true;return}
  const go=t=>()=>{m.hidden=true;$('#page').scrollTo({top:t.getBoundingClientRect().top+$('#page').scrollTop-90,behavior:still?'auto':'smooth'})};
  m.replaceChildren(...[...$('#doc').querySelectorAll('section')].flatMap(s=>[el('button',{textContent:s.querySelector('h2').textContent,onclick:go(s)}),
    ...[...s.querySelectorAll('article')].map(a=>el('button',{className:'sub',textContent:a.querySelector('h3').textContent,onclick:go(a)}))]));
  m.hidden=false;m.querySelector('button').focus();
}
addEventListener('pointerdown',e=>{const m=$('#jump');if(m&&!m.hidden&&!e.target.closest('#jump,#where'))m.hidden=true});
addEventListener('keydown',e=>{const m=$('#jump');if(e.key==='Escape'&&m&&!m.hidden){m.hidden=true;$('#where').focus()}});
// tells the CSS how far each thing has scrolled into view
function onScroll(){
  const pg0=$('#page');if(!pg0)return;if(pg0.clientHeight)where(pg0);if(still)return;const pg=$('#page'),H=pg.clientHeight,A=[...pg.querySelectorAll('article')],set=(e,k,v)=>e.style.setProperty(k,v.toFixed(3));
  const all=[...A,...pg.querySelectorAll('#doc h2,#doc .items>div')],end=pg.scrollTop+H>=pg.scrollHeight-4;
  // offsetTop ignores the moves the effects make themselves, so nothing jitters; sticky projects need the real position
  const base=pg.getBoundingClientRect().top,top=e=>e.tagName==='ARTICLE'?e.getBoundingClientRect().top-base:e.offsetTop+(e.offsetParent===pg?0:e.offsetParent.offsetTop)-pg.scrollTop;
  const P=all.map((e,i)=>end&&i>=A.length?1:Math.max(0,Math.min(1,(H*(i<A.length?1:.97)-top(e))/(H*(i<A.length?.8:.4)))));
  all.forEach((e,i)=>set(e,'--p',P[i]));A.forEach((e,i)=>set(e,'--q',e.q=i+1<A.length?P[i+1]:0));
  set(pg,'--y',pg.scrollTop/Math.max(1,pg.scrollHeight-H));
  const c=pg.querySelector('.way .art');if(c){const y=c.getBoundingClientRect().top-base,left=pg.scrollHeight-H-pg.scrollTop,from=H*.85;wayOut.to=left<4?1:cl((from-y)/Math.max(1,from-(y-left)))}
}
$('#page')?.addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);
// scroll to a project; they are sticky, so measure where they sit without that
function pileUp(){
  const c=art('blocks'),hit=e=>{const u=pile.u;return pile.hit.findLast(([,a,b])=>{const X=(e.offsetX-a)/(.97*u),Z=-(e.offsetY-b+.14*X*u)/(.92*u);return X>=0&&X<=5.4&&Z>=0&&Z<=2.1})?.[0]||''};
  c.onpointermove=e=>{pile.over=hit(e);c.style.cursor=pile.over?'pointer':''};c.onpointerleave=()=>pile.over='';c.onclick=e=>{const n=hit(e);if(n)pile.tap[n]=performance.now()/1000};
  return el('div',{className:'pile'},c)}
function wayOutArt(){const c=art('exit');c.onclick=e=>{const{u,x0,y0}=wayOut.at,x=(e.offsetX-x0-.4*u)/(.97*u),z=-(e.offsetY-y0-.64*u+.14*x*u)/(.92*u);if(x>=0&&x<wayOut.word.length*6-1&&z>-.5&&z<8)wayOut.flare[x/6|0]=1};return c}
// the visitor's last escape, shown in the footer
const BADGES=[['escape','Escaped','Got out of the maze'],['clean','Fireproof','Escaped without the fire catching you'],['fast','Speedrun','Escaped in under 2 minutes'],
  ['secrets','Treasure hunter','Found all 8 secrets in one run'],['code','Arcade kid','Typed the cheat code'],['ticket','All aboard','Rode the golden train'],
  ['lost','Lost','Found the page that burned down'],['hacker','Root access','Found the hidden terminal'],['explorer','Explorer','Found the hidden room']];
const earned=()=>{try{return JSON.parse(localStorage.mazeBadges||'[]')}catch{return[]}};
// 8x8 pixel icons, drawn as blocks like the maze
const ICON={escape:'XXXXX...|X...X...|X...X.X.|X.XXXXXX|X...X.X.|X...X...|X...X...|XXXXX...',clean:'XXXXXXXX|X......X|X..XX..X|X.XXXX.X|X..XX..X|.X....X.|..X..X..|...XX...',
  fast:'....XXX.|...XXX..|..XXX...|.XXXXXX.|...XXX..|..XXX...|.XXX....|.X......',secrets:'.XXX....|X...X...|X...X...|.XXXXXXX|......X.|.....XX.|......X.|........',
  code:'........|.XXXXXX.|XX.XXXXX|X...X.XX|XX.XXX.X|XXXXXXXX|XX....XX|........',lost:'..XXXX..|.X...XX.|X...XX.X|X..XX..X|X..XX..X|X.XX...X|.XX...X.|..XXXX..',explorer:'..XXXX..|.X....X.|X..XX..X|X..XX..X|X...X..X|X..XXX.X|X......X|XXXXXXXX',hacker:'XXXXXXXX|X......X|X.X....X|X..X...X|X.X....X|X...XX.X|X......X|XXXXXXXX',ticket:'.XXXXXX.|XX....XX|XX....XX|XXXXXXXX|X.XXXX.X|XXXXXXXX|.X....X.|X......X'};
const badgeIcon=id=>{const s=el('span',{className:'ico'});s.innerHTML=`<svg viewBox="0 0 8 8" shape-rendering="crispEdges">${ICON[id].split('|').flatMap((r,y)=>[...r].map((v,x)=>v==='X'?`<rect x="${x}" y="${y}" width="1.02" height="1.02"/>`:'')).join('')}</svg>`;return s};
const badgeRow=(mini,fresh=[])=>{const have=earned();return el('ul',{className:mini?'trophies mini':'trophies','aria-label':`Achievements, ${have.length} of ${BADGES.length}`},...BADGES.map(([id,n,d],i)=>{
  const li=el('li',{className:(have.includes(id)?'got':'')+(fresh.includes(id)?' new':'')},badgeIcon(id),el('b',{textContent:n}),!mini&&el('span',{textContent:have.includes(id)?d:'Locked: '+d.toLowerCase()}));
  li.dataset.tip=have.includes(id)?d:'Locked: '+d.toLowerCase();li.style.setProperty('--i',fresh.indexOf(id));return li}))};
// the unlock popup; awarded from the maze, the terminal and the 404 page
let awardT,awardQ=[];function award(id,quiet){const have=earned();if(have.includes(id))return false;try{localStorage.mazeBadges=JSON.stringify([...have,id])}catch{}track('badge-'+id);if(!quiet){awardQ.push([...BADGES.find(b=>b[0]===id),have.length+1]);if(awardQ.length===1)showAward()}return true}
function showAward(){const b=awardQ[0];if(!b)return;let e=$('#award');if(!e){e=el('div',{id:'award',role:'status'});document.body.append(e)}const n=BADGES.length;window.Sound?.secret();
  e.replaceChildren(el('div',{className:'medal'},badgeIcon(b[0]),...Array.from({length:10},(_,i)=>{const s=el('i');s.style.cssText=`--a:${i*36+rnd(i)*20}deg;--d:${3+rnd(i+5)*2.5}rem`;return s})),
    el('div',{className:'txt'},el('small',{textContent:`Achievement unlocked · ${b[3]} of ${n}`}),el('b',{textContent:b[1]}),el('span',{textContent:b[2]}),cubeOf(b[0])&&el('em',{textContent:`New cube unlocked: ${cubeOf(b[0])[1]}`,style:`--c:${cubeOf(b[0])[4]}`}),el('div',{className:'bar'},el('i',{style:`--from:${(b[3]-1)/n};--to:${b[3]/n}`}))));
  e.className='';void e.offsetWidth;e.className='on';clearTimeout(awardT);awardT=setTimeout(()=>{e.className='off';setTimeout(()=>{awardQ.shift();showAward()},500)},3600)}

// cube styles: classic is free, the rest come with achievements. [id, name, badge that unlocks it, colour in the maze (bright for the glow), colour on the page]
const CUBES=[['classic','Classic',null,[2.2,2.4,2.8],'#e8ecf5'],['ember','Ember','clean',[1.7,.3,.02],'#ff7a2b'],['frost','Frost','fast',[.1,.5,2.3],'#6fb8ff'],['neon','Neon','hacker',[1.3,.1,2.2],'#c77dff'],['gold','Gold','secrets',[1.8,1.05,.03],'#ffd34d']];
const cubeOf=badge=>CUBES.find(c=>c[2]===badge);

// visitor stats with GoatCounter (no cookies). Paste the site code from goatcounter.com here to switch them on.
const STATS_CODE='';
function track(name){if(STATS_CODE)window.goatcounter?.count?.({path:name,title:name,event:true})}
if(STATS_CODE){const s=document.createElement('script');s.async=true;s.dataset.goatcounter=`https://${STATS_CODE}.goatcounter.com/count`;s.src='https://gc.zgo.at/count.js';document.head.append(s);
  const from=new URLSearchParams(location.search).get('from');if(from)s.onload=()=>setTimeout(()=>track('from-'+from.slice(0,40)),500)}

// open to work: shown under the name on the start screen and the page
// phones get a shorter run: 7 lights instead of all 13, timed and saved separately
const PHONE=matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<=760,GOAL=PHONE?7:KEYS.length,LS=k=>PHONE?k+'Phone':k;
const STATUS='Open to summer 2027 internships · May to July';
const statusTag=()=>el('p',{className:'status'},el('i'),STATUS);
// their time and mine, from their device's clock; updates every 30 seconds
function tzLine(){const p=el('p',{className:'tz'}),fmt=z=>new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',...(z&&{timeZone:z})}),here=Intl.DateTimeFormat().resolvedOptions().timeZone||'';
  const set=()=>{const h=+new Date().toLocaleString('en-US',{hour:'numeric',hour12:false,timeZone:'Asia/Kolkata'})%24,late=h<5?" I'm probably still up coding.":'';
    p.textContent=/Kolkata|Calcutta/.test(here)?`It's ${fmt('Asia/Kolkata')} for both of us in India.${late}`:`It's ${fmt()} for you and ${fmt('Asia/Kolkata')} for me in Delhi.${late}`};
  set();setInterval(set,30000);return p}

// the hidden terminal: press ~ (or tap the name on the page five times)
const TERM={
  help:()=>'Commands: whoami, ls, projects, contrast, open <name or number>, skills, resume, contact, status, sudo hire faraz, rm -rf fire, clear, exit',
  whoami:()=>"Syed Faraz Ahmad. Computer science student at NIT Delhi, class of 2028. I build full-stack apps, AI agents, trading tools and security projects.",
  ls:a=>a[0]==='-a'?'.  ..  .hidden_room  projects/  experience/  education/  skills.txt  resume.pdf  fire.sh':'projects/  experience/  education/  skills.txt  resume.pdf  fire.sh',
  projects:()=>WORK.map((k,i)=>`${String(i+1).padStart(2)}  ${PROJECTS[k].t.padEnd(22)} ${PROJECTS[k].s}`).join('\n')+'\n\nType open 3, or open malguard.',
  skills:()=>Object.keys(SKILL).join(', '),
  status:()=>STATUS,
  resume:()=>{open(encodeURI(RESUME),'_blank');return'Opening my résumé in a new tab.'},
  contrast:()=>contrast()?'High contrast on.':'High contrast off.',
  contact:()=>el('span',{},'Email: ',anchor(MAIL,'mailto:'+MAIL),'\nGitHub: ',anchor('DoctorWolf69',GH.slice(0,-1)),'\nLinkedIn: ',anchor('farazsahmad','https://www.linkedin.com/in/farazsahmad/')),
  open:a=>{const q=a.join(' ').toLowerCase(),k=WORK[+q-1]||WORK.find(k=>k===q||PROJECTS[k].t.toLowerCase().includes(q));if(!q||!k)return['err','No project like that. Type projects to see the list.'];
    term(false);setTimeout(()=>{if(document.body.classList.contains('page')||!window.Fire){const a=[...document.querySelectorAll('#doc article')].find(a=>a.querySelector('h3').textContent===PROJECTS[k].t);a?.scrollIntoView({behavior:still?'auto':'smooth',block:'center'})}else{$('#play')?.click();Fire.jump(k)}},300);return'Opening '+PROJECTS[k].t+'...'},
  'cat':a=>a[0]==='resume.pdf'?TERM.resume():a[0]==='skills.txt'?TERM.skills():a[0]==='fire.sh'?'#!/bin/sh\nwhile true; do spread; done   # good luck':a[0]==='.hidden_room'?"One wall in the bottom right of the maze isn't real. Walk into it.":['err',`cat: ${a[0]||''}: no such file`],
  sudo:a=>{if(a.join(' ')!=='hire faraz')return['err','Permission denied. Only one sudo command works here.'];const p=el('span',{textContent:'[..........] checking references'}),o=$('#term .out');let n=0;
    const t=setInterval(()=>{n++;p.textContent=`[${'#'.repeat(n)}${'.'.repeat(10-n)}] ${['checking references','compiling projects','reviewing the maze','approving'][Math.min(3,n/3|0)]}`;o.scrollTop=o.scrollHeight;
      if(n===10){clearInterval(t);out(el('span',{className:'ok'},'Access granted. Next step: ',anchor('email Faraz','mailto:'+MAIL+'?subject=Internship'),'.'))}},180);return p},
  rm:a=>{if(a.join(' ')!=='-rf fire')return['err','rm: refusing to delete that. Try rm -rf fire.'];if(!window.Fire||document.body.classList.contains('page'))return'No fire here. Try it inside the maze.';Fire.stop();return['ok','Fire put out. It will be back.']},
  clear:()=>{$('#term .out').replaceChildren();return''},
  exit:()=>{term(false);return''},
};
let past=[],back=0;
function out(x,cls){const o=$('#term .out');o.append(el('p',{className:cls||''},x));o.scrollTop=o.scrollHeight}
function term(on){let t=$('#term');
  if(!t){t=el('div',{id:'term',role:'dialog','aria-label':'Terminal'},el('div',{className:'bar'},el('span',{textContent:'faraz@nitdelhi: ~'}),el('span',{textContent:'esc to close'})),el('div',{className:'out'}),
    el('form',{onsubmit:e=>{e.preventDefault();const i=t.querySelector('input'),line=i.value.trim();i.value='';if(!line)return;past.push(line);back=past.length;
      out(el('span',{},el('span',{className:'pr',textContent:'$ '}),el('span',{className:'cmd',textContent:line})));const[c,...a]=line.split(/\s+/),f=TERM[c.toLowerCase()];track('term-'+c.toLowerCase().slice(0,20));
      const r=f?f(a):['err',`command not found: ${c}. Type help.`];if(r)Array.isArray(r)?out(r[1],r[0]):out(r)}},el('label',{textContent:'$',htmlFor:'termIn'}),el('input',{id:'termIn',autocomplete:'off',spellcheck:false,'aria-label':'Command'})));
    t.querySelector('input').onkeydown=e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();back=Math.max(0,Math.min(past.length,back+(e.key==='ArrowUp'?-1:1)));e.target.value=past[back]||''}e.stopPropagation()};
    document.body.append(t);out('Hidden terminal found. Type help to see what it can do.','ok')}
  on??=!t.classList.contains('on');t.classList.toggle('on',on);if(on){setTimeout(()=>t.querySelector('input').focus(),50);award('hacker')}else t.querySelector('input').blur()}
addEventListener('keydown',e=>{if((e.key==='`'||e.key==='~')&&!e.target.closest?.('input,textarea')){e.preventDefault();e.stopImmediatePropagation();term()}else if(e.key==='Escape'&&$('#term')?.classList.contains('on')){e.stopImmediatePropagation();term(false)}},true);

function toast(t){const e=$('#tip');if(!e)return;e.textContent=t;e.className='on';clearTimeout(toast.t);toast.t=setTimeout(()=>e.className='',2600)}
function copyMail(b){navigator.clipboard?.writeText(MAIL).then(()=>{b.textContent='Copied';b.classList.add('done');toast('Email copied: '+MAIL);track('copy-email');setTimeout(()=>{b.textContent='Copy';b.classList.remove('done')},2000)},()=>toast(MAIL))}

// high contrast: brighter text, solid backgrounds. Remembers the choice; follows the system setting by default
function contrast(on){on??=!document.documentElement.classList.contains('hc');document.documentElement.classList.toggle('hc',on);try{localStorage.hc=on?'1':'0'}catch{}document.querySelectorAll('.hcBtn').forEach(b=>b.setAttribute('aria-pressed',on));return on}
contrast(localStorage.hc?localStorage.hc==='1':matchMedia('(prefers-contrast: more)').matches);

// keyboard shortcuts card: press ?
function shortcuts(on){let k=$('#keys');if(!k){k=el('div',{id:'keys',role:'dialog','aria-label':'Keyboard shortcuts',onclick:e=>{if(e.target===k)shortcuts(false)}},el('div',{},el('h3',{textContent:'Keyboard shortcuts'}),
    el('dl',{},...[['Arrow keys','Move the cube'],['Click','Run to that spot'],['Esc','Close a card, or go back'],['~','Open the hidden terminal'],['C','High contrast on or off'],['?','Show this card']].flatMap(([a,b])=>[el('dt',{},el('kbd',{textContent:a})),el('dd',{textContent:b})])),
    el('p',{textContent:'There is also a secret code. Arcade players might know it.'})));document.body.append(k)}
  on??=!k.classList.contains('on');k.classList.toggle('on',on)}
addEventListener('keydown',e=>{if(e.target.closest?.('input,textarea')||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='?'){e.preventDefault();e.stopImmediatePropagation();shortcuts()}else if(e.key==='Escape'&&$('#keys')?.classList.contains('on')){e.stopImmediatePropagation();shortcuts(false)}
  else if(e.key==='c'||e.key==='C'){toast(contrast()?'High contrast on.':'High contrast off.')}},true);

// for developers who open the console
console.log('%c\n █▀▀ ▄▀█ █▀█ ▄▀█ ▀█\n █▀  █▀█ █▀▄ █▀█ █▄\n','color:#ff7a2b;font:700 14px monospace');
console.log('%cLooking under the hood? Press ~ on the page for the real terminal. Or just email me: '+MAIL,'color:#8a94ff;font:13px sans-serif');

// the tab title, when someone leaves mid-run
const TITLE=document.title;document.addEventListener('visibilitychange',()=>{const s=window.Fire?.state;document.title=document.hidden&&s?.playing&&!s.ended?'🔥 The fire is still burning…':TITLE});

// the tab icon: a flickering pixel flame; during a run it shows how many lights are left
{const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d'),link=document.createElement('link');link.rel='icon';document.head.append(link);let f=0;
  const F=['..X.....|..XX....|.XXX..X.|.XXXX.X.|XXXXXXX.|XXXXXXXX|XXXXXXXX|.XXXXXX.','...X....|..XX....|..XXX...|.XXXX.X.|.XXXXXX.|XXXXXXXX|XXXXXXXX|.XXXXXX.'];
  const draw=()=>{const s=window.Fire?.state,left=s?.playing&&!s.ended?Math.max(0,GOAL-(s.found||0)):0;g.clearRect(0,0,32,32);
    F[f++%2].split('|').forEach((r,y)=>[...r].forEach((v,x)=>{if(v==='X'){g.fillStyle=y<3?'#ffd08a':y<6?'#ff7a2b':'#c2410c';g.fillRect(x*4,y*4,4,4)}}));
    if(left){g.fillStyle='#050609';g.fillRect(14,14,18,18);g.fillStyle='#fff';g.font='700 17px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(left>9?'9+':left,23,24)}
    link.href=c.toDataURL()};
  draw();if(!still)setInterval(draw,400)}

// an ember trail behind the mouse on the one-page version
if(!still&&matchMedia('(pointer:fine)').matches){const c=el('canvas',{className:'embers'}),g=c.getContext('2d'),P=[];let run=false;document.body.append(c);
  const size=()=>{c.width=innerWidth;c.height=innerHeight};size();addEventListener('resize',size);
  const loop=()=>{g.clearRect(0,0,c.width,c.height);for(let i=P.length-1;i>=0;i--){const p=P[i];p.x+=p.vx;p.y+=p.vy;p.vy-=.04;p.l-=.022;if(p.l<=0){P.splice(i,1);continue}g.globalAlpha=p.l;g.fillStyle=p.l>.6?'#ffd08a':'#ff7a2b';g.fillRect(p.x,p.y,p.s*p.l+1,p.s*p.l+1)}
    g.globalAlpha=1;if(P.length)requestAnimationFrame(loop);else run=false};
  addEventListener('mousemove',e=>{if(!document.body.classList.contains('page'))return;for(let i=0;i<2;i++)P.push({x:e.clientX,y:e.clientY,vx:(Math.random()-.5)*1.2,vy:Math.random()*-.6,l:1,s:2+Math.random()*3});if(P.length>80)P.splice(0,P.length-80);if(!run){run=true;requestAnimationFrame(loop)}})}

// printing the page gives a plain résumé-style layout; build the page first if only the maze was open
addEventListener('beforeprint',()=>{if(!$('#doc').children.length)buildPage()});

const boot=(()=>{const b=$('#boot');if(!b||still||location.hash==='#work'||!document.createElement('canvas').getContext('webgl2')){b?.remove();return null}
  const pre=b.querySelector('pre'),q=[],back=localStorage.mazeSeen==='1';let busy=false,done=null;b.classList.add('on');
  const pump=()=>{if(busy)return;const l=q.shift();if(!l){if(done){const f=done;done=null;setTimeout(f,350)}return}busy=true;pre.append(el('div',{className:l[1]||'',textContent:l[0]}));setTimeout(()=>{busy=false;pump()},back?0:110)};
  const line=(t,c)=>{if(!back){q.push([t,c]);pump()}};
  if(back)pre.append(el('div',{textContent:"> welcome back. the fire's still burning."}));else line('> faraz --start portfolio');
  document.fonts.ready.then(()=>line('[ ok ] fonts'));
  b.querySelector('a').onclick=e=>{e.preventDefault();location.hash='work';location.reload()};
  const burn=()=>{try{localStorage.mazeSeen='1'}catch{}const rows=[...pre.children];b.classList.add('burning');
    rows.forEach((r,i)=>{const from=rows.length-1-i;r.replaceChildren(...[...r.textContent].map(ch=>{const s=el('span',{textContent:ch});s.style.cssText=`--d:${(from*.11+Math.random()*.18).toFixed(2)}s;--x:${((Math.random()-.5)*40).toFixed(0)}px`;return s}))});
    setTimeout(()=>b.remove(),1700)};
  setTimeout(()=>{if(b.isConnected&&!b.classList.contains('burning'))burn()},14000); // never keep the log up if the maze fails to load
  return{line,done:()=>{line('[warn] fire detected near the exit','warn');line('> good luck.');if(back||!q.length&&!busy)setTimeout(burn,back?250:350);else done=burn}}})();

// offline: the service worker keeps a copy of the site (only works when served over http, not from a file)
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
const offline=()=>setTimeout(()=>toast("You're offline. The fire isn't."),1500);if(!navigator.onLine)addEventListener('load',offline);addEventListener('offline',offline);

function lastRun(){
  const box=$('.run');if(!box)return;let last,best=0;try{last=JSON.parse(localStorage[LS('mazeLast')]||'null');best=+localStorage[LS('mazeBest')]||0}catch{}
  const clock=s=>`${s/60|0}:${String(s%60|0).padStart(2,'0')}`;
  $('#best').textContent=best?`Your best ${clock(best)}`:'';$('#back').textContent=best?'Beat it':'Play the maze';
  box.replaceChildren(badgeRow(),el('p',{textContent:last?`Your last escape took ${clock(last.time)}, with ${last.secrets} of ${last.of} secrets found.${best?` Your best time is ${clock(best)}.`:''}`:"You haven't escaped the maze yet. The cube made it out, can you?"}),el('button',{className:'btn',textContent:last?'Beat it':'Try it',onclick:()=>$('#back').click()}))}
function buildPage(){
  const sec=(title,...c)=>el('section',{},el('h2',{textContent:title}),...c);
  $('#doc').append(
    el('div',{className:'hello'},el('div',{},(()=>{const h=ignited('Syed Faraz Ahmad');let n=0,t;h.addEventListener('click',()=>{clearTimeout(t);t=setTimeout(()=>n=0,1500);if(++n===5){n=0;term(true)}});return h})(),statusTag(),tzLine(),el('p',{textContent:STORY.about.items[0].p.replace("I'm studying","I'm a computer science student")}),links()),pileUp()),
    sec('Projects',el('p',{className:'lead',textContent:"Nine things I've built, for clients, courses and myself. Scroll to go through them one by one."}),...WORK.map(k=>el('article',{},art(k),el('div',{},el('h3',{textContent:PROJECTS[k].t}),el('p',{className:'lead',textContent:PROJECTS[k].s}),facts(k),el('p',{className:'when',textContent:'Built with '+PROJECTS[k].k}),el('div',{className:'go'},demo(k),code(k)))))),
    ...['experience','education'].map(k=>sec(STORY[k].t,items(k))),
    sec('Skills',el('p',{className:'lead',textContent:STORY.skills.s}),badges()),
    sec('More about me',el('p',{className:'lead',textContent:STORY.about.s}),...STORY.about.items.slice(1).map(i=>el('p',{textContent:i.p}))),
    sec('Get in touch',el('p',{className:'lead',textContent:'Have a role, a project or a question? Email is the best way to reach me.'}),links(),wayOutArt(),$('#back')&&el('div',{className:'run'})));
  $('#doc').lastChild.classList.add('way');lastRun();
}
