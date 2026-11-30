/* About Me: foto Ilham ⇄ Spider-Man, hanya di area dekat kursor (sapuan halus yang memudar) */
(()=>{const cv=document.getElementById('pc');if(!cv)return;
 const x=cv.getContext('2d'),A=new Image(),B=new Image(),mk=()=>document.createElement('canvas');
 const M=mk(),T=mk(),mx=M.getContext('2d'),tx=T.getContext('2d'),spr=mk(),LIFE=950;let n=0,st=[],last=null,W,H;
 const load=()=>{if(++n<2)return;W=cv.width=M.width=T.width=A.naturalWidth;H=cv.height=M.height=T.height=A.naturalHeight;
  spr.width=spr.height=128;const g=spr.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(0,0,0,1)');r.addColorStop(.45,'rgba(0,0,0,.85)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,128,128);requestAnimationFrame(draw)};
 A.onload=B.onload=load;A.src='assets/img/about-ilham.webp';B.src='assets/img/about-spiderman.webp';
 const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
 const add=(px,py,s)=>{if(st.length<160)st.push({x:px,y:py,r:W*(.15+Math.min(s,60)*.0016),t:performance.now()})};
 cv.addEventListener('pointermove',e=>{const[px,py]=pos(e);if(last){const dx=px-last[0],dy=py-last[1],d=Math.hypot(dx,dy),step=W*.03;for(let k=step;k<d;k+=step)add(last[0]+dx*k/d,last[1]+dy*k/d,d);}add(px,py,last?Math.hypot(px-last[0],py-last[1]):0);last=[px,py]});
 cv.addEventListener('pointerleave',()=>last=null);
 function draw(now){mx.clearRect(0,0,W,H);st=st.filter(s=>now-s.t<LIFE);
  st.forEach(s=>{const a=now-s.t;mx.globalAlpha=Math.min(1,a/150)*Math.pow(1-a/LIFE,1.5);const r=s.r*(1+.3*a/LIFE);mx.drawImage(spr,s.x-r,s.y-r,2*r,2*r)});mx.globalAlpha=1;
  x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);x.drawImage(A,0,0);
  if(st.length){tx.globalCompositeOperation='source-over';tx.clearRect(0,0,W,H);tx.drawImage(B,0,0);tx.globalCompositeOperation='destination-in';tx.drawImage(M,0,0);
   x.globalCompositeOperation='destination-out';x.drawImage(M,0,0);x.globalCompositeOperation='source-over';x.drawImage(T,0,0)}
  requestAnimationFrame(draw)}})();
