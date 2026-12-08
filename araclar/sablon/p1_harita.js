var ST={layer:'top',region:'dunya',sel:null,view:'globe'};
var LAYERS={
 top:{n:'Toplam ithalat',sub:'Dünya · tüm mallar',get:function(c){return byW[c]?byW[c].mt:null},t:function(v){return(Math.log10(v)-8.3)/(12.6-8.3)},lo:'200 mn $',hi:'3,5 trilyon $'},
 fir:{n:'Fırsat skoru',sub:'Avrupa · filo tabanlı',get:function(c){return byE[c]?byE[c].skor:null},t:function(v){return v/100},lo:'0',hi:'100'},
 ith:{n:'Parça ithalatı (HS 8708)',sub:'Dünya',get:function(c){return byW[c]?byW[c].m8708:null},t:function(v){return(Math.log10(v)-6.5)/(10.7-6.5)},lo:'3 mn $',hi:'50 mlr $'},
 tr:{n:'Türkiye\'nin payı',sub:'Dünya · parça ithalatında',get:function(c){return c==='TR'?null:byW[c]?byW[c].trp:null},t:function(v){return Math.sqrt(Math.min(v,.3)/.3)},lo:'%0',hi:'%30+'}
};
var TRX=function(){return TD?TD.g[0][2][3]+TD.g[0][3][3]:null};
var REG={dunya:{n:'Dünya',b:[-170,-56,180,80]},avrupa:{n:'Avrupa',b:[-13,34,46,71]},mena:{n:'Orta Doğu & K. Afrika',b:[-20,8,66,42]},afrika:{n:'Sahra Altı Afrika',b:[-20,-36,52,18]},asya:{n:'Asya',b:[58,-11,150,56]},amerika:{n:'Amerika',b:[-128,-56,-32,58]}};
var REGV={dunya:{lon:15,lat:22,s:1},avrupa:{lon:14,lat:52,s:2.2},mena:{lon:35,lat:27,s:1.65},afrika:{lon:20,lat:0,s:1.25},asya:{lon:100,lat:30,s:1.4},amerika:{lon:-78,lat:10,s:1.02}};
var GX=422,GY=289,GR=254;
var WIN={w:836,h:588};
function vbFor(key){var b=REG[key].b;var p1=proj(b[0],b[3]),p2=proj(b[2],b[1]);var x0=Math.min(p1[0],p2[0]),x1=Math.max(p1[0],p2[0]),y0=Math.min(p1[1],p2[1]),y1=Math.max(p1[1],p2[1]);
 for(var lon=b[0];lon<=b[2];lon+=5){[b[1],b[3]].forEach(function(la){var q=proj(lon,la);x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])})}
 var pad=key==='dunya'?8:14;x0-=pad;x1+=pad;y0-=pad;y1+=pad;var w=x1-x0,h=y1-y0,ar=WIN.w/WIN.h;if(w/h<ar){var nw=h*ar;x0-=(nw-w)/2;w=nw}else{var nh=w/ar;y0-=(nh-h)/2;h=nh}return[x0,y0,w,h]}
function colorFor(c){var L=LAYERS[ST.layer],v=L.get(c);if(v==null||isNaN(v))return(c in byW||c in byE)?'#d6d6d0':'#e4e7ea';return ramp(L.t(v))}

var GL={lon:15,lat:22,s:1,t:null,hover:false,drag:false,anim:false,dirty:true,feat:[],els:{},moved:0,started:false};
GL.t=Object.assign({},REGV.dunya);
function buildGlobe(){
 GL.feat=GEO.features.filter(function(f){return f.properties.id&&f.properties.id!=='AQ'}).map(function(f){var polys=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;var rings=[];polys.forEach(function(p){p.forEach(function(r){rings.push(r.map(function(c){var la=c[1]*RAD;return[c[0]*RAD,Math.sin(la),Math.cos(la)]}))})});return{id:f.properties.id,rings:rings}});
 $('#gcountries').innerHTML=GL.feat.map(function(f){return'<path class="country gcountry" data-c="'+f.id+'" fill="#d6d6d0"/>'}).join('');
 GL.els={};$$('#gcountries path').forEach(function(p){GL.els[p.dataset.c]=p});GL.dirty=true}
