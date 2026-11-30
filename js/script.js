const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* Nav scroll-spy */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('#nv a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{threshold:.45});
$$('section').forEach(s=>io.observe(s));
/* Tabs + lightbox */
$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button,.pn').forEach(x=>x.classList.remove('on'));b.classList.add('on');$('#'+b.dataset.t).classList.add('on')});
$$('.pn:not(#p1) .cd img').forEach(i=>i.onclick=()=>{$('#lb img').src=i.src;$('#lb').classList.add('on')});$('#lb').onclick=()=>$('#lb').classList.remove('on');
/* Kontak (mailto) + komentar (tersimpan di browser) */
$('#send').onclick=()=>{const n=$('#fn').value,e=$('#fe').value,m=$('#fm').value;location.href='mailto:muhammadilhamalbar@gmail.com?subject='+encodeURIComponent('Pesan dari '+n)+'&body='+encodeURIComponent(m+'\n\n'+n+' ('+e+')')};
let cm=[];try{cm=JSON.parse(localStorage.getItem('cm')||'[]')}catch(e){}
const rc=()=>{$('#cn').textContent=cm.length;$('#cl').innerHTML='';cm.slice().reverse().forEach(c=>{const d=document.createElement('div');d.className='cm';const a=document.createElement('i');a.textContent=c.n[0].toUpperCase();const t=document.createElement('div'),b=document.createElement('b'),s=document.createElement('small'),p=document.createElement('p');b.textContent=c.n;s.textContent=new Date(c.d).toLocaleDateString('id-ID');p.textContent=c.t;p.style.color='var(--mu)';t.append(b,s,p);d.append(a,t);$('#cl').append(d)})};
$('#cs').onclick=()=>{const n=$('#cu').value.trim(),t=$('#ct').value.trim();if(!n||!t)return;cm.push({n,t,d:Date.now()});try{localStorage.setItem('cm',JSON.stringify(cm))}catch(e){}$('#cu').value=$('#ct').value='';rc()};rc();

/* Details project (modal galeri) + tilt kartu */
const D={
d1:{t:'Desain Visual Tabligh Akbar',x:'Rangkaian desain visual untuk Tabligh Akbar SC Aljabar HMJ Matematika FMIPA UNM (13 Desember 2025, Masjid Ulil Albab UNM Parangtambung), mencakup desain countdown dan template live report.',c:['Graphic Design','Countdown','Live Report'],g:[['cd','Hasil karya: Desain Countdown','Visual hitung mundur "Hari lagi" menjelang acara, dengan angka besar sebagai pusat perhatian.'],['bcd','Bukti pengerjaan: Canva','Tampilan proyek countdown di Canva yang terdiri dari beberapa halaman hitung mundur.'],['lt','Hasil karya: Template Live Report','Template Instagram Story berisi tema, hari/tanggal, tempat, agenda, dan frame siaran langsung.'],['blt','Bukti pengerjaan: Canva','Tampilan proyek live report Tabligh Akbar di Canva beserta halaman-halamannya.']]},
d2:{t:'Template Live Report Daurah Desain',x:'Template desain live report yang dibuat selama kegiatan Daurah Desain SC Aljabar HMJ Matematika FMIPA UNM berlangsung, bertema "Dari Niat ke Karya: Mengubah Ide Dakwah Menjadi Desain Inspiratif".',c:['Template','Live Report','Content Editing'],g:[['ld','Hasil karya: Template Live Report','Template Instagram Story bergaya komik dengan frame live, informasi acara, dan kontak organisasi.'],['bld','Bukti pengerjaan: Canva','Tampilan proyek live report Daurah Desain di Canva beserta halaman-halamannya.']]},
d3:{t:'AI Visual & Prompt Engineering',x:'Eksplorasi riset pasar dan penyusunan prompt yang detail untuk menghasilkan visual AI yang sesuai kebutuhan.',c:['Prompt Engineering','Market Research','AI Visual Creation'],g:[]}};
const dm=$('#dm'),cd=()=>{dm.classList.remove('on');document.body.classList.remove('mo')};
function od(k){const d=D[k],g=$('#dg');$('#dt').textContent=d.t;$('#dx').textContent=d.x;$('#dc').innerHTML=d.c.map(c=>'<span class="ch">'+c+'</span>').join('');g.innerHTML='';
 d.g.forEach(([i,a,b])=>{const f=document.createElement('figure');if(a.indexOf('Bukti')==0)f.className='wd';const im=document.createElement('img'),c=document.createElement('figcaption'),B=document.createElement('b'),S=document.createElement('span');im.src=$('#im-'+i).src;im.alt=a;im.onclick=()=>{$('#lb img').src=im.src;$('#lb').classList.add('on')};B.textContent=a;S.textContent=b;c.append(B,S);f.append(im,c);g.append(f)});
 if(!d.g.length)g.innerHTML='<p class="nt">Dokumentasi karya akan segera ditambahkan.</p>';dm.classList.add('on');document.body.classList.add('mo');dm.querySelector('.mp').scrollTop=0}
$$('[data-d]').forEach(b=>b.onclick=()=>od(b.dataset.d));$('.mx').onclick=cd;dm.onclick=e=>{if(e.target===dm)cd()};
addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#lb').classList.contains('on'))$('#lb').classList.remove('on');else cd()}});
$$('.cd').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*8+'deg');c.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*8+'deg')});c.addEventListener('pointerleave',()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')})});
/* GSAP: reveal, counter, progress bar, parallax */
if(window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);
 $$('[data-r]').forEach((e,i)=>gsap.from(e,{y:50,opacity:0,duration:.9,delay:(i%3)*.08,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 90%'}}));
 $$('.num').forEach(e=>{const o={v:0};gsap.to(o,{v:+e.dataset.n,duration:1.6,ease:'power2.out',scrollTrigger:{trigger:e,start:'top 92%'},onUpdate:()=>e.textContent=Math.round(o.v)})});
 gsap.to('#bar',{scaleX:1,ease:'none',scrollTrigger:{scrub:.3,start:0,end:'max'}});
 gsap.to('.hero-txt',{yPercent:-18,opacity:.15,ease:'none',scrollTrigger:{trigger:'#home',start:'top top',end:'bottom top',scrub:true}});
 gsap.to('.stage',{yPercent:12,opacity:.2,ease:'none',scrollTrigger:{trigger:'#home',start:'top top',end:'bottom top',scrub:true}});}
/* ID card gantung: fisika pendulum + drag */
(()=>{const A=$('#anc'),g=$('#lan'),c=$('#card');let th=.55,w=0,tg=0,drag=false,lt=performance.now(),ly=scrollY;
 const piv=()=>{const r=A.getBoundingClientRect();return[r.left,r.top]};
 c.addEventListener('pointerdown',e=>{drag=true;tg=th;c.setPointerCapture(e.pointerId);c.classList.add('grab')});
 addEventListener('pointermove',e=>{if(!drag)return;const[x,y]=piv();tg=Math.max(-1.1,Math.min(1.1,-Math.atan2(e.clientX-x,Math.max(e.clientY-y,120))))});
 const up=()=>{drag=false;c.classList.remove('grab')};addEventListener('pointerup',up);addEventListener('pointercancel',up);
 addEventListener('scroll',()=>{w=Math.max(-7,Math.min(7,w+(scrollY-ly)*.004));ly=scrollY},{passive:true});
 (function f(t){const dt=Math.max(.001,Math.min((t-lt)/1000,.03));lt=t;
  if(drag){const n=th+(tg-th)*.35;w=w*.4+(n-th)/dt*.6;th=n}else{w+=(-24*Math.sin(th)-1.1*w)*dt;th+=w*dt}
  g.style.transform='rotate('+(th*57.3)+'deg)';c.style.transform='rotateY('+Math.max(-35,Math.min(35,w*12))+'deg)';requestAnimationFrame(f)})(lt)})();
/* Three.js: bintang + bentuk wireframe, bergerak mengikuti scroll */
(()=>{if(!window.THREE)return;
 const R=new THREE.WebGLRenderer({canvas:$('#bg'),alpha:true,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));
 const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(60,1,.1,200);S.add(C);C.position.z=10;
 const N=1600,p=new Float32Array(N*3);for(let i=0;i<N*3;i++)p[i]=(Math.random()-.5)*(i%3==2?140:70);
 const gm=new THREE.BufferGeometry();gm.setAttribute('position',new THREE.BufferAttribute(p,3));
 const st=new THREE.Points(gm,new THREE.PointsMaterial({color:0xa8ccff,size:.12,transparent:true,opacity:.85}));S.add(st);
 const mat=c=>new THREE.MeshBasicMaterial({color:c,wireframe:true,transparent:true,opacity:.32});
 const k=new THREE.Mesh(new THREE.TorusKnotGeometry(1.6,.42,140,14),mat(0x4f9cff)),o=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),mat(0x9cc7ff)),r=new THREE.Mesh(new THREE.TorusGeometry(1.3,.05,8,60),mat(0x6aa8ff));
 C.add(k,o,r);
 let mx=0,my=0,pr=0,cz=10;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
 const rs=()=>{R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()};rs();addEventListener('resize',rs);
 (function f(t){t*=.001;const m=document.documentElement.scrollHeight-innerHeight;pr=m>0?scrollY/m:0;
  cz+=((10-pr*55)-cz)*.06;C.position.z=cz;C.rotation.y+=(-mx*.25-C.rotation.y)*.05;C.rotation.x+=(-my*.15-C.rotation.x)*.05;
  const s=innerWidth<820?.6:1;
  k.position.set(Math.sin(pr*6.28)*5.5*s,Math.cos(pr*9)*1.6,-11);k.rotation.x=t*.25+pr*8;k.rotation.y=t*.3;
  o.position.set(-Math.sin(pr*6.28)*6*s,Math.sin(pr*7)*2,-8);o.rotation.x=t*.2;o.rotation.y=-t*.35+pr*5;
  r.position.set(Math.cos(pr*5)*4*s,-Math.sin(pr*6)*2.2,-9);r.rotation.x=t*.4;r.rotation.y=t*.2;
  st.rotation.z=t*.01+pr*.6;R.render(S,C);requestAnimationFrame(f)})(0)})();

/* Efek merenggang: teks & objek melar saat mendekati tepi atas/bawah layar + karet elastis di ujung halaman */
(()=>{const hs=$$('.t,#home h1,.ab h3,.two h4'),os_=$$('.cd,.it,.st>div,.lk,.ct>div,.tabs,.lead,.sub,.fm,.ab p,.hero-txt .row,.sk'),A=[...hs.map(e=>[e,1]),...os_.map(e=>[e,0])];
 A.forEach(a=>a[0]._b=parseFloat(getComputedStyle(a[0]).letterSpacing)||0);
 const pg=$('#pg');let ly=scrollY,v=0,o=0,last=0,ty=0;
 const lim=()=>scrollY<=0?1:scrollY>=document.documentElement.scrollHeight-innerHeight-1?-1:0,mo=()=>document.body.classList.contains('mo');
 addEventListener('wheel',e=>{if(mo())return;const l=lim();if((l==1&&e.deltaY<0)||(l==-1&&e.deltaY>0)){o=Math.max(-150,Math.min(150,o-e.deltaY*.4));last=performance.now()}},{passive:true});
 addEventListener('touchstart',e=>ty=e.touches[0].clientY,{passive:true});
 addEventListener('touchmove',e=>{const y=e.touches[0].clientY,dy=y-ty;ty=y;if(mo())return;const l=lim();if((l==1&&dy>0)||(l==-1&&dy<0)){o=Math.max(-150,Math.min(150,o+dy*.6));last=performance.now()}},{passive:true});
 (function f(){const sy=scrollY,vh=innerHeight;v+=((sy-ly)-v)*.2;ly=sy;const vs=Math.min(Math.abs(v)*.004,.1);
  A.forEach(a=>{if(a[0]._s){a[0].style.scale='';if(a[1])a[0].style.letterSpacing='';a[0]._s=0}});
  const R=A.map(a=>a[0].getBoundingClientRect());
  A.forEach((a,i)=>{const e=a[0],r=R[i];if(!r.height)return;const c=(r.top+r.height/2)/vh,d=Math.abs(c-.5)*2;if(d>1.6)return;
   const k=Math.max(0,Math.min(1,(d-.5)/.5)),q=k*k*(3-2*k);
   e.style.transformOrigin=c<.5?'50% 100%':'50% 0';e.style.scale=(1-q*.07-vs*.4)+' '+(1+q*.45+vs);if(a[1])e.style.letterSpacing=(e._b+q*9)+'px';e._s=1});
  if(performance.now()-last>80)o*=.86;if(Math.abs(o)<.3)o=0;
  pg.style.transformOrigin=o>0?'50% 0':'50% 100%';pg.style.transform=o?'translateY('+(o*.3)+'px) scaleY('+(1+Math.abs(o)/500)+')':'';
  requestAnimationFrame(f)})()})();
