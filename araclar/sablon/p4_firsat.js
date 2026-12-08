var WT=[40,40,20],fTab='r';
function ranked(){return eurScores(WT).filter(function(r){return r._s!=null}).sort(function(a,b){return b._s-a._s})}
function fData(){
 var rows=ranked(),cand=rows.filter(function(r){return r.y10!=null&&r.filo>0&&!r.kucuk});
 var xT=median(cand.map(function(r){return r.y10})),yT=median(cand.map(function(r){return r.filo}));
 return{rows:rows,cand:cand,xT:xT,yT:yT}}
function fRank(){var d=fData(),rows=d.rows,cand=d.cand,xT=d.xT,yT=d.yT;
 $('#firsat-insight').innerHTML='Bu ağırlıklarla en cazip pazarlar <b>'+rows.slice(0,3).map(function(r){return r.ad}).join(', ')+'</b>. Kaydırıcıları oynatın: büyüklüğe ağırlık verirseniz büyük filolar, yaşa ağırlık verirseniz eskiyen filolar öne çıkar.';
 $('#firsat-rank').innerHTML=bars(rows.slice(0,15).map(function(r){return{l:r.ad,v:r._s,t:r._s.toFixed(0),c:ramp(.25+r._s/100*.75),dim:r.kucuk}}),{fmt:function(v){return v.toFixed(0)},lab:116,lh:23,max:100,w:358});
 var col=function(g){return g==null?'#b5bcc5':g>.02?'#2f7d6d':g<-.01?'#b4533c':'#9aa5b1'};
 var pts=cand.map(function(r){var hl=r.y10>=xT&&r.filo>=yT;return{x:r.y10,y:r.filo,r:5+r._s/100*13,c:col(r.cagr),hl:hl,i2:r.i2,lab:r.ad,pri:r._s+(hl?30:0),must:hl,
  tip:tipPt(r.ad,'Fırsat skoru '+r._s.toFixed(0)+' / 100',[['Ağır araç sayısı',num(r.filo)],['10 yaş üstü pay',pc(r.y10,0)+(r.kaynak==='ACEA'?' (ACEA)':'')],['Araç sayısı büyümesi',r.cagr==null?'—':(r.cagr>0?'+':'')+pc(r.cagr)+' / yıl']])}});
 $('#firsat-sc').innerHTML=quad(pts,{w:794,h:470,aria:'Büyüklük ve eskime dağılımı',xd:[.12,1.04],yd:[5000,3.2e6],logy:true,xT:xT,yT:yT,
  xt:[.2,.4,.6,.8,1].map(function(v){return{v:v,l:pc(v,0)}}),yt:[1e4,3e4,1e5,3e5,1e6].map(function(v){return{v:v,l:gh(v)}}),
  xTl:'medyan '+pc(xT,0),yTl:['medyan',gh(yT)],xlL:'← daha genç filo',xl:'10 yaş üstü araç payı',xlR:'daha yaşlı filo →',yl:'Ağır araç sayısı (her çizgi yaklaşık 3 kat) →',
  q:{tr:{hl:true,t:'ÖNCELİK: BÜYÜK VE YAŞLI FİLO',s:'en çok yedek parça tüketen pazarlar'},tl:{t:'BÜYÜK AMA GENÇ',s:'talep daha geç doğar'},br:{t:'NİŞ PAZARLAR',s:'yaşlı ama küçük'},bl:{t:'DÜŞÜK ÖNCELİK',s:'küçük ve genç'}}});
 bindQuad($('#firsat-sc'),pts)}
function fGuide(){var d=fData(),hlRows=d.cand.filter(function(r){return r.y10>=d.xT&&r.filo>=d.yT}).slice(0,6);
 var nos=E.filter(function(r){return r.filo>0&&r.skor==null}).map(function(r){return r.ad});
 $('#firsat-guide').innerHTML=guideHTML({how:['Sağa gittikçe filo yaşlanır; eski araç daha sık bakıma girer.','Yukarı çıktıkça araç sayısı büyür.','Sağ üst köşe: hem büyük hem yaşlı pazarlar, yani en güçlü talep.'],
  legend:[['#2f7d6d','araç sayısı büyüyor (>%2 / yıl)'],['#9aa5b1','neredeyse sabit'],['#b4533c','küçülüyor'],['#b5bcc5','büyüme verisi yok']],sizeNote:'Balon ne kadar büyükse fırsat skoru o kadar yüksek.',
  listTitle:'Öncelik köşesindeki pazarlar',list:hlRows.map(function(r){return{i2:r.i2,n:r.ad,v:r._s.toFixed(0),s:num(r.filo)+' araç · %'+Math.round(r.y10*100)+' yaşlı'}}),
  note:'Grafiğe girmeyenler: 10.000 araçtan küçük pazarlar'+(nos.length?' ve yaş verisi olmayan '+nos.join(', '):'')+'.'})}