var GRAT=(function(){var L=[],a,b,pts;for(a=-180;a<180;a+=30){pts=[];for(b=-80;b<=80;b+=5)pts.push([a,b]);L.push(pts)}for(a=-60;a<=60;a+=30){pts=[];for(b=-180;b<=180;b+=5)pts.push([b,a]);L.push(pts)}return L})();
function gpt(lon,lat,l0,sp0,cp0,R){var dl=lon*RAD-l0,la=lat*RAD,x=Math.cos(la)*Math.sin(dl),y=cp0*Math.sin(la)-sp0*Math.cos(la)*Math.cos(dl),z=sp0*Math.sin(la)+cp0*Math.cos(la)*Math.cos(dl);return{x:GX+R*x,y:GY-R*y,v:z>=0}}
function renderGlobe(){var R=GR*GL.s,l0=GL.lon*RAD,p0=GL.lat*RAD,sp0=Math.sin(p0),cp0=Math.cos(p0);
 $('#gsphere').setAttribute('r',R);$('#gshade').setAttribute('r',R);$('#ghi').setAttribute('r',R);$('#gatm').setAttribute('r',R*1.075);
 var sh=$('#gshadow');sh.setAttribute('cy',GY+R+14);sh.setAttribute('rx',R*.78);sh.style.opacity=Math.max(0,Math.min(1,1.9-GL.s*1.2));
 var gd='';GRAT.forEach(function(ln){var on=false;ln.forEach(function(q){var t=gpt(q[0],q[1],l0,sp0,cp0,R);if(t.v){gd+=(on?'L':'M')+t.x.toFixed(1)+' '+t.y.toFixed(1);on=true}else on=false})});$('#ggrat').setAttribute('d',gd);
 (GL.pins||[]).forEach(function(pn){var t=gpt(pn.lon,pn.lat,l0,sp0,cp0,R),el=pn.el;if(!el)return;if(t.v&&Math.hypot(t.x-GX,t.y-GY)<R*.97){el.setAttribute('transform','translate('+t.x.toFixed(1)+' '+t.y.toFixed(1)+')');el.style.display=''}else el.style.display='none'});
 GL.feat.forEach(function(f){var d='';f.rings.forEach(function(ring){var vis=false,s='';for(var i=0;i<ring.length;i++){var q=ring[i],dl=q[0]-l0,cd=Math.cos(dl);var x=q[2]*Math.sin(dl),y=cp0*q[1]-sp0*q[2]*cd;if(sp0*q[1]+cp0*q[2]*cd>=0)vis=true;else{var n=Math.hypot(x,y)||1;x/=n;y/=n}s+=(i?'L':'M')+(GX+R*x).toFixed(1)+' '+(GY-R*y).toFixed(1)}if(vis)d+=s+'Z'});GL.els[f.id].setAttribute('d',d)})}
function loop(){
 if(ST.view==='globe'&&GL.feat.length){var ch=false,T=GL.t;
  if(GL.anim){var dl=((T.lon-GL.lon+540)%360)-180;GL.lon+=dl*.08;GL.lat+=(T.lat-GL.lat)*.08;GL.s+=(T.s-GL.s)*.08;ch=true;if(Math.abs(dl)<.05&&Math.abs(T.lat-GL.lat)<.05&&Math.abs(T.s-GL.s)<.003)GL.anim=false}
  else if(ST.region==='dunya'&&!GL.hover&&!GL.drag&&!matchMedia('(prefers-reduced-motion:reduce)').matches){GL.lon+=.07;T.lon=GL.lon;ch=true}
  if(ch||GL.dirty){renderGlobe();GL.dirty=false}}
 requestAnimationFrame(loop)}
