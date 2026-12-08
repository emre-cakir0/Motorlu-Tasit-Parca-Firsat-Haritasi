var $=function(s,r){return(r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var NF=new Intl.NumberFormat('tr-TR');
var num=function(v){return v==null||isNaN(v)?'—':NF.format(Math.round(v))};
var dec=function(v,d){return v.toLocaleString('tr-TR',{minimumFractionDigits:d,maximumFractionDigits:d})};
function usd(v){if(v==null||isNaN(v))return'—';var a=Math.abs(v);if(a>=1e12)return dec(v/1e12,1)+' trilyon $';if(a>=1e9)return dec(v/1e9,a>=1e10?0:1)+' mlr $';if(a>=1e6)return dec(v/1e6,a>=1e8?0:1)+' mn $';if(a>=1e3)return Math.round(v/1e3)+' bin $';return Math.round(v)+' $'}
function pc(v,d){if(v==null||isNaN(v))return'—';d=d==null?1:d;return'%'+dec(v*100,d)}
var lerp=function(a,b,t){return a+(b-a)*t};
var STOPS=['#e8eff6','#bfd3e6','#85a8c8','#476f9b','#1b3a5f'];
var hex=function(h){return[1,3,5].map(function(i){return parseInt(h.slice(i,i+2),16)})};
function ramp(t){t=Math.max(0,Math.min(1,t));var x=t*(STOPS.length-1),i=Math.min(STOPS.length-2,Math.floor(x)),f=x-i,a=hex(STOPS[i]),b=hex(STOPS[i+1]);return'rgb('+a.map(function(v,k){return Math.round(lerp(v,b[k],f))}).join(',')+')'}
function pctRank(vals){var idx=vals.map(function(v,i){return[v,i]}).filter(function(x){return x[0]!=null&&!isNaN(x[0])}).sort(function(a,b){return a[0]-b[0]});var out=new Array(vals.length).fill(null);var i=0;while(i<idx.length){var j=i;while(j+1<idx.length&&idx[j+1][0]===idx[i][0])j++;var r=(i+j)/2+1;for(var k=i;k<=j;k++)out[idx[k][1]]=r/idx.length;i=j+1}return out}
function median(a){a=a.filter(function(x){return x!=null}).sort(function(x,y){return x-y});var n=a.length;return n?(n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2):null}
function sum(a){return a.reduce(function(s,x){return s+(x||0)},0)}
var gh=function(v){return v>=1e6?dec(v/1e6,1)+' milyon':v>=1e3?Math.round(v/1e3)+' bin':String(Math.round(v))};

var W=[],E=[],byW={},byE={},nameBy={},PN=window.DP||{},RG=window.DR||[],TD=window.DT||null;
(window.DW||[]).forEach(function(a){var r={i3:a[0],i2:a[1],ad:a[2],bolge:RG[a[3]],yil:a[4],m8708:a[5],mt:a[6],cagr:a[7],p8708:a[8],kucuk:!!a[9],oem:!!a[10],sup:(a[11]||[]).map(function(s){return{i3:s[0],ad:PN[s[0]]||s[0],usd:s[1],p:s[2]}}),trm:a[12]==null?null:a[12],trp:a[13]==null?null:a[13],trt:a[14]==null?null:a[14]};r.yilnot=r.yil===2025?'2025':r.yil+' (2025 raporlanmadı)';W.push(r)});
(window.DE||[]).forEach(function(a){var r={i3:a[0],i2:a[1],ad:a[2],bolge:RG[a[3]],filo:a[4],y10:a[5],cagr:a[6],k1000:a[7],kaynak:a[8]==='A'?'ACEA':'Eurostat',age:a[9],tl:a[10]||[],kucuk:!!a[11],oemu:!!a[12],kisi:!!a[13]};E.push(r)});
W.forEach(function(r){byW[r.i2]=r;nameBy[r.i3]=r.ad});
E.forEach(function(r){byE[r.i2]=r;nameBy[r.i3]=r.ad});
var iso2of=function(i3){return(W.find(function(r){return r.i3===i3})||E.find(function(r){return r.i3===i3})||{}).i2};
var yrMark=function(r){return r.yil&&r.yil!==2025?'*':''};

function eurScores(w){var rows=E.filter(function(r){return r.filo>0});
 var pb=pctRank(rows.map(function(r){return Math.log(r.filo)})),py=pctRank(rows.map(function(r){return r.y10})),pg=pctRank(rows.map(function(r){return r.cagr}));
 rows.forEach(function(r,i){var c=[[pb[i],w[0]],[py[i],w[1]],[pg[i],w[2]]].filter(function(x){return x[0]!=null&&x[1]>0});var d=sum(c.map(function(x){return x[1]}));r._s=(d>0&&c.length>=2&&py[i]!=null)?100*sum(c.map(function(x){return x[0]*x[1]}))/d:null});
 return rows}
eurScores([40,40,20]).forEach(function(r){r.skor=r._s});

function bars(items,o){o=o||{};var w=o.w||560,lh=o.lh||24,lab=o.lab||130,n=items.length,h=n*lh+8,fmt=o.fmt||num;var mx=o.max||Math.max.apply(null,items.map(function(i){return i.v}).concat([1e-9]));
 var rsv=Math.max(60,Math.max.apply(null,items.map(function(i){return String(i.t||fmt(i.v)).length}).concat([0]))*6.3+14);
 var s='<svg viewBox="0 0 '+w+' '+h+'" width="100%" role="img">';
 items.forEach(function(it,i){var y=4+i*lh,bw=Math.max(1,(w-lab-rsv)*Math.max(0,it.v)/mx);var t=esc(it.t||fmt(it.v));
  s+='<text x="'+(lab-8)+'" y="'+(y+lh*.66)+'" text-anchor="end" style="fill:'+(it.hl?'#1f3a5f':'#5f5f5a')+';font-size:12px">'+esc(it.l)+'</text><rect x="'+lab+'" y="'+(y+3)+'" width="'+bw+'" height="'+(lh-8)+'" rx="3" fill="'+(it.c||o.color||'#1f3a5f')+'" opacity="'+(it.dim?.45:1)+'"><title>'+esc(it.l)+': '+t+'</title></rect><text x="'+(lab+bw+6)+'" y="'+(y+lh*.66)+'" style="font-size:11.5px;fill:#1c1c1a">'+t+'</text>'});
 return s+'</svg>'}
function niceTicks(a,b,n){n=n||5;var st=(b-a)/n,p=Math.pow(10,Math.floor(Math.log10(st))),m=st/p,f=m<1.5?1:m<3?2:m<7?5:10,s=f*p,t=[];for(var v=Math.ceil(a/s)*s;v<=b+1e-9;v+=s)t.push(+v.toFixed(10));return t}

function quad(pts,o){
 var w=o.w||820,h=o.h||540,m={l:80,r:76,t:34,b:58};var L=m.l,R=w-m.r,T=m.t,B=h-m.b;
 var x0=o.xd[0],x1=o.xd[1],y0=o.yd[0],y1=o.yd[1],X=o.logx?Math.log10:function(v){return v},Y=o.logy?Math.log10:function(v){return v};
 var px=function(v){return L+(X(v)-X(x0))/(X(x1)-X(x0))*(R-L)},py=function(v){return B-(Y(v)-Y(y0))/(Y(y1)-Y(y0))*(B-T)};
 var cx=px(o.xT),cy=py(o.yT);
 var s='<svg class="quad" viewBox="0 0 '+w+' '+h+'" width="100%" role="img" aria-label="'+esc(o.aria||'')+'">';
 var rc={tl:[L,T,cx-L,cy-T],tr:[cx,T,R-cx,cy-T],bl:[L,cy,cx-L,B-cy],br:[cx,cy,R-cx,B-cy]};
 Object.keys(rc).forEach(function(k){var r=rc[k],q=o.q[k];s+='<rect x="'+r[0].toFixed(1)+'" y="'+r[1].toFixed(1)+'" width="'+r[2].toFixed(1)+'" height="'+r[3].toFixed(1)+'" fill="'+(q.hl?'rgba(31,58,95,.08)':'rgba(0,0,0,.02)')+'"'+(q.hl?' stroke="rgba(31,58,95,.35)" stroke-width="1.2"':'')+'/>'});
 o.xt.forEach(function(t){var xx=px(t.v);s+='<line class="gl" x1="'+xx.toFixed(1)+'" x2="'+xx.toFixed(1)+'" y1="'+T+'" y2="'+B+'"/><text x="'+xx.toFixed(1)+'" y="'+(B+17)+'" text-anchor="middle">'+t.l+'</text>'});
 o.yt.forEach(function(t){var yy=py(t.v);s+='<line class="gl" x1="'+L+'" x2="'+R+'" y1="'+yy.toFixed(1)+'" y2="'+yy.toFixed(1)+'"/><text x="'+(L-8)+'" y="'+(yy+4).toFixed(1)+'" text-anchor="end">'+t.l+'</text>'});
 s+='<line x1="'+cx.toFixed(1)+'" x2="'+cx.toFixed(1)+'" y1="'+T+'" y2="'+B+'" stroke="#8b8b85" stroke-width="1.3" stroke-dasharray="6 5" opacity=".8"/><line x1="'+L+'" x2="'+R+'" y1="'+cy.toFixed(1)+'" y2="'+cy.toFixed(1)+'" stroke="#8b8b85" stroke-width="1.3" stroke-dasharray="6 5" opacity=".8"/>';
 s+='<text x="'+cx.toFixed(1)+'" y="'+(T-10)+'" text-anchor="middle" class="qtag">'+(o.xTl||'')+'</text><text x="'+(R+8)+'" y="'+(cy-2).toFixed(1)+'" text-anchor="start" class="qtag">'+(o.yTl||[]).map(function(t,i){return'<tspan x="'+(R+8)+'" dy="'+(i?12:0)+'">'+t+'</tspan>'}).join('')+'</text>';
 var ql=function(k,x,y,a){var q=o.q[k];return'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'" class="qt'+(q.hl?' hl':'')+'">'+q.t+'</text><text x="'+x+'" y="'+(y+14)+'" text-anchor="'+a+'" class="qs">'+q.s+'</text>'};
 s+=ql('tl',L+12,T+20,'start')+ql('tr',R-12,T+20,'end')+ql('bl',L+12,B-28,'start')+ql('br',R-12,B-28,'end');
 s+='<text x="'+L+'" y="'+(h-8)+'" text-anchor="start" class="qa">'+(o.xlL||'')+'</text><text x="'+((L+R)/2).toFixed(1)+'" y="'+(h-8)+'" text-anchor="middle" class="qa b">'+(o.xl||'')+'</text><text x="'+R+'" y="'+(h-8)+'" text-anchor="end" class="qa">'+(o.xlR||'')+'</text><text transform="translate(13 '+((T+B)/2).toFixed(1)+') rotate(-90)" text-anchor="middle" class="qa">'+(o.yl||'')+'</text>';
 var C=pts.map(function(p){return{x:px(p.x),y:py(p.y),r:p.r}});
 var order=pts.map(function(p,i){return i}).sort(function(a,b){return pts[b].r-pts[a].r});
 order.forEach(function(i){var p=pts[i],c=C[i];s+='<circle class="qd" data-k="'+i+'" cx="'+c.x.toFixed(1)+'" cy="'+c.y.toFixed(1)+'" r="'+p.r.toFixed(1)+'" fill="'+p.c+'" fill-opacity="'+(p.hl?.9:.78)+'" stroke="#fff" stroke-width="1"/>'});
 var boxes=[{x:L+6,y:T+4,w:250,h:34},{x:R-256,y:T+4,w:250,h:34},{x:L+6,y:B-40,w:250,h:34},{x:R-256,y:B-40,w:250,h:34}],inter=function(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y};
 var hitc=function(c,b){var nx=Math.max(b.x,Math.min(c.x,b.x+b.w)),ny=Math.max(b.y,Math.min(c.y,b.y+b.h));return Math.hypot(c.x-nx,c.y-ny)<c.r};
 var lab=[];
 var place=function(i,strict){var p=pts[i],c=C[i],tw=p.lab.length*6.1+4,th=14,r=p.r;
  var cand=[[r+4,4,'start'],[-(r+4),4,'end'],[0,-(r+5),'middle'],[0,r+15,'middle'],[r+3,-r+2,'start'],[-(r+3),-r+2,'end'],[r+3,r+11,'start'],[-(r+3),r+11,'end']];
  for(var q=0;q<cand.length;q++){var dx=cand[q][0],dy=cand[q][1],a=cand[q][2],bx=a==='start'?c.x+dx:a==='end'?c.x+dx-tw:c.x+dx-tw/2,b={x:bx,y:c.y+dy-11,w:tw,h:th};
   if(b.x<L+2||b.x+b.w>R-2||b.y<T+2||b.y+b.h>B-2)continue;
   if(boxes.some(function(z){return inter(z,b)}))continue;
   if(strict&&C.some(function(cc,j){return j!==i&&hitc(cc,b)}))continue;
   boxes.push(b);lab.push({i:i,x:c.x+dx,y:c.y+dy,a:a});return true}return false};
 var byPri=pts.map(function(p,i){return i}).filter(function(i){return pts[i].lab}).sort(function(a,b){return(pts[b].pri||0)-(pts[a].pri||0)});
 var left=[];byPri.forEach(function(i){if(!place(i,true))left.push(i)});left.forEach(function(i){if(pts[i].must)place(i,false)});
 lab.forEach(function(l){var p=pts[l.i];s+='<text x="'+l.x.toFixed(1)+'" y="'+l.y.toFixed(1)+'" text-anchor="'+l.a+'" class="ql'+(p.hl?' hl':'')+'">'+esc(p.lab)+'</text>'});
 return s+'</svg>'}

function placeTip(html,ev){var t=$('#tip');t.innerHTML=html;t.classList.add('on');var r=t.getBoundingClientRect();var x=ev.clientX+18,y=ev.clientY+14;if(x+r.width>innerWidth-10)x=ev.clientX-r.width-18;if(y+r.height>innerHeight-10)y=Math.max(10,innerHeight-r.height-10);t.style.left=x+'px';t.style.top=y+'px'}
function hideTip(){var t=$('#tip');if(t)t.classList.remove('on')}
function bindQuad(box,pts){var svg=box&&box.querySelector?box.querySelector('svg.quad'):null;if(!svg)return;
 svg.onmousemove=function(e){var d=e.target.closest('.qd');if(!d){hideTip();return}placeTip(pts[+d.dataset.k].tip,e)};svg.onmouseleave=hideTip}
function tipPt(name,sub,rows){return'<h4>'+esc(name)+'</h4><div class="sub">'+esc(sub)+'</div>'+rows.map(function(r){return'<div class="row"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>'}).join('')}
function guideHTML(g){return'<div class="guide"><div class="gblk"><h4>Nasıl okunur?</h4><ol>'+g.how.map(function(x){return'<li>'+x+'</li>'}).join('')+'</ol></div>'+
 '<div class="gblk"><h4>Balonlar</h4>'+g.legend.map(function(l){return'<div class="lg"><i class="gd" style="background:'+l[0]+';'+(l[2]||'')+'"></i><span>'+l[1]+'</span></div>'}).join('')+'<p class="note">'+g.sizeNote+'</p></div>'+
 '<div class="gblk"><h4>'+g.listTitle+'</h4>'+(g.list.length?g.list.map(function(r){return'<div class="qrow"><span class="qn">'+esc(r.n)+'</span><span class="qv">'+r.v+'</span><span class="qs2">'+r.s+'</span></div>'}).join(''):'<p class="note">Bu köşede ülke yok.</p>')+(g.note?'<p class="note" style="margin-top:8px">'+g.note+'</p>':'')+'</div></div>'}
function kpi(l,v,s){return'<div class="card kpi"><div class="l">'+l+'</div><div class="v">'+v+'</div><div class="s">'+(s||'')+'</div></div>'}
function chips(r){return[r.kucuk&&'<span class="chip w">KÜÇÜK PAZAR</span>',r.oem&&'<span class="chip w">OEM OLASI</span>',r.oemu&&'<span class="chip w">OEM ÜRETİM ÜLKESİ</span>',r.kisi&&'<span class="chip w">KİŞİ BAŞI YÜKSEK</span>'].filter(Boolean).join('')}

function lines(series,o){o=o||{};var w=o.w||640,h=o.h||300,m={l:56,r:90,t:12,b:28};var all=series.reduce(function(a,s){return a.concat(s.pts.filter(function(p){return p[1]!=null}))},[]);var xs=all.map(function(p){return p[0]}),ys=all.map(function(p){return p[1]});
 var x0=Math.min.apply(null,xs),x1=Math.max.apply(null,xs),y0=o.zero?0:Math.min.apply(null,ys)*.95,y1=Math.max.apply(null,ys)*1.05;
 var px=function(v){return m.l+(v-x0)/(x1-x0||1)*(w-m.l-m.r)},py=function(v){return h-m.b-(v-y0)/(y1-y0||1)*(h-m.t-m.b)};var s='<svg viewBox="0 0 '+w+' '+h+'" width="100%" role="img">';
 niceTicks(y0,y1,4).forEach(function(t){s+='<line class="gl" x1="'+m.l+'" x2="'+(w-m.r)+'" y1="'+py(t)+'" y2="'+py(t)+'"/><text x="'+(m.l-8)+'" y="'+(py(t)+4)+'" text-anchor="end">'+(o.fy?o.fy(t):num(t))+'</text>'});
 for(var x=x0;x<=x1;x++)s+='<text x="'+px(x)+'" y="'+(h-8)+'" text-anchor="middle">'+x+'</text>';
 var cols=['#1f3a5f','#476f9b','#b4533c','#2f7d6d','#8b97a5','#85a8c8'];
 series.forEach(function(se,i){var c=se.c||cols[i%cols.length];var pts=se.pts.filter(function(p){return p[1]!=null});s+='<polyline fill="none" stroke="'+c+'" stroke-width="2.4" stroke-linejoin="round" points="'+pts.map(function(p){return px(p[0]).toFixed(1)+','+py(p[1]).toFixed(1)}).join(' ')+'"/>';
  pts.forEach(function(p){s+='<circle cx="'+px(p[0])+'" cy="'+py(p[1])+'" r="3" fill="'+c+'"><title>'+esc(se.n)+' '+p[0]+': '+(o.fy?o.fy(p[1]):num(p[1]))+'</title></circle>'});
  var l=pts[pts.length-1];if(l)s+='<text x="'+(px(l[0])+8)+'" y="'+(py(l[1])+4)+'" style="fill:'+c+';font-weight:600">'+esc(se.n)+'</text>'});
 return s+'</svg>'}

function stacked(rows,o){o=o||{};var w=o.w||620,lh=o.lh||22,lab=120,h=rows.length*lh+30;var cols=['#dbe6f0','#b4cbe0','#85a8c8','#476f9b','#1b3a5f'],names=['<2 yıl','2–5','5–10','10–20','20+ yıl'];
 var s='<svg viewBox="0 0 '+w+' '+h+'" width="100%" role="img">';names.forEach(function(n,i){s+='<rect x="'+(lab+i*92)+'" y="2" width="10" height="10" rx="2" fill="'+cols[i]+'"/><text x="'+(lab+i*92+14)+'" y="11">'+n+'</text>'});
 rows.forEach(function(r,i){var y=22+i*lh;s+='<text x="'+(lab-8)+'" y="'+(y+lh*.66)+'" text-anchor="end" style="font-size:12px">'+esc(r.l)+(r.mark||'')+'</text>';var x=lab,bw=w-lab-10;
  if(r.a&&r.a.length===5){var tot=sum(r.a);r.a.forEach(function(v,k){var ww=bw*v/tot;s+='<rect x="'+x+'" y="'+(y+2)+'" width="'+Math.max(0,ww-.5)+'" height="'+(lh-6)+'" fill="'+cols[k]+'"><title>'+esc(r.l)+' '+names[k]+': '+pc(v/tot)+'</title></rect>';x+=ww})}
  else{var p=r.y10;s+='<rect x="'+lab+'" y="'+(y+2)+'" width="'+bw*(1-p)+'" height="'+(lh-6)+'" fill="#dbe6f0"><title>'+esc(r.l)+' 10 yıl altı: '+pc(1-p)+'</title></rect><rect x="'+(lab+bw*(1-p))+'" y="'+(y+2)+'" width="'+bw*p+'" height="'+(lh-6)+'" fill="'+cols[3]+'"><title>'+esc(r.l)+' 10+ yıl: '+pc(p)+'</title></rect>'}});
 return s+'</svg>'}

var K=170,RAD=Math.PI/180,GEO=null,PATHS={},CEN={};
function proj(lon,lat){var l=lon*RAD,p=lat*RAD,p2=p*p,p4=p2*p2;var x=l*(0.8707-0.131979*p2+p4*(-0.013791+p4*(0.003971*p2-0.001529*p4)));var y=p*(1.007226+p2*(0.015085+p4*(-0.044475+0.028874*p2-0.005916*p4)));return[x*K,-y*K]}
function buildPaths(){PATHS={};GEO.features.forEach(function(f){var id=f.properties.id;if(!id||id==='AQ')return;var polys=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;var d='';polys.forEach(function(p){p.forEach(function(ring){d+='M'+ring.map(function(c){var q=proj(c[0],c[1]);return q[0].toFixed(1)+' '+q[1].toFixed(1)}).join('L')+'Z'})});PATHS[id]={d:d,name:f.properties.name}})}
function computeCen(){CEN={};GEO.features.forEach(function(f){var polys=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;var best=null;polys.forEach(function(p){if(!best||p[0].length>best.length)best=p[0]});if(!best)return;var x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;best.forEach(function(c){x0=Math.min(x0,c[0]);x1=Math.max(x1,c[0]);y0=Math.min(y0,c[1]);y1=Math.max(y1,c[1])});CEN[f.properties.id]=[(x0+x1)/2,(y0+y1)/2]})}
function loadGeo(ok,fail){var u1='https://unpkg.com/@amcharts/amcharts4-geodata@4.1.28/worldLow.js',u2='https://cdn.jsdelivr.net/npm/@amcharts/amcharts4-geodata@4.1.28/worldLow.js';
 import(u1).then(function(m){GEO=m.default;buildPaths();computeCen();ok()}).catch(function(){import(u2).then(function(m){GEO=m.default;buildPaths();computeCen();ok()}).catch(function(e){if(fail)fail(String(e))})})}
function pageHead(eyebrow,title){return'<div class="hd"><div><div class="eyebrow">'+eyebrow+'</div><h1>'+title+'</h1></div></div>'}
document.body.insertAdjacentHTML('beforeend','<div id="tip"></div>');
