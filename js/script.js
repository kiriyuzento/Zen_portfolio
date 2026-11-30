const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* Nav scroll-spy */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('#nv a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{threshold:.45});
$$('section').forEach(s=>io.observe(s));
/* Tabs + lightbox */
$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button,.pn').forEach(x=>x.classList.remove('on'));b.classList.add('on');$('#'+b.dataset.t).classList.add('on')});
$$('.pn:not(#p1) .cd img').forEach(i=>i.onclick=()=>{$('#lb img').src=i.src;$('#lb').classList.add('on')});$('#lb').onclick=()=>$('#lb').classList.remove('on');
/* Kontak (mailto) + komentar (tersimpan di browser) */
$('#send').onclick=()=>{const n=$('#fn').value,e=$('#fe').value,m=$('#fm').value;location.href='mailto:muhammadilhamalbar@gmail.com?subject='+encodeURIComponent('Pesan dari '+n)+'&body='+encodeURIComponent(m+'\n\n'+n+' ('+e+')')};
/* Komentar: tersimpan di browser ini · bisa dihapus & diedit 1x */
let cm=[];try{cm=JSON.parse(localStorage.getItem('cm')||'[]')}catch(e){}
cm.forEach((c,i)=>{c.id=c.id||'o'+i+'_'+c.d});
const sv=()=>{try{localStorage.setItem('cm',JSON.stringify(cm))}catch(e){}};
const fd=t=>new Date(t).toLocaleString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'}).replace(/\./g,':');
const mk=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;return e};
function edt(c,p,ac){const ta=mk('textarea','', 'eta'),sb=mk('button','Simpan'),cb=mk('button','Batal');ta.value=c.t;p.replaceWith(ta);ac.innerHTML='';ac.append(sb,cb);ta.focus();cb.onclick=rc;
 sb.onclick=()=>{const v=ta.value.trim();if(!v)return;if(v!==c.t){c.t=v;c.e=Date.now();sv()}rc()}}
function rc(){$('#cn').textContent=cm.length;const L=$('#cl');L.innerHTML='';
 cm.slice().reverse().forEach(c=>{const d=mk('div','','cm'),t=mk('div','','cb2'),p=mk('p',c.t),ac=mk('div','','ac');p.style.color='var(--mu)';
  t.append(mk('b',c.n),mk('small',fd(c.d)),p);if(c.e)t.append(mk('small','✎ Diedit: '+fd(c.e),'ed'));
  if(!c.e){const eb=mk('button','Edit');eb.onclick=()=>edt(c,p,ac);ac.append(eb)}
  const db=mk('button','Hapus');db.onclick=()=>{if(confirm('Hapus komentar ini?')){cm=cm.filter(x=>x.id!==c.id);sv();rc()}};ac.append(db);
  t.append(ac);d.append(mk('i',c.n[0].toUpperCase()),t);L.append(d)})}
$('#cs').onclick=()=>{const n=$('#cu').value.trim(),t=$('#ct').value.trim();if(!n||!t)return;cm.push({id:'c'+Date.now()+Math.random(),n,t,d:Date.now()});sv();$('#cu').value=$('#ct').value='';rc()};rc();

/* Details project (modal galeri) + tilt kartu */
const D={
d1:{t:'Desain Visual Tabligh Akbar',x:'Rangkaian desain visual untuk Tabligh Akbar SC Aljabar HMJ Matematika FMIPA UNM (13 Desember 2025, Masjid Ulil Albab UNM Parangtambung), mencakup desain countdown dan template live report.',c:['Graphic Design','Countdown','Live Report'],g:[['cd','Hasil karya: Desain Countdown','Visual hitung mundur "Hari lagi" menjelang acara, dengan angka besar sebagai pusat perhatian.'],['bcd','Bukti pengerjaan: Canva','Tampilan proyek countdown di Canva yang terdiri dari beberapa halaman hitung mundur.'],['lt','Hasil karya: Template Live Report','Template Instagram Story berisi tema, hari/tanggal, tempat, agenda, dan frame siaran langsung.'],['blt','Bukti pengerjaan: Canva','Tampilan proyek live report Tabligh Akbar di Canva beserta halaman-halamannya.']]},
d2:{t:'Template Live Report Daurah Desain',x:'Template desain live report yang dibuat selama kegiatan Daurah Desain SC Aljabar HMJ Matematika FMIPA UNM berlangsung, bertema "Dari Niat ke Karya: Mengubah Ide Dakwah Menjadi Desain Inspiratif".',c:['Template','Live Report','Content Editing'],g:[['ld','Hasil karya: Template Live Report','Template Instagram Story bergaya komik dengan frame live, informasi acara, dan kontak organisasi.'],['bld','Bukti pengerjaan: Canva','Tampilan proyek live report Daurah Desain di Canva beserta halaman-halamannya.']]},
d4:{t:'Spanduk Toko "Ilham Rahmat"',x:'Dua spanduk untuk toko keluarga sendiri. Satu memuat nama toko, logo IR, dan layanan pembayaran digital (ShopeePay, DANA, QRIS, GoPay, transfer bank) beserta pulsa, token listrik, dan alat tulis; satu lagi menampilkan menu Mini Cafe lengkap dengan foto makanan dan minuman. Dominasi merah dan teks tebal membuatnya mudah terbaca dari jauh.',c:['Banner Design','Print','Branding','Canva'],g:[['sp1','Hasil karya: Spanduk Layanan Toko','Spanduk utama berisi nama toko, layanan pembayaran digital, pulsa, token listrik, transfer/tarik tunai, top up, dan alat tulis.',1],['bsp1','Bukti pengerjaan: Canva','Proses penyusunan spanduk layanan toko di Canva.'],['sp2','Hasil karya: Spanduk Mini Cafe','Daftar menu makanan dan minuman dengan foto produk serta lokasi di Simpang Tiga, Tarumpakkae.',1],['bsp2','Bukti pengerjaan: Canva','Proses penyusunan spanduk Mini Cafe di Canva.']]},
d3:{t:'AI Visual & Prompt Engineering',x:'Eksplorasi riset pasar dan penyusunan prompt yang detail untuk menghasilkan visual AI yang sesuai kebutuhan.',c:['Prompt Engineering','Market Research','AI Visual Creation'],g:[]}};
const dm=$('#dm'),cd=()=>{dm.classList.remove('on');document.body.classList.remove('mo')};
function od(k){const d=D[k],g=$('#dg');$('#dt').textContent=d.t;$('#dx').textContent=d.x;$('#dc').innerHTML=d.c.map(c=>'<span class="ch">'+c+'</span>').join('');g.innerHTML='';
 d.g.forEach(([i,a,b,w])=>{const f=document.createElement('figure');f.className=w?'fw':a.indexOf('Bukti')==0?'wd':'';const im=document.createElement('img'),c=document.createElement('figcaption'),B=document.createElement('b'),S=document.createElement('span');im.src=$('#im-'+i).src;im.alt=a;im.onclick=()=>{$('#lb img').src=im.src;$('#lb').classList.add('on')};B.textContent=a;S.textContent=b;c.append(B,S);f.append(im,c);g.append(f)});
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