function selectCountry(c){if(!(byW[c]||byE[c]))return;ST.sel=c;$$('.country').forEach(function(p){p.classList.toggle('sel',p.dataset.c===c)});selCard()}
function bindGlobe(){var svg=$('#gsvg'),box=$('#view-globe'),sx=0,sy=0;
 svg.addEventListener('pointerdown',function(e){GL.drag=true;GL.anim=false;var hn=$('#ghint');if(hn)hn.style.opacity=0;sx=e.clientX;sy=e.clientY;GL.moved=0});
 addEventListener('pointermove',function(e){if(!GL.drag)return;var dx=e.clientX-sx,dy=e.clientY-sy;GL.moved+=Math.abs(dx)+Math.abs(dy);sx=e.clientX;sy=e.clientY;var k=.24/GL.s;GL.lon-=dx*k;GL.lat=Math.max(-75,Math.min(75,GL.lat+dy*k));GL.t.lon=GL.lon;GL.t.lat=GL.lat;GL.dirty=true;hideTip()});
 addEventListener('pointerup',function(){GL.drag=false});
 box.addEventListener('pointerenter',function(){GL.hover=true});box.addEventListener('pointerleave',function(){GL.hover=false;hideTip()});
 var g=$('#gcountries');
 g.addEventListener('mousemove',function(e){if(GL.drag)return;var p=e.target.closest('.country');if(!p){hideTip();return}showTip(p.dataset.c,e)});
 g.addEventListener('click',function(e){if(GL.moved>6)return;var p=e.target.closest('.country');if(p)selectCountry(p.dataset.c)})}
function drawMap(){
 var g=$('#countries'),h='';Object.keys(PATHS).forEach(function(id){h+='<path class="country" data-c="'+id+'" d="'+PATHS[id].d+'" fill="#d6d6d0"/>'});g.innerHTML=h;
 buildGlobe();paintMap();setView(ST.region,false);
 g.addEventListener('mousemove',function(e){var p=e.target.closest('.country');if(!p){hideTip();return}showTip(p.dataset.c,e)});
 g.addEventListener('mouseleave',hideTip);
 g.addEventListener('click',function(e){var p=e.target.closest('.country');if(p)selectCountry(p.dataset.c)});
 if(!GL.started){GL.started=true;bindGlobe();requestAnimationFrame(loop)}}
function paintMap(){var L=LAYERS[ST.layer];
 $$('.country').forEach(function(p){var c=p.dataset.c;p.setAttribute('fill',c==='TR'&&ST.layer==='tr'?'#e9e4de':colorFor(c));p.classList.toggle('nodata',!(c in byW||c in byE));});
 $('#lg-lo').textContent=L.lo;$('#lg-hi').textContent=L.hi;$('#layerName').textContent=L.n+' · '+L.sub;
 $$('#layers .pill').forEach(function(b){b.classList.toggle('on',b.dataset.k===ST.layer)});
 var note=ST.layer==='fir'?'Yalnızca Avrupa için geçerli: filo ve yaş verisi yalnızca Avrupa\'da var ('+E.filter(function(r){return r.skor!=null}).length+' ülkede skor hesaplanır). Avrupa dışı ülkeler gri kalır.':ST.layer==='top'?'Ülkenin tüm mal ithalatı (2025, eksikse son yıl).':'HS 8708: motorlu taşıt aksam ve parçaları. Binek ve OEM akışlarını da içerir.';
 var nt=ST.layer==='fir'?note:ST.layer==='tr'?'Türkiye\'nin, ülkenin parça ithalatındaki payı (ithalatçının bildirdiği; 2025, eksikse son yıl). Türkiye\'nin kendi payı yok (gri).':'';$('#layerNote').textContent=nt;$('#layerNote').style.display=nt?'':'none';if(CEN&&Object.keys(CEN).length)buildPins();GL.dirty=true}
