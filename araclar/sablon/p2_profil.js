var ST={sel:null};
function showTip(c,ev){var w=byW[c],e=byE[c];var name=(w&&w.ad)||(e&&e.ad)||(PATHS[c]&&PATHS[c].name)||c;
 var h='<h4>'+esc(name)+'</h4>';if(!w&&!e)h+='<div class="sub">veri yok</div>';else h+='<div class="sub">'+esc((w||e).bolge)+(w?' · '+w.yil:'')+'</div>'+(w?'<div class="row"><span>Parça ithalatı</span><b>'+usd(w.m8708)+'</b></div>':'')+'<div class="gohint">TIKLA → PROFİLİ AÇ</div>';
 placeTip(h,ev)}
function buildProfileMap(){var g=$('#pcountries');g.innerHTML=Object.keys(PATHS).map(function(id){var has=(id in byW)||(id in byE);return'<path class="country'+(has?'':' nodata')+'" data-c="'+id+'" d="'+PATHS[id].d+'" fill="'+(has?'#bfd3e6':'#e4e7ea')+'"/>'}).join('');
 g.addEventListener('mousemove',function(e){var p=e.target.closest('.country');if(!p){hideTip();return}showTip(p.dataset.c,e)});g.addEventListener('mouseleave',hideTip);
 g.addEventListener('click',function(e){var p=e.target.closest('.country');if(!p)return;var c=p.dataset.c;if(byW[c]||byE[c]){ST.sel=c;pageProfil()}})}
function arcs(c,w){var g=$('#parcs');if(!g)return;g.innerHTML='';if(!w||!CEN[c])return;var d=proj(CEN[c][0],CEN[c][1]),h='';
 w.sup.forEach(function(s,i){var pc2=iso2of(s.i3);if(!pc2||!CEN[pc2]||pc2===c)return;var o=proj(CEN[pc2][0],CEN[pc2][1]);var dx=d[0]-o[0],dy=d[1]-o[1],L=Math.hypot(dx,dy);var cx=(o[0]+d[0])/2,cy=(o[1]+d[1])/2-L*.28-8;var col=i%2?'#476f9b':'#10203b';
  h+='<path class="arc" d="M'+o[0].toFixed(1)+' '+o[1].toFixed(1)+'Q'+cx.toFixed(1)+' '+cy.toFixed(1)+' '+d[0].toFixed(1)+' '+d[1].toFixed(1)+'" stroke="'+col+'" stroke-width="'+(1.2+s.p*9).toFixed(1)+'"><title>'+esc(s.ad)+': '+pc(s.p,1)+'</title></path><circle cx="'+o[0]+'" cy="'+o[1]+'" r="3" fill="'+col+'"/>'});
 h+='<circle class="pulse" cx="'+d[0]+'" cy="'+d[1]+'" r="9"/><circle cx="'+d[0]+'" cy="'+d[1]+'" r="4" fill="#fff"/>';g.innerHTML=h}
