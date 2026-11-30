/* Jaring laba-laba realistis di sudut-sudut halaman (SVG, acak tetap per seed) */
(()=>{const NS='http://www.w3.org/2000/svg',Rr=430;
 const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
 function web(seed){const r=rng(seed),n=10+Math.floor(r()*3),m=11,ang=[],len=[];
  for(let i=0;i<n;i++){ang.push(i/(n-1)*Math.PI/2+(i&&i<n-1?(r()-.5)*.11:0));len.push(Rr*(.84+r()*.16))}
  const P=(i,f)=>[Math.cos(ang[i])*len[i]*f*(1+(r()-.5)*.03),Math.sin(ang[i])*len[i]*f*(1+(r()-.5)*.03)];
  let sp='',ring='',dew='';
  ang.forEach((a,i)=>sp+='M0 0L'+(Math.cos(a)*len[i]).toFixed(1)+' '+(Math.sin(a)*len[i]).toFixed(1));
  for(let k=1;k<=m;k++){const f=Math.pow(k/m,1.1);let prev=P(0,f);
   for(let i=1;i<n;i++){const q=P(i,f),mxp=(prev[0]+q[0])/2,myp=(prev[1]+q[1])/2,sag=.84-r()*.05;
    ring+='M'+prev[0].toFixed(1)+' '+prev[1].toFixed(1)+'Q'+(mxp*sag).toFixed(1)+' '+(myp*sag).toFixed(1)+' '+q[0].toFixed(1)+' '+q[1].toFixed(1);
    if(r()<.07)dew+='<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="'+(1.4+r()*1.2).toFixed(1)+'" fill="#fff" opacity=".85"/>';prev=q}}
  let loose='';for(let j=0;j<3;j++){const a=r()*Math.PI/2,L=Rr*(1.02+r()*.1);loose+='M0 0Q'+(Math.cos(a)*L*.5+(r()-.5)*30).toFixed(1)+' '+(Math.sin(a)*L*.5+(r()-.5)*30).toFixed(1)+' '+(Math.cos(a)*L).toFixed(1)+' '+(Math.sin(a)*L).toFixed(1)}
  return '<path d="'+sp+loose+'" stroke="#fff" stroke-width=".9" fill="none" opacity=".78"/><path d="'+ring+'" stroke="#fff" stroke-width=".65" fill="none" opacity=".6"/>'+dew}
 const put=(sel,pos,seed)=>{const host=document.querySelector(sel);if(!host)return;const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 '+Rr+' '+Rr);s.setAttribute('class','web '+pos);s.setAttribute('aria-hidden','true');s.innerHTML=web(seed);host.prepend(s)};
 put('#home','tl',7);put('#about','tr',19);put('#portfolio','bl',31);put('#contact','tr',43);put('footer','br',57);
})();