function setLayer(k){var was=ST.layer;ST.layer=k;paintMap();if(k==='fir'){ST.zoomed=ST.region!=='avrupa';setView('avrupa')}else if(was==='fir'&&ST.zoomed&&ST.region==='avrupa'){ST.zoomed=false;setView('dunya')}}
var vbCur=[-465,-200,930,400],vbAnim=0;
function setView(key,anim){if(anim===undefined)anim=true;ST.region=key;var to=vbFor(key),from=vbCur.slice();cancelAnimationFrame(vbAnim);var t0=performance.now(),dur=anim?900:0;
 var step=function(t){var f=dur?Math.min(1,(t-t0)/dur):1,e=f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2;vbCur=from.map(function(v,i){return lerp(v,to[i],e)});$('#mapsvg').setAttribute('viewBox',vbCur.map(function(v){return v.toFixed(1)}).join(' '));if(f<1)vbAnim=requestAnimationFrame(step)};vbAnim=requestAnimationFrame(step);
 GL.t=Object.assign({},REGV[key]);GL.anim=true;
 $$('#regions .pill').forEach(function(b){b.classList.toggle('on',b.dataset.k===key)})}
function setMode(v){ST.view=v;$('#view-globe').style.display=v==='globe'?'':'none';$('#view-flat').style.display=v==='flat'?'':'none';$$('#viewseg button').forEach(function(b){b.classList.toggle('on',b.dataset.v===v)});GL.dirty=true}

function tipHTML(c){var w=byW[c],e=byE[c];var name=(w&&w.ad)||(e&&e.ad)||(PATHS[c]&&PATHS[c].name)||c;
 if(!w&&!e)return'<h4>'+esc((PATHS[c]&&PATHS[c].name)||c)+'</h4><div class="sub">veri yok</div><div class="row"><span>Bu ülke Comtrade\'e raporlamamış.</span></div>';
 var h='<h4>'+esc(name)+'</h4><div class="sub">'+esc((w||e).bolge)+' · '+(w?w.yil:'2024')+'</div>';
 if(w&&w.i3==='TUR'&&TD)h+='<div class="stamp">'+w.yil+'</div><div class="row"><span>Parça ihracatı (TÜİK)</span><b>'+usd(TRX())+'</b></div>';
 else if(w&&w.trp!=null)h+='<div class="row"><span>Türkiye\'nin payı</span><b>'+pc(w.trp)+'</b></div>';
 if(w){h+='<div class="stamp">'+w.yil+'</div><div class="row"><span>Toplam ithalat</span><b>'+usd(w.mt)+'</b></div><div class="row"><span>Parça (HS 8708) ithalatı</span><b>'+usd(w.m8708)+'</b></div><div class="row"><span>Parça büyümesi (yıllık)</span><b>'+(w.cagr==null?'—':(w.cagr>0?'+':'')+pc(w.cagr))+'</b></div>';
  if(w.sup.length)h+='<div class="sup"><div style="grid-template-columns:1fr;font:600 10px \'IBM Plex Mono\';letter-spacing:.1em;color:#8b8b85">EN ÇOK İTHALAT YAPTIĞI ÜLKELER</div>'+w.sup.map(function(s){return'<div><span>'+esc(s.ad)+'</span><i style="width:'+Math.max(4,s.p/w.sup[0].p*100)+'%"></i><b class="mono">'+pc(s.p,0)+'</b></div>'}).join('')+'</div>'}
 if(e&&e.skor!=null)h+='<div class="row" style="margin-top:6px"><span>Fırsat skoru (filo)</span><b>'+e.skor.toFixed(0)+'/100</b></div>';
 if(e&&e.filo)h+='<div class="row"><span>Ağır araç sayısı</span><b>'+num(e.filo)+'</b></div>';
 return h}
