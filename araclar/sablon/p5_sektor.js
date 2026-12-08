function pageSektor(){
 var tot=sum(W.map(function(r){return r.m8708})),mt=sum(W.map(function(r){return r.mt}));
 var top=W.slice().sort(function(a,b){return b.m8708-a.m8708});
 var reg={};W.forEach(function(r){var o=reg[r.bolge]=reg[r.bolge]||{m:0,n:0};o.m+=r.m8708;o.n++});
 var rl=Object.keys(reg).map(function(k){return[k,reg[k]]}).sort(function(a,b){return b[1].m-a[1].m});
 var rest=rl.slice(7),rl2=rl.slice(0,7);if(rest.length)rl2.push(['Diğer '+rest.length+' bölge',{m:sum(rest.map(function(a){return a[1].m})),n:sum(rest.map(function(a){return a[1].n}))}]);
 var sup={};W.forEach(function(r){r.sup.forEach(function(s){if(s.i3==='NES')return;var o=sup[s.i3]=sup[s.i3]||{ad:s.ad,usd:0,n:0};o.usd+=s.usd;o.n++})});
 var sl=Object.keys(sup).map(function(k){return sup[k]}).sort(function(a,b){return b.usd-a.usd});
 var big=W.filter(function(r){return r.m8708>2e8});
 var hi=big.filter(function(r){return r.cagr!=null}).sort(function(a,b){return b.cagr-a.cagr}).slice(0,6);
 var hp=big.filter(function(r){return r.p8708!=null}).sort(function(a,b){return b.p8708-a.p8708}).slice(0,6);
 var t10=sum(top.slice(0,10).map(function(r){return r.m8708}))/tot;
 var h='<div class="grid g4 kpirow">'+kpi('Dünya parça ithalatı',usd(tot),'HS 8708, '+W.length+' ülke')+kpi('Toplam ithalattaki payı',pc(tot/mt,1),'parçaların tüm mallar içindeki payı')+kpi('En büyük 10 pazar',pc(t10,0),'toplamın payı')+kpi('En büyük tedarikçi',sl[0].ad,sl[0].n+' ülkenin ilk beş tedarikçisinde')+'</div><div style="height:10px"></div>'+
 '<div class="insight c" style="margin-top:0">Parça ithalatı <b>'+top.slice(0,3).map(function(r){return r.ad}).join(', ')+'</b> pazarlarında yoğunlaşıyor; ilk on pazar toplamın <b>'+pc(t10,0)+'</b> kadarını alıyor. Bir kısmı araç üretim ve montaj zincirine gidiyor olabilir.</div>'+
 '<div class="cols3"><div class="card"><h3>En büyük 8 pazar</h3><div id="sk-top"></div></div><div class="card"><h3>Bölgeler</h3><div id="sk-reg"></div></div><div class="card"><h3>En çok parça satan ülkeler</h3><div id="sk-sup"></div></div></div>'+
 '<div class="cols3" style="margin-top:12px"><div class="card"><h3>İlk iki tedarikçi (büyük pazarlar)</h3><div id="sk-pair"></div></div><div class="card"><h3>Parça payı en yüksek pazarlar</h3><div id="sk-pay"></div></div><div class="card"><h3>En hızlı büyüyen pazarlar</h3><div id="sk-grow"></div></div></div>'+
 '<p class="note" style="margin-top:6px">Tedarikçi toplamı ilk beş tedarikçiden hesaplanır (tam ihracat değil). Büyüme 2020 tabanlı, pandemi çukuru nedeniyle yüksek görünür. * 2025 verisi yok, son yıl. OEM: üretim ve montaj ağırlıklı pazar.</p>';
 $('#sk-body').innerHTML=h;
 $('#sk-top').innerHTML=bars(top.slice(0,8).map(function(r){return{l:r.ad+yrMark(r),v:r.m8708,t:usd(r.m8708)}}),{fmt:usd,lab:100,lh:22,w:372});
 $('#sk-reg').innerHTML=bars(rl2.map(function(a){return{l:a[0],v:a[1].m,t:usd(a[1].m)+' · '+a[1].n}}),{fmt:usd,lab:152,lh:22,w:372});
 $('#sk-sup').innerHTML=bars(sl.slice(0,8).map(function(s){return{l:s.ad,v:s.usd,t:usd(s.usd)+' · '+s.n}}),{fmt:usd,lab:100,lh:22,w:372});
 $('#sk-pair').innerHTML='<table class="tight"><tr><th>Ülke</th><th>1.</th><th>2.</th></tr>'+top.slice(0,6).map(function(r){return'<tr><td>'+esc(r.ad)+yrMark(r)+'</td>'+r.sup.slice(0,2).map(function(s){return'<td>'+esc(s.ad)+' <span class="note">'+pc(s.p,0)+'</span></td>'}).join('')+'</tr>'}).join('')+'</table>';
 $('#sk-pay').innerHTML='<table class="tight"><tr><th>Ülke</th><th class="n">İthalat</th><th class="n">Parça payı</th></tr>'+hp.map(function(r){return'<tr><td>'+esc(r.ad)+yrMark(r)+(r.oem?' <span class="chip w">OEM</span>':'')+'</td><td class="n">'+usd(r.m8708)+'</td><td class="n">'+pc(r.p8708)+'</td></tr>'}).join('')+'</table>';
 $('#sk-grow').innerHTML='<table class="tight"><tr><th>Ülke</th><th class="n">İthalat</th><th class="n">Büyüme</th></tr>'+hi.map(function(r){return'<tr><td>'+esc(r.ad)+yrMark(r)+'</td><td class="n">'+usd(r.m8708)+'</td><td class="n">+'+pc(r.cagr)+'</td></tr>'}).join('')+'</table>'}
$('#app').innerHTML=pageHead('Sayfa 05 · dünya ticareti','Sektör analizi')+'<main><div id="sk-body"></div></main>';
pageSektor();
