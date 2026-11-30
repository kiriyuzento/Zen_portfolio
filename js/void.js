/* Efek VOID: elemen yang mendekati tepi atas/bawah layar tersedot ke blackhole tak terlihat
   (mengecil, berputar sedikit, meredup, ditelan bayangan). Di ujung halaman, seluruh isi ikut tersedot. */
(()=>{const sel='.t,#home h1,.sub,.lead,.hero-txt .row,.fm,.stage,.ab>div,.two h4,.it,.st>div,.tabs,.cd,.sk,.ct>div,.lk';
 const A=[...document.querySelectorAll(sel)],pg=document.getElementById('pg'),vd=document.getElementById('vd');
 const body=document.body,lim=()=>scrollY<=0?-1:scrollY>=document.documentElement.scrollHeight-innerHeight-1?1:0,mo=()=>body.classList.contains('mo');
 let ly=scrollY,v=0,o=0,last=0,ty=0,ot=0;
 const add=d=>{o=Math.max(-150,Math.min(150,o+d));last=performance.now()};
 addEventListener('wheel',e=>{if(mo())return;const l=lim();if((l==-1&&e.deltaY<0)||(l==1&&e.deltaY>0))add(e.deltaY*.45)},{passive:true});
 addEventListener('touchstart',e=>{ty=e.touches[0].clientY},{passive:true});
 addEventListener('touchmove',e=>{const y=e.touches[0].clientY,dy=ty-y;ty=y;if(mo())return;const l=lim();if((l==-1&&dy<0)||(l==1&&dy>0))add(dy*.7)},{passive:true});
 const ss=t=>t*t*(3-2*t);
 function reset(e){e.style.scale='';e.style.rotate='';e.style.filter='';e.style.transformOrigin='';e._s=0}
 (function f(){const vh=innerHeight,vw=innerWidth;v+=((scrollY-ly)-v)*.2;ly=scrollY;const boost=1+Math.min(Math.abs(v)*.012,.5);
  A.forEach(e=>{if(e._s)reset(e)});
  const R=A.map(e=>e.getBoundingClientRect());
  A.forEach((e,i)=>{const r=R[i];if(!r.height)return;const c=(r.top+r.height/2)/vh,band=.27;let k=0,top=c<.5;
   k=top?(band-c)/band:(c-(1-band))/band;if(k<=.01)return;k=Math.min(1,ss(Math.min(1,k))*boost);
   const vx=vw/2-r.left,vy=(top?-.14*vh:1.14*vh)-r.top,sw=(r.left+r.width/2<vw/2?-1:1)*(top?-1:1);
   e.style.transformOrigin=vx+'px '+vy+'px';e.style.scale=String(1-.64*k);e.style.rotate=(sw*k*11)+'deg';
   e.style.filter='blur('+(k*4).toFixed(1)+'px) brightness('+(1-.68*k).toFixed(2)+')';e._s=1});
  if(performance.now()-last>90)o*=.88;if(Math.abs(o)<.3)o=0;
  const p=Math.abs(o)/150,dn=o>0;
  if(o){pg.style.transformOrigin=dn?'50% 100%':'50% 0';pg.style.scale=String(1-.14*p);pg.style.translate='0 '+((dn?1:-1)*p*60)+'px';pg.style.filter='blur('+(p*3).toFixed(1)+'px) brightness('+(1-.4*p).toFixed(2)+')';pg._o=1}
  else if(pg._o){pg.style.scale='';pg.style.translate='';pg.style.filter='';pg.style.transformOrigin='';pg._o=0}
  vd.style.setProperty('--t',o<0?p.toFixed(3):0);vd.style.setProperty('--b',o>0?p.toFixed(3):0);
  requestAnimationFrame(f)})()})();