function showTip(c,ev){placeTip(tipHTML(c),ev)}
function selCard(){var c=ST.sel,w=byW[c],e=byE[c];if(!w&&!e){$('#selcard').innerHTML='<h3>Seçili ülke</h3><p class="note" style="margin:0">Haritada bir ülkeye tıklayın; parça ithalatı ve tedarikçileri burada açılsın. Ayrıntılı künye için Ülke profili sayfasına geçin.</p>';return}
 var name=(w||e).ad,h='<h3>Seçili ülke</h3><h4>'+esc(name)+'</h4><div class="note" style="margin:0 0 4px">'+esc((w||e).bolge)+(w?' · veri yılı '+w.yil:'')+'</div>'+chips(Object.assign({},w,e));
 var cells=[];
 if(w){cells.push(['Parça ithalatı',usd(w.m8708)],['Toplam ithalat',usd(w.mt)],['Parça büyümesi',w.cagr==null?'—':(w.cagr>0?'+':'')+pc(w.cagr)])}
 if(e&&e.skor!=null)cells.push(['Fırsat skoru',e.skor.toFixed(0)+'/100']);
 if(w&&w.i3==='TUR'&&TD){cells.splice(2,1);cells.push(['Parça ihracatı (TÜİK)',usd(TRX())],['Ağır araç (TÜİK)',num(sum(TD.f.map(function(x){return x[2]})))])}
 else if(w&&w.trp!=null)cells.push(['Türkiye\'nin payı',pc(w.trp)]);
 h+='<div class="sgrid">'+cells.map(function(x){return'<div><span>'+x[0]+'</span><b>'+x[1]+'</b></div>'}).join('')+'</div>';
 if(w&&w.sup.length)h+='<div class="sup">'+w.sup.map(function(s){return'<div><span>'+esc(s.ad)+'</span><i style="width:'+Math.max(4,s.p/w.sup[0].p*100)+'%"></i><b class="mono">'+pc(s.p,0)+'</b></div>'}).join('')+'</div>';
 $('#selcard').innerHTML=h}

function STARS(){var o='',x=7;function r(){x=(x*9301+49297)%233280;return x/233280}for(var k=0;k<46;k++){var cx=r()*844,cy=r()*586,d=Math.hypot(cx-GX,cy-GY);if(d<GR*1.12)continue;o+='<circle cx="'+cx.toFixed(0)+'" cy="'+cy.toFixed(0)+'" r="'+(.7+r()*1.1).toFixed(1)+'" fill="#fff" opacity="'+(.35+r()*.5).toFixed(2)+'"/>'}return o}
function buildPins(){var L=LAYERS[ST.layer],a=[];Object.keys(CEN).forEach(function(c){var v=L.get(c);if(v!=null&&!isNaN(v))a.push([c,v])});a.sort(function(p,q){return q[1]-p[1]});
 GL.pins=a.slice(0,3).map(function(t){var c=t[0],nm=(byW[c]&&byW[c].ad)||(byE[c]&&byE[c].ad)||c;return{c:c,lon:CEN[c][0],lat:CEN[c][1],nm:nm}});
 var g=$('#gpins');g.innerHTML=GL.pins.map(function(p){return'<g class="pin"><circle class="pp" r="4"/><circle r="4.5" fill="#fff" stroke="#1f3a5f" stroke-width="2"/><text x="10" y="4" class="pt">'+esc(p.nm)+'</text></g>'}).join('');
 var els=g.querySelectorAll('.pin');GL.pins.forEach(function(p,i){p.el=els[i]});GL.dirty=true}
