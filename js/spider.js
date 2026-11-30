%%html
<div style="background: #050510; width: 100%; height: 500px; position: relative; overflow: hidden;">
  <canvas id="bg" style="width: 100%; height: 100%; display: block;"></canvas>
</div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
/* Latar hidup: laba-laba 3D (Three.js) berjalan mengikuti scroll.
   Awal menghadap atas (seperti logo Spider-Man) → saat scroll berbalik arah, melempar jaring, lalu berjalan.
   Di ujung atas/bawah, tiap scroll dimulai lagi ia berputar dulu menghadap arah tujuan. */
(()=>{
 if(!window.THREE)return;const T=THREE,V3=T.Vector3,PI=Math.PI;
 const canvas = document.getElementById('bg');
 const R=new T.WebGLRenderer({canvas:canvas,alpha:true,antialias:true});R.setPixelRatio(Math.min(window.devicePixelRatio,2));
 const S=new T.Scene(),FOV=40,C=new T.PerspectiveCamera(FOV,1,10,5000);let W=canvas.clientWidth,H=500,U=56;
 const resize=()=>{
  W=canvas.clientWidth;H=500;R.setSize(W,H);C.aspect=W/H;
  C.position.z=(H/2)/Math.tan(FOV*PI/360);C.updateProjectionMatrix();
  U=W<700?34:W<1100?46:56;
 };
 S.add(new T.AmbientLight(0xd6e8ff,.8));const dl=new T.DirectionalLight(0xffffff,1.15);dl.position.set(-300,500,700);S.add(dl);
 const rl=new T.PointLight(0x9fd0ff,1.3,0);rl.position.set(350,-250,350);S.add(rl);
 /* --- tubuh --- */
 const sp=new T.Group(),bd=new T.Group();sp.add(bd);S.add(sp);
 const mb=new T.MeshStandardMaterial({color:0x080e20,roughness:.28,metalness:.3}),ml=new T.MeshStandardMaterial({color:0x0a1226,roughness:.35,metalness:.2});
 const ball=(r,m,sx,sy,sz,x,y,z)=>{const o=new T.Mesh(new T.SphereGeometry(r,26,18),m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);bd.add(o);return o};
 const abd=ball(1,mb,.62,.98,.56,0,-1,.05),tho=ball(1,mb,.46,.6,.4,0,.2,.08);ball(.3,mb,1,1,.9,0,.78,.12);
 const we=new T.MeshStandardMaterial({color:0xffffff,emissive:0xffffff,emissiveIntensity:.9});
 [[.12,.98,.34,.075],[-.12,.98,.34,.075],[.21,.89,.31,.05],[-.21,.89,.31,.05]].forEach(e=>ball(e[3],we,1,1,1,e[0],e[1],e[2]));
 [-1,1].forEach(s=>{const f=new T.Mesh(new T.ConeGeometry(.05,.32,8),mb);f.position.set(s*.1,1.1,.12);f.rotation.z=s*.12;bd.add(f)});
 bd.rotation.x=.28;
 const sc=document.createElement('canvas');sc.width=sc.height=128;const g=sc.getContext('2d'),gr=g.createRadialGradient(64,64,4,64,64,62);gr.addColorStop(0,'rgba(4,18,70,.5)');gr.addColorStop(1,'rgba(4,18,70,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);
 const sh=new T.Mesh(new T.PlaneGeometry(9,9),new T.MeshBasicMaterial({map:new T.CanvasTexture(sc),transparent:true,depthWrite:false}));sh.position.set(.5,-.6,-.7);sp.add(sh);
 /* --- kaki (8) dengan IK 2 ruas --- */
 const HY=[.55,.2,-.15,-.5],FX=[2.3,2.8,2.8,2.4],FY=[2,.9,-.7,-2],L1=1.35,L2=1.6,YU=new V3(0,1,0);
 const cyl=(a,b)=>{const m=new T.Mesh(new T.CylinderGeometry(a,b,1,8),ml);bd.add(m);return m};
 const legs=[];[-1,1].forEach(s=>{for(let i=0;i<4;i++)legs.push({s,i,h:new V3(s*.34,HY[i],.06),u:cyl(.05,.085),l:cyl(.012,.055),k:ball(.07,ml,1,1,1,0,0,0),ph:((i+(s>0?1:0))%2)*PI})});
 const t1=new V3(),t2=new V3(),t3=new V3(),K=new V3(),F=new V3();
 const seg=(m,a,b)=>{t1.subVectors(b,a);const L=t1.length()||1;m.position.addVectors(a,b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(YU,t1.divideScalar(L));m.scale.set(1,L,1)};
 function pose(ph,amp){legs.forEach(l=>{const φ=ph+l.ph,sy=Math.sin(φ),cy=Math.cos(φ);
  F.set(l.s*FX[l.i],FY[l.i]-.9*amp*cy,-.32+Math.max(0,sy)*.7*amp);
  t2.subVectors(F,l.h);const d=t2.length(),L=Math.min(d,(L1+L2)*.985);t2.divideScalar(d);F.copy(l.h).addScaledVector(t2,L);
  const a=(L*L+L1*L1-L2*L2)/(2*L),h=Math.sqrt(Math.max(L1*L1-a*a,0));
  t3.set(l.s,0,1);t3.addScaledVector(t2,-t3.dot(t2)).normalize();K.copy(l.h).addScaledVector(t2,a).addScaledVector(t3,h);
  seg(l.u,l.h,K);seg(l.l,K,F);l.k.position.copy(K)});
  bd.position.z=Math.sin(ph*2)*.03*amp;abd.rotation.z=Math.sin(ph)*.07*amp;tho.rotation.z=-Math.sin(ph)*.04*amp}
 /* --- jejak benang (dragline) + lemparan jaring --- */
 const N=48,tg=new T.BufferGeometry();tg.setAttribute('position',new T.BufferAttribute(new Float32Array(N*3),3));
 const tm=new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:0}),thread=new T.Line(tg,tm);thread.frustumCulled=false;S.add(thread);
 const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(new Float32Array(6),3));
 const sm=new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:0}),shotL=new T.Line(sg,sm);shotL.frustumCulled=false;S.add(shotL);
 const sv=[];for(let i=0;i<8;i++){const a=i/8*PI*2;sv.push(0,0,0,Math.cos(a),Math.sin(a),0)}
 [.38,.7,1].forEach(r=>{for(let i=0;i<8;i++){const a=i/8*PI*2,b=(i+1)/8*PI*2;sv.push(Math.cos(a)*r,Math.sin(a)*r,0,Math.cos(b)*r,Math.sin(b)*r,0)}});
 const spg=new T.BufferGeometry();spg.setAttribute('position',new T.Float32BufferAttribute(sv,3));
 const spm=new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:0}),splat=new T.LineSegments(spg,spm);S.add(splat);
 /* --- lintasan: x sebagai fungsi y (0..1 tinggi layar) --- */
 const F0=.14,X=f=>(.5-.30*Math.cos((f-F0)*PI*.9))*W,SL=f=>.30*.9*PI*Math.sin((f-F0)*PI*.9)*W/H;
 const wrap=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI,clamp=(a,b,c)=>Math.max(b,Math.min(c,a));
 let y=F0,hd=0,fd=-1,turning=false,wasTurn=false,lock=0,ph=0,act=0,thOp=0,tY=F0*H,shot=null,mxp=0,lt=performance.now();
 window.addEventListener('pointermove',e=>{mxp=e.clientX/window.innerWidth-.5});
 const ease=t=>1-Math.pow(1-t,3);
 function frame(now){const dt=Math.min((now-lt)/1000,.05);lt=now;
  const m=document.documentElement.scrollHeight-window.innerHeight,p=m>0?clamp(window.scrollY/m,0,1):0,tgt=F0+.76*p,dy=tgt-y,dir=Math.abs(dy)*H>6?Math.sign(dy):0;
  if(dir)fd=dir;
  const s=SL(y),vx=fd>0?s:-s,vy=fd>0?-1:1,phT=Math.atan2(-vx,vy),diff=wrap(phT-hd);let moving=false;
  if(dir&&Math.abs(diff)>.35){turning=true;wasTurn=true;const st=clamp(diff,-7*dt,7*dt);hd+=st;ph+=Math.abs(st)*2.4}
  else{turning=false;hd+=diff*Math.min(1,dt*(dir?9:3));
   if(dir){if(wasTurn){wasTurn=false;lock=.45;tY=y*H;const a=hd;shot={t:0,fx:0,fy:0,dx:-Math.sin(a),dy:Math.cos(a),end:null}}
    if(lock>0)lock-=dt;else{moving=true;const stp=Math.min(Math.abs(dy),620*dt/H)*dir;y+=stp;ph+=Math.abs(stp)*H/(1.8*U)*PI*2}}}
  act+=((moving?1:turning?.55:.08)-act)*Math.min(1,dt*8);if(!moving&&!turning)ph+=dt*.9;
  pose(ph,act);
  const px=X(y),py=y*H;sp.position.set(px-W/2,H/2-py,0);sp.rotation.z=hd;sp.scale.setScalar(U);bd.rotation.y=mxp*.12;
  /* benang */
  thOp+=((moving?.85:0)-thOp)*Math.min(1,dt*(moving?4:3.5));tm.opacity=thOp;
  const rx=px+2.3*U*Math.sin(hd),ry=py+2.3*U*Math.cos(hd),ps=tg.attributes.position,e=rx-X(ry/H);
  for(let j=0;j<N;j++){const t=j/(N-1),yy=tY+(ry-tY)*t,xx=X(yy/H)+e*t*t;ps.setXYZ(j,xx-W/2,H/2-yy,-.5*U)}ps.needsUpdate=true;
  /* lemparan jaring */
  if(shot){shot.t+=dt;const a=hd,Ls=.26*H,k=ease(Math.min(1,shot.t/.35));
   const sx=px-W/2-2.4*U*Math.sin(a),sy=H/2-py+2.4*U*Math.cos(a),dx=-Math.sin(a),dyy=Math.cos(a);
   if(!shot.end)shot.end=[sx+dx*Ls,sy+dyy*Ls];
   const q=shotL.geometry.attributes.position;q.setXYZ(0,sx,sy,-.3*U);q.setXYZ(1,sx+dx*Ls*k,sy+dyy*Ls*k,-.3*U);q.needsUpdate=true;
   sm.opacity=shot.t<.35?1:Math.max(0,1-(shot.t-.35)*2.2);
   if(shot.t>=.35){const u=Math.min(1,(shot.t-.35)/1.7);splat.position.set(shot.end[0],shot.end[1],-.3*U);splat.scale.setScalar(U*(.3+.9*ease(Math.min(1,u*2.2))));splat.rotation.z=hd;spm.opacity=Math.max(0,1-u)*.95}
   if(shot.t>2.2){shot=null;sm.opacity=0;spm.opacity=0}}
  R.render(S,C);requestAnimationFrame(frame)}
 resize();window.addEventListener('resize',()=>{resize();tY=Math.min(tY,H)});requestAnimationFrame(frame);
})();
</script>