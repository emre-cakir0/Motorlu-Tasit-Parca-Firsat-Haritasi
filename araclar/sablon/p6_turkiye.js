function pageTR(){
 var T=TD,tw=byW['TR']||W.find(function(r){return r.i3==='TUR'});
 if(!T||!tw){$('#tr-body').innerHTML='<div class="card"><p class="note">Türkiye ihracat verisi yüklenemedi.</p></div>';return}
 var g=T.g[0],ex=g[2][3],exs=g[3][3],ex22=g[2][0]+g[3][0],exT=ex+exs,cg=Math.pow(exT/ex22,1/3)-1;
 var D=T.d.filter(function(r){return r[2][3]>0}),top5=sum(D.slice(0,5).map(function(r){return r[2][3]}))/ex;
 var rb={};D.forEach(function(r){var k=r[3]<0?'Diğer':RG[r[3]];rb[k]=(rb[k]||0)+r[2][3]});
 var rl=Object.keys(rb).map(function(k){return[k,rb[k]]}).sort(function(a,b){return b[1]-a[1]});
 var av=rb['Avrupa']||0,ft=sum(T.f.map(function(x){return x[2]}));
 var oth=W.filter(function(r){return r.i3!=='TUR'&&r.trp!=null});
 var strong=oth.filter(function(r){return r.m8708>=5e7}).sort(function(a,b){return b.trp-a.trp}).slice(0,6);
 var gap=oth.filter(function(r){return r.m8708>=1e9&&r.trp<.03}).sort(function(a,b){return b.m8708-a.m8708}).slice(0,6);
 var h='<div class="grid g4 kpirow">'+kpi('Parça ihracatı',usd(exT),'HS 8708, TÜİK 2025 · 2022’den yıllık +'+pc(cg,1).replace('%','%'))+
  kpi('Parça ithalatı',usd(tw.m8708),'HS 8708, Comtrade '+tw.yil+' · toplam ithalatın '+pc(tw.p8708,1))+
  kpi('En büyük pazar',D[0][1],usd(D[0][2][3])+' · ihracatın '+pc(D[0][2][3]/ex,0))+
  kpi('Ağır araç sayısı',num(ft),'kamyon + çekici, TÜİK 2025')+'</div><div style="height:10px"></div>'+
  '<div class="insight c" style="margin-top:0">Türkiye parça ihracatının <b>'+pc(top5,0)+'</b> kadarı ilk beş pazara, <b>'+pc(av/ex,0)+'</b> kadarı Avrupa’ya gidiyor. Ayrıca <b>'+usd(exs)+'</b> serbest bölgelerden çıkıyor (en büyüğü '+esc(T.sb[0][0].replace(' Serbest Bölgesi',''))+').</div>'+
  '<div class="cols3"><div class="card"><h3>En büyük 8 ihracat pazarı</h3><div id="tr-top"></div></div><div class="card"><h3>Bölgelere göre ihracat</h3><div id="tr-reg"></div></div><div class="card"><h3>Parça grupları (ihracat, 2025)</h3><div id="tr-grp"></div></div></div>'+
  '<div class="cols3" style="margin-top:12px"><div class="card"><h3>Türkiye’nin parça tedarikçileri</h3><div id="tr-sup"></div></div><div class="card"><h3>Türkiye’nin payı en yüksek pazarlar</h3><div id="tr-str"></div></div><div class="card"><h3>Büyük pazar, düşük Türkiye payı</h3><div id="tr-gap"></div></div></div>'+
  '<p class="note" style="margin-top:6px">İhracat: TÜİK. Pazar ve bölge dağılımı ülke bazlı; serbest bölge çıkışları toplamda var, dağılımda yok. İthalat ve “Türkiye payı”: Comtrade, ithalatçı ülkelerin bildirimi; iki kaynak birebir tutmaz. Türkiye için yaş yapısı ve fırsat skoru verisi yok. Ağır araç sayısı Avrupa verisiyle birebir karşılaştırılamaz.</p>';
 $('#tr-body').innerHTML=h;
 $('#tr-top').innerHTML=bars(D.slice(0,8).map(function(r,i){return{l:r[1],v:r[2][3],t:usd(r[2][3]),hl:i<1}}),{fmt:usd,lab:100,lh:22,w:372});
 $('#tr-reg').innerHTML=bars(rl.slice(0,7).map(function(a){return{l:a[0],v:a[1],t:usd(a[1])+' · '+pc(a[1]/ex,0)}}),{fmt:usd,lab:152,lh:22,w:372});
 $('#tr-grp').innerHTML=bars(T.g.map(function(x,i){var v=x[2][3]+x[3][3];return{l:x[1].replace('Motorlu taşıt aksam ve parçaları','Taşıt parçaları (8708)').replace('Motor parçaları','Motor parçaları (8409)').replace('Yeni lastik','Yeni lastik (4011)').replace('Akümülatör','Akümülatör (8507)').replace('Emniyet camı','Emniyet camı (7007)'),v:v,t:usd(v),hl:i===0}}),{fmt:usd,lab:150,lh:22,w:372});
 $('#tr-sup').innerHTML=bars(tw.sup.map(function(s){return{l:s.ad,v:s.p,t:pc(s.p,0)+' · '+usd(s.usd)}}),{fmt:function(v){return pc(v,0)},lab:100,lh:22,w:372});
 $('#tr-str').innerHTML='<table class="tight"><tr><th>Ülke</th><th class="n">İthalat</th><th class="n">Türkiye payı</th></tr>'+strong.map(function(r){return'<tr><td>'+esc(r.ad)+yrMark(r)+'</td><td class="n">'+usd(r.m8708)+'</td><td class="n">'+pc(r.trp)+'</td></tr>'}).join('')+'</table>';
 $('#tr-gap').innerHTML='<table class="tight"><tr><th>Ülke</th><th class="n">İthalat</th><th class="n">Türkiye payı</th></tr>'+gap.map(function(r){return'<tr><td>'+esc(r.ad)+yrMark(r)+(r.oem?' <span class="chip w">OEM</span>':'')+'</td><td class="n">'+usd(r.m8708)+'</td><td class="n">'+pc(r.trp)+'</td></tr>'}).join('')+'</table>'}
$('#app').innerHTML=pageHead('Sayfa 06 · Türkiye','Türkiye’nin konumu')+'<main><div id="tr-body"></div></main>';
pageTR();