function init(){
 var mt=sum(W.map(function(r){return r.mt})),mp=sum(W.map(function(r){return r.m8708}));
 var tp=W.slice().sort(function(a,b){return b.mt-a.mt}).slice(0,3).map(function(r){return r.ad}).join(', ');
 $('#app').innerHTML=pageHead('Sayfa 01 · dünya haritası','Ağır ticari araç yedek parça fırsat haritası')+
 '<main><div class="hero"><div class="mapbox" id="hero2"><div id="mapfail">Harita sınırları yüklenemedi. İnternet bağlantısını kontrol edin.</div>'+
 '<div class="seg" id="viewseg"><button data-v="globe" class="on">Küre</button><button data-v="flat">Düz harita</button></div>'+
 '<div id="view-globe"><svg id="gsvg" viewBox="0 0 844 586" preserveAspectRatio="xMidYMid meet"><defs><radialGradient id="gsph" cx="38%" cy="32%" r="80%"><stop offset="0" stop-color="#c3d6e8"/><stop offset=".55" stop-color="#8fb0cf"/><stop offset="1" stop-color="#6489b1"/></radialGradient><radialGradient id="gshd" cx="50%" cy="50%" r="50%"><stop offset=".8" stop-color="#0b1f3d" stop-opacity="0"/><stop offset="1" stop-color="#0b1f3d" stop-opacity=".26"/></radialGradient><radialGradient id="ghi" cx="34%" cy="26%" r="62%"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".45" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="gatmg" cx="50%" cy="50%" r="50%"><stop offset=".9" stop-color="#fff" stop-opacity=".62"/><stop offset=".95" stop-color="#cfe3f5" stop-opacity=".28"/><stop offset="1" stop-color="#cfe3f5" stop-opacity="0"/></radialGradient><radialGradient id="gshg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#0b1f3d" stop-opacity=".34"/><stop offset="1" stop-color="#0b1f3d" stop-opacity="0"/></radialGradient></defs>'+STARS()+
 '<ellipse id="gshadow" cx="'+GX+'" cy="'+(GY+GR+14)+'" rx="'+(GR*.78)+'" ry="13" fill="url(#gshg)"/><circle id="gatm" cx="'+GX+'" cy="'+GY+'" r="'+(GR*1.075)+'" fill="url(#gatmg)"/><circle id="gsphere" cx="'+GX+'" cy="'+GY+'" r="'+GR+'" fill="url(#gsph)"/><path id="ggrat" fill="none" stroke="#fff" stroke-opacity=".32" stroke-width=".7"/><g id="gcountries"></g><circle id="gshade" cx="'+GX+'" cy="'+GY+'" r="'+GR+'" fill="url(#gshd)" pointer-events="none"/><circle id="ghi" cx="'+GX+'" cy="'+GY+'" r="'+GR+'" fill="url(#ghi)" pointer-events="none"/><g id="gpins" pointer-events="none"></g></svg><div class="hint" id="ghint">↻ sürükleyerek çevirin</div></div>'+
 '<div id="view-flat" style="display:none"><svg id="mapsvg" viewBox="-465 -200 930 400" preserveAspectRatio="xMidYMid meet"><g id="countries"></g></svg></div>'+
 '<div class="layername" id="layerName"></div><div class="legend"><div class="bar"></div><div class="t"><span id="lg-lo"></span><span id="lg-hi"></span></div></div></div>'+
 '<aside class="side"><div class="card minis"><div><b>'+usd(mt)+'</b><span>dünya toplam ithalatı</span></div><div><b>'+usd(mp)+'</b><span>parça ithalatı (HS 8708)</span></div><div><b>'+(TD?usd(TRX()):W.length)+'</b><span>'+(TD?'Türkiye ihracatı':'ülke verisi')+'</span></div></div>'+
 '<div class="card"><h3>Katman</h3><div class="pills sm" id="layers"></div><p class="note" id="layerNote"></p><h3 style="margin-top:8px">Bölge</h3><div class="pills sm" id="regions"></div></div>'+
 '<div class="card sel-card" id="selcard"></div></aside></div></main>';
 $('#layers').innerHTML=Object.keys(LAYERS).map(function(k){return'<button class="pill" data-k="'+k+'">'+LAYERS[k].n+'</button>'}).join('');
 $('#layers').onclick=function(e){var b=e.target.closest('.pill');if(b)setLayer(b.dataset.k)};
 $('#regions').innerHTML=Object.keys(REG).map(function(k){return'<button class="pill" data-k="'+k+'">'+REG[k].n+'</button>'}).join('');
 $('#regions').onclick=function(e){var b=e.target.closest('.pill');if(b)setView(b.dataset.k)};
 $('#viewseg').onclick=function(e){var b=e.target.closest('button');if(b)setMode(b.dataset.v)};
 ST.sel='TR';selCard();
 loadGeo(function(){drawMap();selectCountry('TR')},function(){$('#mapfail').style.display='block'})}
init();