function fTable(){var rows=ranked(),h=Math.ceil(rows.length/2);
 var tb=function(a,o){return'<table class="tight"><tr><th>#</th><th>Ülke</th><th class="n">Skor</th><th class="n">Araç sayısı</th><th class="n">10+ yaş</th><th class="n">Büyüme</th></tr>'+a.map(function(r,i){return'<tr'+(r.kucuk?' style="opacity:.55"':'')+'><td class="mono">'+(o+i+1)+'</td><td>'+esc(r.ad)+(r.kaynak==='ACEA'?' <span class="note">*</span>':'')+'</td><td class="n bar-cell"><i style="width:'+r._s+'%"></i><span>'+r._s.toFixed(1)+'</span></td><td class="n">'+num(r.filo)+'</td><td class="n">'+pc(r.y10,0)+'</td><td class="n">'+(r.cagr==null?'—':pc(r.cagr))+'</td></tr>'}).join('')+'</table>'};
 $('#firsat-tab').innerHTML='<div class="cols2"><div class="card">'+tb(rows.slice(0,h),0)+'</div><div class="card">'+tb(rows.slice(h),h)+'</div></div><p class="note">Ağırlıklar: araç sayısı '+WT[0]+' · eskime '+WT[1]+' · büyüme '+WT[2]+' (Sıralama sekmesinde değişir). Soluk satırlar 10.000 araçtan küçük pazarlardır; * yaş verisi ACEA kaynaklıdır.</p>'}
function drawFirsat(){
 $$('#f-tabs button').forEach(function(b){b.classList.toggle('on',b.dataset.k===fTab)});
 var b=$('#f-body');
 if(fTab==='r'){
  b.innerHTML='<div class="grid" style="grid-template-columns:390px 1fr;gap:12px;align-items:start"><div style="display:flex;flex-direction:column;gap:10px"><div class="card"><h3>Ağırlıklar</h3><div class="slider"><span>Araç sayısı</span><input type="range" id="w0" min="0" max="100" value="'+WT[0]+'"><b id="wv0">'+WT[0]+'</b></div><div class="slider"><span>Eskime (10+ yaş)</span><input type="range" id="w1" min="0" max="100" value="'+WT[1]+'"><b id="wv1">'+WT[1]+'</b></div><div class="slider"><span>Büyüme</span><input type="range" id="w2" min="0" max="100" value="'+WT[2]+'"><b id="wv2">'+WT[2]+'</b></div></div><div class="card"><h3>İlk 15 pazar · fırsat skoru</h3><div id="firsat-rank"></div></div></div>'+
   '<div><div class="insight c" id="firsat-insight"></div><div class="card"><h3>Büyüklük ve eskime</h3><div id="firsat-sc"></div></div></div></div>';
  [0,1,2].forEach(function(i){var s=$('#w'+i);s.oninput=function(){WT[i]=+s.value;$('#wv'+i).textContent=s.value;fRank()}});fRank()}
 if(fTab==='g'){b.innerHTML='<p class="ghead">Sağ üst köşedeki büyük ve yaşlı filolar en güçlü yedek parça talebini taşır; bu sekme grafiği ve renkleri nasıl okuyacağınızı özetler.</p><div id="firsat-guide"></div>';fGuide()}
 if(fTab==='t'){b.innerHTML='<div id="firsat-tab"></div>';fTable()}}
function init(){
 $('#app').innerHTML=pageHead('Sayfa 04 · fırsat skoru','Fırsat skoru')+'<main><div class="tabs" id="f-tabs"><button data-k="r">Sıralama ve dağılım</button><button data-k="g">Nasıl okunur?</button><button data-k="t">Tüm sıralama</button></div><div id="f-body"></div></main>';
 $$('#f-tabs button').forEach(function(b){b.onclick=function(){fTab=b.dataset.k;drawFirsat()}});drawFirsat()}
init();
