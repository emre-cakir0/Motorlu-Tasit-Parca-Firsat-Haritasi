var parkTab='b',parkSort='up',parkSel=null;
function pagePark(){
 var rows=E.filter(function(r){return r.filo>0}),tot=sum(rows.map(function(r){return r.filo})),big=rows.slice().sort(function(a,b){return b.filo-a.filo});
 var top5=sum(big.slice(0,5).map(function(r){return r.filo}))/tot,wa=rows.filter(function(r){return r.y10!=null}),old=wa.slice().sort(function(a,b){return b.y10-a.y10});
 $$('#park-tabs button').forEach(function(b){b.classList.toggle('on',b.dataset.k===parkTab)});
 var med=median(rows.map(function(r){return r.k1000})),col=function(r){return r.kaynak==='ACEA'?'#8b97a5':'#1f3a5f'};
 var h='<div class="grid g4 kpirow">'+kpi('Toplam ağır araç',dec(tot/1e6,1)+' <small>milyon</small>','kamyon + çekici, '+rows.length+' ülke')+kpi('En büyük 5 pay',pc(top5,0),big.slice(0,5).map(function(r){return r.ad}).join(', '))+kpi('En yaşlı filo',old[0]?old[0].ad:'—',old[0]?pc(old[0].y10,0)+' araç 10 yaşın üstünde':'')+kpi('Medyan: 1.000 kişiye kamyon',med==null?'—':dec(med,1),'')+'</div><div style="height:10px"></div>';
 if(parkTab==='b'){
  var gr=rows.filter(function(r){return r.cagr!=null&&!r.kucuk}).sort(function(a,b){return parkSort==='up'?b.cagr-a.cagr:a.cagr-b.cagr}).slice(0,10);
  h+='<div class="insight c">Araç sayısı çok çarpık dağılıyor: ilk beş ülke toplamın <b>'+pc(top5,0)+'</b>\'ini taşıyor. Bu yüzden skorda ham adet yerine yüzdelik sıra kullanılır.</div>'+
  '<div class="cols3"><div class="card"><h3>Ağır araç sayısı (adet)</h3>'+bars(big.slice(0,14).map(function(r){return{l:r.ad,v:r.filo,t:num(r.filo),c:col(r)}}),{lab:116,lh:23,w:367})+'<p class="note">Lacivert: Eurostat, gri: ACEA. İlk 14 ülke.</p></div>'+
  '<div class="card"><h3>1.000 kişi başına ağır araç</h3>'+bars(rows.filter(function(r){return r.k1000!=null&&!r.kucuk}).sort(function(a,b){return b.k1000-a.k1000}).slice(0,14).map(function(r){return{l:r.ad,v:r.k1000,t:dec(r.k1000,1),c:col(r)}}),{lab:116,lh:23,w:367,fmt:function(v){return v.toFixed(1)}})+'<p class="note">Nüfusa oranla yoğunluk; küçük pazarlar hariç.</p></div>'+
  '<div class="card"><h3>'+(parkSort==='up'?'Yükselenler':'Düşenler')+'</h3><div class="pills" style="margin-bottom:6px"><button class="pill '+(parkSort==='up'?'on':'')+'" data-s="up">Yükselen</button><button class="pill '+(parkSort==='dn'?'on':'')+'" data-s="dn">Düşen</button></div><table class="tight"><tr><th>Ülke</th><th class="n">Yıllık değişim</th></tr>'+gr.map(function(r){return'<tr><td>'+esc(r.ad)+'</td><td class="n" style="color:'+(r.cagr>=0?'#2f7d6d':'#b4533c')+'">'+(r.cagr>0?'+':'')+pc(r.cagr)+'</td></tr>'}).join('')+'</table></div></div>'}
 if(parkTab==='y'){var o=old.slice(0,28).map(function(r){return{l:r.ad,a:r.age,y10:r.y10,mark:r.kaynak==='ACEA'?' *':''}});
  h+='<div class="insight c"><b>'+old[0].ad+'</b> ve <b>'+old[1].ad+'</b> en yaşlı filolara sahip pazarlar: araçların %'+Math.round(old[0].y10*100)+' ve %'+Math.round(old[1].y10*100)+'\'i 10 yaşın üstünde. Yaşlı filo daha fazla bakım ve yedek parça demektir.</div>'+
  '<div class="cols2"><div class="card"><h3>10 yaş üstü pay ve yaş yapısı (1-14)</h3>'+stacked(o.slice(0,14),{lh:23,w:578})+'</div><div class="card"><h3>10 yaş üstü pay ve yaş yapısı (15-28)</h3>'+stacked(o.slice(14,28),{lh:23,w:578})+'</div></div><p class="note">* ACEA verisi: yalnızca 10 yaş üstü pay bilinir (iki renkli çubuk). Eurostat\'ta 20+ sınıf diğer sınıfların kalanı olarak türetilir. Yaş payına göre ilk 28 ülke.</p>'}
 if(parkTab==='z'){var sel=parkSel||big.slice(0,5).map(function(r){return r.i3});parkSel=sel;
  var ser=sel.map(function(i){var r=E.find(function(x){return x.i3===i});return r&&{n:r.ad,pts:r.tl}}).filter(Boolean);
  h+='<div class="card"><h3>Araç sayısı zaman çizgisi (en fazla 6 ülke seçin)</h3><div class="pills" id="park-pick" style="margin-bottom:8px">'+big.slice(0,16).map(function(r){return'<button class="pill '+(sel.indexOf(r.i3)>=0?'on':'')+'" data-i="'+r.i3+'">'+esc(r.ad)+'</button>'}).join('')+'</div>'+lines(ser,{w:1180,h:330})+'</div>'}
 $('#park-body').innerHTML=h;
 $$('#park-body [data-s]').forEach(function(b){b.onclick=function(){parkSort=b.dataset.s;pagePark()}});
 $$('#park-pick .pill').forEach(function(b){b.onclick=function(){var s=parkSel.slice(),i=b.dataset.i;s=s.indexOf(i)>=0?s.filter(function(x){return x!==i}):s.concat([i]).slice(-6);parkSel=s;pagePark()}})}
function init(){
 $('#app').innerHTML=pageHead('Sayfa 03 · filo','Araç sayısı ve yaş')+'<main><div class="tabs" id="park-tabs"><button data-k="b">Büyüklük</button><button data-k="y">Yaş yapısı</button><button data-k="z">Zaman</button></div><div id="park-body"></div></main>';
 $$('#park-tabs button').forEach(function(b){b.onclick=function(){parkTab=b.dataset.k;pagePark()}});pagePark()}
init();