function pageProfil(){
 var all=Array.from(new Set(W.map(function(r){return r.i3}).concat(E.map(function(r){return r.i3})))).map(function(i){return{i3:i,ad:nameBy[i]}}).sort(function(a,b){return a.ad.localeCompare(b.ad,'tr')});
 var sel=$('#psel');if(!sel.options.length){sel.innerHTML=all.map(function(a){return'<option value="'+a.i3+'">'+esc(a.ad)+'</option>'}).join('');sel.onchange=function(){ST.sel=iso2of(sel.value);pageProfil()};sel.value='DEU'}
 var cur=ST.sel?(byW[ST.sel]||byE[ST.sel]):null;if(cur)sel.value=cur.i3;
 var i3=sel.value,w=W.find(function(r){return r.i3===i3}),e=E.find(function(r){return r.i3===i3}),name=nameBy[i3],c=iso2of(i3);ST.sel=c;
 $$('#pcountries .country').forEach(function(p){p.classList.toggle('sel',p.dataset.c===c)});arcs(c,w);
 var AC=['#dbe6f0','#b4cbe0','#85a8c8','#476f9b','#1b3a5f'],AN=['<2 yıl','2–5','5–10','10–20','20+ yıl'];
 var h='<div class="eyebrow">'+esc((w||e).bolge)+(w?' · veri yılı '+w.yil:'')+'</div><h2 style="font-size:26px">'+esc(name)+'</h2><div>'+chips(Object.assign({},w,e))+'</div>';
 if(w){h+='<div class="kpis">'+kpi('Parça ithalatı',usd(w.m8708),'HS 8708')+kpi('Toplam ithalattaki payı',pc(w.p8708,1),'parçaların (HS 8708) payı')+kpi('Parça büyümesi',w.cagr==null?'—':(w.cagr>0?'+':'')+pc(w.cagr),'yıllık, 2020 tabanlı')+kpi('Toplam ithalat',usd(w.mt),'tüm mallar')+'</div>';
  h+='<h3>En çok ithalat yaptığı ülkeler</h3>'+w.sup.map(function(s,i){return'<div class="suprow"><span class="rk">'+(i+1)+'</span><span>'+esc(s.ad)+'<span class="bw"><i style="width:'+Math.max(4,s.p/w.sup[0].p*100)+'%"></i></span></span><span class="pc">'+pc(s.p,1)+'</span></div>'}).join('')+(w.i3==='TUR'&&TD?'<div class="trline"><b>Parça ihracatı</b> '+usd(TD.g[0][2][3]+TD.g[0][3][3])+' <span class="note">TÜİK 2025</span></div>':w.trp!=null?'<div class="trline"><b>Türkiye\'nin payı</b> '+pc(w.trp)+' <span class="note">'+(w.trm?usd(w.trm)+' · ':'')+'ithalatçı bildirimi</span></div>':'')+'<p class="note" style="margin-top:6px">'+w.yilnot+'. Toplam ithalat '+usd(w.mt)+'.</p>'}
 else h+='<div class="kpis">'+kpi('Comtrade','veri yok','Bu ülke ithalat bildirmemiş')+'</div>';
 $('#profil-side').innerHTML=h;
 var b='';
 if(e){b+='<div class="grid" style="grid-template-columns:1.2fr 1fr;gap:12px;margin-top:12px;align-items:stretch">';
  b+='<div class="card"><h3>Ağır araç sayısı</h3>'+(e.tl.some(function(t){return t[1]})?lines([{n:name,pts:e.tl}],{w:390,h:215}):'<p class="note">Zaman serisi yok.</p>')+'<p class="note">Kamyon + çekici adedi. Kaynak: Eurostat'+(e.kaynak==='ACEA'?' (yaş: ACEA)':'')+'.</p></div>';
  var ag='';
  if(e.age){var tt=sum(e.age);ag='<div class="ag">'+e.age.map(function(v,k){return'<i style="width:'+(v/tt*100)+'%;background:'+AC[k]+'" title="'+AN[k]+': '+pc(v/tt)+'"></i>'}).join('')+'</div><div class="agl">'+AN.map(function(n,k){return'<span><i style="background:'+AC[k]+'"></i>'+n+' '+pc(e.age[k]/tt,0)+'</span>'}).join('')+'</div>'}
  else if(e.y10!=null)ag='<p style="margin:6px 0">10 yaş üstü pay: <b>'+pc(e.y10)+'</b> <span class="note">(ACEA, sınıf kırılımı yok)</span></p>';
  else ag='<p class="note">Yaş verisi yok.</p>';
  b+='<div style="display:flex;flex-direction:column;gap:12px"><div class="card"><h3>Yaş yapısı</h3>'+ag+(e.y10!=null?'<p class="note">Yaşlı filo daha çok yedek parça tüketir.</p>':'')+'</div>';
  b+='<div class="grid g2" style="gap:12px"><div class="card kpi"><div class="l">Fırsat skoru</div><div class="v">'+(e.skor==null?'—':e.skor.toFixed(0)+'<small>/100</small>')+'</div><div class="s">'+(e.filo?num(e.filo)+' ağır araç':'')+'</div></div><div class="card kpi"><div class="l">1.000 kişiye kamyon</div><div class="v">'+(e.k1000==null?'—':dec(e.k1000,1))+'</div><div class="s">Eurostat/ACEA</div></div></div></div></div>'}
 else if(i3==='TUR'&&TD){var dd=TD.d.filter(function(r){return r[2][3]>0}).slice(0,8),ft=sum(TD.f.map(function(x){return x[2]}));
  b='<div class="grid" style="grid-template-columns:1.25fr 1fr;gap:12px;margin-top:12px;align-items:stretch"><div class="card"><h3>En büyük ihracat pazarları (HS 8708, 2025)</h3>'+bars(dd.map(function(r){return{l:r[1],v:r[2][3],t:usd(r[2][3])}}),{fmt:usd,lab:90,lh:23,w:420})+'<p class="note">Kaynak: TÜİK, ülke bazlı ihracat.</p></div>'+
  '<div style="display:flex;flex-direction:column;gap:12px"><div class="card kpi"><div class="l">Ağır araç sayısı</div><div class="v">'+num(ft)+'</div><div class="s">kamyon + çekici · TÜİK 2025</div></div><div class="card"><h3>Veri sınırı</h3><p class="note" style="margin:0">Türkiye için yaş yapısı ve fırsat skoru verisi bu veri setinde yok; skor yalnızca Avrupa filo verisiyle hesaplanır. Ayrıntı: Türkiye sayfası.</p></div></div></div>'}
 else b='<div class="card" style="margin-top:12px"><p class="note">Bu ülke için filo verisi yalnızca Avrupa ülkelerinde mevcut.</p></div>';
 $('#profil-body').innerHTML=b}
function init(){
 $('#app').innerHTML=pageHead('Sayfa 02 · ülke profili','Ülke profili')+
 '<main><div style="display:flex;align-items:center;gap:12px;margin:0 0 10px"><label class="eyebrow" for="psel">Ülke seç</label><select id="psel"></select><span class="note" style="margin:0">Haritadan da seçebilirsiniz.</span></div>'+
 '<div class="grid" style="grid-template-columns:400px 1fr;gap:12px;align-items:stretch"><div class="card" id="profil-side"></div><div><div class="mapbox" style="height:272px"><div id="mapfail">Harita sınırları yüklenemedi.</div><svg id="pmapsvg" viewBox="-467 -212 956 380" preserveAspectRatio="xMidYMid meet"><g id="pcountries"></g><g id="parcs"></g></svg></div><div id="profil-body"></div></div></div></main>';
 loadGeo(function(){buildProfileMap();pageProfil()},function(){$('#mapfail').style.display='block';pageProfil()})}
init();
