
(function(){
"use strict";
var R=JSON.parse(document.getElementById('data').textContent).map(function(d){
  return {
    name:d.n, sub:d.s||'', date:d.d||'', year:d.y, m:d.m||0, page:d.p||'',
    groups:(d.g||[]).map(function(g){return {label:g[0],items:g[1]};}),
    steps:d.t||[], tip:d.tip||[], note:d.note||'', link:d.l, extra:d.x||'',
    servings:d.v||'', time:d.tm||'',
    sort:d.d||('2026-0'+(d.m||1)+'-01'),
    code:(d.l.match(/instagram\.com\/(?:reel|p)\/([\w-]+)/)||[])[1]||''
  };
});
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function norm(s){return String(s).toLowerCase().replace(/\s+/g,'');}
var nameCounts={};
R.forEach(function(r){var k=norm(r.name);nameCounts[k]=(nameCounts[k]||0)+1;});
var CH=[
['Viande et fruits de mer',[['Bœuf',/bœuf/i],['Porc',/porc/i],['Poulet',/poulet/i],['Canard',/canard/i],['Œufs de lieu',/œufs\ de\ lieu/i],['Maquereau',/maquereau/i],['Saumon',/saumon/i],['Crevettes',/crevettes/i],['Calamar',/calamar/i],['Huîtres',/huîtres/i],['Lieu séché',/lieu\ séché/i],['Crabe',/crabe/i],['Gâteaux de poisson',/gâteaux\ de\ poisson/i],['Thon',/thon/i]]],
['Légumes',[['Oignons verts',/oignons\ verts/i],['Oignon',/oignon/i],['Pommes de terre',/pommes\ de\ terre/i],['Patates douces',/patates\ douces/i],['Kabocha',/kabocha/i],['Courgette coréenne',/courgette\ coréenne/i],['Chou',/chou/i],['Chou chinois',/chou\ chinois/i],['Bomdong',/bomdong/i],['Minari',/minari/i],['Ciboulette',/ciboulette/i],['Épinards',/épinards/i],['Radis',/radis/i],['Champignons',/champignons/i],['Tomates',/tomates/i],['Concombre',/concombre/i],['Aubergine',/aubergine/i],['Ciboule',/ciboule/i],['Feuilles de périlla',/feuilles\ de\ périlla/i],['Armoise',/armoise/i],['Carottes',/carottes/i],['Poivrons',/poivrons/i],['Germes de soja',/germes\ de\ soja/i],['Germes de haricot mungo',/germes\ de\ haricot\ mungo/i],['Brocoli',/brocoli/i],['Algues',/algues/i],['Citron',/citron/i],['Pommes',/pommes/i]]],
['Plus',[['Tofu',/tofu/i],['Œufs',/œufs/i],['Fromage',/fromage/i],['Gâteaux de riz',/gâteaux\ de\ riz/i],['Nouilles',/nouilles/i],['Nouilles de verre',/nouilles\ de\ verre/i],['Pain',/pain/i],['Riz',/riz/i],['Lait',/lait/i],['Périlla moulue',/périlla\ moulue/i],['Algue gim',/algue\ gim/i],['Maïs',/maïs/i]]]
];
var hay=R.map(function(r){
  var items=[];
  r.groups.forEach(function(g){items=items.concat(g.items);});
  var labels=r.groups.map(function(g){return g.label;});
  var parts=[r.name,r.sub,r.extra].concat(items,labels);
  if(!items.length)parts=parts.concat(r.steps);
  parts.push(String(r.year));
  return {items:items,txt:norm(parts.join(' ')),name:norm(r.name+' '+r.extra)};
});
function chipHit(i,re){
  if(re.test(R[i].name)||re.test(R[i].sub))return true;
  if(hay[i].items.length)return hay[i].items.some(function(t){return re.test(t);});
  return R[i].steps.some(function(t){return re.test(t);});
}
var chips=[];
CH.forEach(function(pair){
  pair[1].forEach(function(c){
    var n=0;
    R.forEach(function(_,i){if(chipHit(i,c[1]))n++;});
    if(n>=9)chips.push({g:pair[0],label:c[0],re:c[1],n:n});
  });
});
var QUICK=['Bœuf','Porc','Canard','Poulet'];
var PAGE=60;
var S={q:'',y:0,on:{},sel:0,more:false,limit:PAGE,pin:false,serv:6,favOnly:false,detailOpen:false,compact:store('suyenini-compact',false)};
function $(id){return document.getElementById(id);}
function store(key,fallback){
  try{var v=localStorage.getItem(key);return v?JSON.parse(v):fallback;}catch(e){return fallback;}
}
function save(key,v){try{localStorage.setItem(key,JSON.stringify(v));}catch(e){}}
var FAVS=store('suyenini-favs',[]);
function rid(r){return r.code||r.link||r.name;}
function isFav(i){return FAVS.indexOf(rid(R[i]))!==-1;}
function drawCounts(){
  $('favCnt').textContent=FAVS.length;
  $('favBtn').setAttribute('aria-pressed',String(S.favOnly));
  var ft=$('favBtnTop');
  if(ft)ft.setAttribute('aria-pressed',String(S.favOnly));
  var fct=$('favCntTop');
  if(fct){fct.textContent=FAVS.length;fct.hidden=!FAVS.length;}
}
var mq=window.matchMedia('(min-width:900px)');
function terms(){return S.q.split(/[\s,]+/).map(norm).filter(Boolean);}
function match(i){
  var r=R[i];
  if(S.favOnly&&!isFav(i))return false;
  if(S.y&&r.year!==S.y)return false;
  for(var k=0;k<chips.length;k++){
    if(S.on[chips[k].label]&&!chipHit(i,chips[k].re))return false;
  }
  return terms().every(function(t){return hay[i].txt.indexOf(t)!==-1;});
}
function score(i){
  var t=terms();
  return (t.length&&t.every(function(x){return hay[i].name.indexOf(x)!==-1;}))?0:1;
}
function hl(s){
  var out=esc(s);
  var raw=S.q.split(/[\s,]+/).filter(Boolean);
  raw.forEach(function(w){
    var pat=esc(w).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    out=out.replace(new RegExp(pat,'gi'),function(m){return '<mark>'+m+'</mark>';});
  });
  if(out.indexOf('<mark>')===-1){
    for(var k=0;k<chips.length;k++){
      if(S.on[chips[k].label]&&chips[k].re.test(s))return '<mark>'+esc(s)+'</mark>';
    }
  }
  return out;
}
function chipBtn(c){
  return '<button class="chip" type="button" data-c="'+esc(c.label)+'" aria-pressed="'+(!!S.on[c.label])+'">'+esc(c.label)+'<small>'+c.n+'</small></button>';
}
function drawYears(){
  var ys=[[0,'Tout'],[2023,'2023'],[2024,'2024'],[2025,'2025'],[2026,'2026']];
  var h=ys.map(function(pair){
    var y=pair[0];
    var n=y?R.filter(function(r){return r.year===y;}).length:R.length;
    return '<button class="chip" type="button" data-y="'+y+'" aria-pressed="'+(S.y===y)+'">'+pair[1]+'<small>'+n+'</small></button>';
  }).join('');
  $('years').innerHTML=h;
}
function drawChips(){
  var top={};
  QUICK.forEach(function(l){top[l]=true;});
  var h='';
  if(S.more){
    CH.forEach(function(pair){
      var cs=chips.filter(function(c){return c.g===pair[0];}).sort(function(a,b){return b.n-a.n;});
      if(!cs.length)return;
      h+='<p class="grp">'+esc(pair[0])+'</p><div class="chips">'+cs.map(chipBtn).join('')+'</div>';
    });
  }else{
    h='<div class="chips quick">'+chips.filter(function(c){return top[c.label]||S.on[c.label];}).sort(function(a,b){var ai=QUICK.indexOf(a.label),bi=QUICK.indexOf(b.label);if(ai>=0&&bi>=0)return ai-bi;if(ai>=0)return -1;if(bi>=0)return 1;return b.n-a.n;}).map(chipBtn).join('')+'</div>';
  }
  h+='<button class="more" type="button" id="more">'+(S.more?'Afficher moins d’ingrédients':'Voir tous les ingrédients ('+chips.length+')')+'</button>';
  $('chips').innerHTML=h;
}
function fmtDate(d,long){
  if(!d)return '';
  var p=d.split('-');
  var mon=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'][(+p[1])-1]||'';
  return (+p[2])+' '+mon+' '+p[0];
}
function fmtNum(v){
  var r=Math.round(v*10)/10;
  return (r%1===0)?String(r):r.toFixed(1);
}
function scaleVal(v,unit,f){
  var x=v*f;
  if(unit==='kg'||unit==='g'){
    var grams=(unit==='kg'?v*1000:v)*f;
    if(grams>=1000)return fmtNum(Math.round(grams/10)/100)+'kg';
    return Math.round(grams)+'g';
  }
  if(unit==='L'||unit==='l'||unit==='ml'){
    var ml=(unit==='ml'?v:v*1000)*f;
    if(ml>=1000)return fmtNum(Math.round(ml/10)/100)+'L';
    return Math.round(ml)+'ml';
  }
  return fmtNum(x)+((unit==='kg'||unit==='g'||unit==='ml'||unit==='L')?'':' ')+unit;
}
var SCALE_UNITS='cuillère|bouteille|portions|feuilles|morceaux|poignées|feuilles|gousses|racines|louche|pièces|entier|paquet|tasse|tiges|boîte|botte|tête|bloc|kg|ml|L|l|g';
function scaleItem(text,serv){
  if(!serv||serv===6)return text;
  var f=serv/6;
  var done=[];
  function keep(str){done.push(str);return '\uE000'+(done.length-1)+'\uE001';}
  var out=String(text);
  out=out.replace(new RegExp('(\\d+(?:\\.\\d+)?)\\s*~\\s*(\\d+(?:\\.\\d+)?)\\s*('+SCALE_UNITS+')\\b','g'),
    function(m,a,b,u){
      var lo=scaleVal(parseFloat(a),u,f),hi=scaleVal(parseFloat(b),u,f);
      var loNum=lo.replace(new RegExp('('+SCALE_UNITS+')$'),'');
      return keep('environ '+loNum.trim()+'~'+hi);
    });
  out=out.replace(new RegExp('(\\d+)\\s*/\\s*(\\d+)\\s*('+SCALE_UNITS+')\\b','g'),
    function(m,a,b,u){return keep('environ '+scaleVal(parseInt(a,10)/parseInt(b,10),u,f));});
  out=out.replace(new RegExp('(about\\s*)?(\\d+(?:\\.\\d+)?)\\s*('+SCALE_UNITS+')\\b','g'),
    function(m,approx,v,u){return keep('environ '+scaleVal(parseFloat(v),u,f));});
  // bare count at end, e.g. "Eggs 3", "Onion 1"
  out=out.replace(/(\d+(?:\.\d+)?)\s*$/,function(m,v){return keep('environ '+fmtNum(parseFloat(v)*f));});
  return out.replace(/\uE000(\d+)\uE001/g,function(m,i){return done[+i];});
}
// Scale amounts inside instruction steps. Time (minutes/hours/seconds),
// temperature (degrees), servings statements and "cut into N pieces" are left alone.
var STEP_UNITS='c\.\ à\ soupe|bouteille|c\.\ à\ café|poignées|feuilles|morceaux|portions|racines|gousses|entier|paquet|onions|pièces|louche|boîte|tasse|botte|tiges|eggs|bloc|tête|kg|ml|L|l|g';
function scaleStep(text,serv){
  if(!serv||serv===6)return text;
  var f=serv/6;
  var done=[];
  function keep(str){done.push(str);return '\uE000'+(done.length-1)+'\uE001';}
  var out=String(text);
  out=out.replace(new RegExp('(\\d+(?:\\.\\d+)?)\\s*~\\s*(\\d+(?:\\.\\d+)?)\\s*('+STEP_UNITS+')\\b','g'),
    function(m,a,b,u){
      var lo=scaleVal(parseFloat(a),u,f),hi=scaleVal(parseFloat(b),u,f);
      var loNum=lo.replace(new RegExp('('+STEP_UNITS+')$'),'');
      return keep('environ '+loNum.trim()+'~'+hi);
    });
  out=out.replace(new RegExp('(\\d+)\\s*/\\s*(\\d+)\\s*('+STEP_UNITS+')\\b','g'),
    function(m,a,b,u){return keep('environ '+scaleVal(parseInt(a,10)/parseInt(b,10),u,f));});
  out=out.replace(new RegExp('(about\\s*)?(\\d+(?:\\.\\d+)?)\\s*('+STEP_UNITS+')\\b','g'),
    function(m,approx,v,u){return keep('environ '+scaleVal(parseFloat(v),u,f));});
  return out.replace(/\uE000(\d+)\uE001/g,function(m,i){return done[+i];});
}
function servUI(){
  var opts=[2,3,4,6];
  var btns=opts.map(function(n){
    return '<button type="button" data-serv="'+n+'" aria-pressed="'+(S.serv===n)+'">'
      +n+' portions'+(n===6?' (original)':'')+'</button>';
  }).join('');
  return '<div class="serv"><p class="serv-label">Portion</p>'
    +'<div class="serv-btns" role="group" aria-label="Choisir les portions">'+btns+'</div>'
    +'<p class="serv-note">Les quantités originales nourrissent notre famille de six. Les quantités d’ingrédients et d’instructions pour 2, 3 ou 4 portions sont simplement divisées de l’original, servez-vous-en comme guide et assaisonnez à votre goût. 1 cuillère = 15 ml.</p></div>';
}
// Shopping: Amazon is the default for languages other than Korean (Coupang)
// and Japanese (Qoo10). See LANGUAGES/SHOP_DEFAULT near the end of this file.
// Amazon Associates: set the tag here once the account is approved.
var AMAZON_TAG='';
function amazonUrl(q){
  return 'https://www.amazon.com/s?k='+encodeURIComponent(q)+(AMAZON_TAG?'&tag='+AMAZON_TAG:'');
}
// Korean pantry ingredients that are hard to find in local stores abroad.
// Fresh vegetables/meat are intentionally left out.
var AMAZON_KEYWORDS=['gochujang','doenjang','ssamjang','chunjang','doubanjiang','cheonggukjang','miso',
 'soy sauce','tsuyu','shio kombu','golden curry','curry powder','curry roux','gochugaru','chili flakes',
 'sesame oil','perilla oil','ground perilla','perilla seeds','sesame seeds','gim','seaweed','miyeok','dasima','kelp','hijiki',
 'tteok','rice cakes','kimchi','danmuji','jangajji','fish sauce','salted shrimp','pollock roe','myeongnan',
 'dashida','glass noodles','dangmyeon','somyeon','kalguksu','udon','ramyeon','fish cakes','eomuk','yubu',
 'nurungji','plum extract','cooking wine','mirin','cheongju','soju','oyster sauce','tuna extract',
 'pancake mix','frying mix','potato starch','jocheong','mulyeot','oligosaccharide','allulose','muscovado',
 'jujubes','pine nuts','dried shrimp','dried anchovies','anchovies','mandu','sujebi','doenjang'];
function amazonQuery(name){
  var n=String(name||'').toLowerCase();
  for(var i=0;i<AMAZON_KEYWORDS.length;i++){
    if(n.indexOf(AMAZON_KEYWORDS[i])!==-1)return name;
  }
  return null;
}
function ingName(t){
  var q=parseQty(t);
  var name=q?q.name:String(t);
  name=name.replace(/\([^)]*\)/g,' ')
    .replace(/\s*(environ|un peu|au goût|beaucoup|généreusement|une pincée|selon besoin).*$/i,'')
    .replace(/\s*[\d½¼].*$/,'')
    .replace(/[+·,]+$/,'')
    .trim();
  return name;
}
function mainAmazonIngredient(r){
  for(var i=0;i<r.groups.length;i++){
    for(var j=0;j<r.groups[i].items.length;j++){
      var n=ingName(r.groups[i].items[j]);
      if(n&&amazonQuery(n))return n;
    }
  }
  return null;
}
/* TIP 분리: 만드는 법에서 "💡 TIP" 마커 이후는 단계가 아니라 팁. (2026-12-15) */
function splitTips(steps){
  var out=[],tips=[];
  /* TIP 마커는 언어마다 다름: TIP / CONSEJO(es) / DICA(pt) / เคล็ดลับ(th) / 小贴士(zh) / MẸO(vi) / ASTUCE(fr) / TIPP(de) */
  var MARKERS=['CONSEJO','DICA','เคล็ดลับ','小贴士','MẸO','ASTUCE','TIPP','TIP'];
  for(var i=0;i<steps.length;i++){
    var s=String(steps[i]);
    var t=s.replace(/^\s+/,'').replace(/^💡\s*/,'');
    var rest=null;
    for(var k=0;k<MARKERS.length;k++){
      var mk=MARKERS[k];
      if(t===mk){rest='';break;}
      if(t.indexOf(mk)===0){
        var after=t.slice(mk.length);
        if(after===''||/^[!:\s]/.test(after)){
          rest=after.replace(/^[!:\s]+/,'');
          break;
        }
      }
    }
    if(rest!==null){
      if(rest)tips.push(rest);
      for(var j=i+1;j<steps.length;j++)tips.push(String(steps[j]));
      return {steps:out,tips:tips};
    }
    out.push(s);
  }
  return {steps:out,tips:[]};
}
/* 수연이네 책 3권 (book.html과 동일한 링크). 상세 하단에서 연결. */
var BOOKS=[
 {name:'수연이네 사남매 이유식',short:'사남매 이유식',price:'26,820원',stores:[
  {label:'교보문고',href:'https://product.kyobobook.co.kr/detail/S000220004356'},
  {label:'예스24',href:'https://www.yes24.com/product/search?query=9791192366685'},
  {label:'알라딘',href:'https://www.aladin.co.kr/search/wsearchresult.aspx?SearchTarget=Book&amp;SearchWord=9791192366685'},
  {label:'네이버도서',href:'https://search.shopping.naver.com/book/search?query=9791192366685'}]},
 {name:'수연이네 사 남매 사계절 완밥 레시피',short:'사계절 완밥 레시피',price:'25,200원',stores:[
  {label:'교보문고',href:'https://product.kyobobook.co.kr/detail/S000217065008'},
  {label:'예스24',href:'https://www.yes24.com/product/search?query=9791173573750'},
  {label:'알라딘',href:'https://www.aladin.co.kr/search/wsearchresult.aspx?SearchTarget=Book&amp;SearchWord=9791173573750'},
  {label:'네이버도서',href:'https://search.shopping.naver.com/book/search?query=9791173573750'}]},
 {name:'수연이네 삼 형제 완밥 레시피',short:'삼 형제 완밥 레시피',price:'25,200원',stores:[
  {label:'교보문고',href:'https://product.kyobobook.co.kr/detail/S000215027725'},
  {label:'예스24',href:'https://www.yes24.com/product/search?query=9791171179091'},
  {label:'알라딘',href:'https://www.aladin.co.kr/search/wsearchresult.aspx?SearchTarget=Book&amp;SearchWord=9791171179091'},
  {label:'네이버도서',href:'https://search.shopping.naver.com/book/search?query=9791171179091'}]}
];
function card(i){
  var r=R[i];
  var servings=S.serv+' portions';
  var time=r.time||'';
  var meta=[fmtDate(r.date,true),servings,time].filter(Boolean).join(' · ');
  var badge='<span class="issue">'+r.year+'</span>';
  var groups=r.groups.map(function(g){
    return '<h4>'+esc(g.label)+'</h4><ul>'+g.items.map(function(t){return '<li>'+hl(scaleItem(t,S.serv))+'</li>';}).join('')+'</ul>';
  }).join('');
  if(groups)groups=servUI()+groups;
  var st=splitTips(r.steps);
  var steps=st.steps.map(function(s){return '<li>'+hl(scaleStep(s.replace(/^-\s*/,''),S.serv))+'</li>';}).join('');
  var allTips=(r.tip||[]).concat(st.tips);
  var tips=allTips.length?'<div class="tips"><b>TIP</b><ul>'+allTips.map(function(t){return '<li>'+esc(String(t).replace(/^-\s*/,''))+'</li>';}).join('')+'</ul></div>':'';
  var link=/^https:\/\/www\.instagram\.com\/(reel|p)\/[\w-]+\/$/.test(r.link)
    ?'<a class="ig-btn" href="'+esc(r.link)+'" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1.2" fill="#fff" stroke="none"/></svg>Voir le reel</a>':'';
  var copyBtn=groups?'<button type="button" id="copy">Copier les ingrédients</button>'
    :(steps?'<button type="button" id="copy">Copier les instructions</button>':'');
  var favBtn='<button type="button" id="favToggle" aria-pressed="'+isFav(i)+'">'+(isFav(i)?'♥ Enregistré':'♡ Enregistrer')+'</button>';
  var note=r.note?'<p class="note">'+esc(r.note)+'</p>':'';
  var body;
  if(groups&&steps){
    body='<div class="body two"><div class="ing">'+groups+'</div><div class="how"><h4>Préparation</h4><ol>'+steps+'</ol>'+tips+note+'</div></div>';
  }else if(groups){
    body='<div class="body"><div class="ing">'+groups+'</div>'+note+'</div>';
  }else if(steps){
    body='<div class="body"><div class="how"><h4>Préparation</h4><ol>'+steps+'</ol>'+tips+note+'</div></div>';
  }else{
    body='<p class="detail-empty">Consultez la publication Instagram originale pour les ingrédients et les instructions.</p>';
  }
  var amz=groups?mainAmazonIngredient(r):null;
  var coupangBtn=amz?'<div class="coupang-row"><a class="coupang-btn" href="'+esc(amazonUrl(amz))+'" target="_blank" rel="noopener sponsored">🛒 Acheter des ingrédients coréens sur Amazon</a>'
    +'<p class="coupang-note">En tant qu’associés Amazon, nous gagnons sur les achats éligibles.</p></div>':'';
  var img=r.code?'<a class="detail-img-link" href="'+esc(r.link)+'" target="_blank" rel="noopener"><img class="detail-img" src="/thumbs-lg/'+r.code+'.jpg" alt="" loading="lazy" onerror="this.parentNode.remove()"></a>':'';
  return '<div class="card" id="detail">'
    +'<div class="dhead"><button type="button" id="detailClose" aria-label="Fermer le détail">✕</button><button type="button" id="shareBtn">Partager</button></div>'
    +'<div class="dbody">'+img+'<div class="chead"><h3>'+esc(r.name)+'</h3>'+badge+'</div>'
    +(r.sub?'<p class="csub">'+esc(r.sub)+'</p>':'')
    +(meta?'<p class="meta">'+esc(meta)+'</p>':'')
    +'<div class="acts">'+link+favBtn+copyBtn+'</div>'
    +body+coupangBtn+'</div></div>';
}
function place(){
  if(S.sel<0||!S.detailOpen)return;
  $('sheet').classList.add('detail-sheet');
  openModal(card(S.sel));
}
function filteredIds(){
  return R.map(function(_,i){return i;}).filter(match).sort(function(a,b){
    return score(a)-score(b)
      ||(R[a].sort<R[b].sort?1:R[a].sort>R[b].sort?-1:0)
      ||R[a].m-R[b].m
      ||(parseInt(R[a].page,10)||0)-(parseInt(R[b].page,10)||0);
  });
}
function keyIng(i){
  var g=R[i].groups&&R[i].groups[0];
  if(!g||!g.items)return '';
  return g.items.slice(0,3).map(function(t){
    return t.replace(/^\s*\*\s*/,'').replace(/\s*[\d½¼].*$/,'').replace(/\s*(environ|un peu|au goût|beaucoup|généreusement|une pincée|selon besoin).*$/i,'').trim();
  }).filter(Boolean).join(' · ');
}
window.cardImgErr=function(el){
  if(!el.dataset.fb){el.dataset.fb='1';el.src='/thumbs/'+el.dataset.code+'.jpg';}
  else{el.style.display='none';}
};
function draw(){
  var ids=filteredIds();
  var pos=ids.indexOf(S.sel);
  if(pos===-1){S.sel=ids.length?ids[0]:-1;pos=0;}
  else if(pos>=S.limit){
    if(S.pin){S.limit=pos+1;}
    else{S.sel=ids[0];pos=0;}
  }
  $('count').textContent=ids.length?(ids.length+' recettes'):'Aucune recette correspondante';
  var anyOn=Object.keys(S.on).length>0;
  $('reset').hidden=!(S.q||S.y||anyOn||S.favOnly);
  $('clr').hidden=!S.q;
  if(!ids.length){
    $('list').innerHTML='<li class="empty">'+(S.favOnly?'Aucune recette enregistrée. Ouvrez une recette et touchez Enregistrer.':'Essayez un autre nom ou ingrédient, ou effacez un filtre d’ingrédient.')+'</li>';
    closeModal();
    return;
  }
  var shown=ids.slice(0,S.limit);
  var h=shown.map(function(i){
    var r=R[i];
    var code=(r.link||'').match(/instagram\.com\/(?:reel|p)\/([\w-]+)/);
    var img=code?'<img class="rcard-img" src="/thumbs-lg/'+code[1]+'.jpg" data-code="'+code[1]+'" alt="" loading="lazy" onerror="cardImgErr(this)">':'<span class="rcard-img none"></span>';
    var fav=isFav(i);
    return '<li class="card-item"><div class="rcard" role="button" tabindex="0" data-i="'+i+'" aria-current="'+(i===S.sel)+'" aria-label="'+esc(r.name)+' Voir la recette">'
      +img
      +'<span class="rcard-main"><span class="rcard-text"><span class="rn">'+esc(r.name)+'</span>'
      +'<span class="rcard-ing">'+esc(keyIng(i))+'</span>'
      +'<span class="rcard-meta"><span class="rcard-serv">6 portions</span><span class="rcard-date">'+fmtDate(r.date)+'</span></span></span>'
      +'<button type="button" class="rcard-fav" data-i="'+i+'" aria-pressed="'+fav+'" aria-label="'+(fav?'Retirer':'Enregistrer')+'">'+(fav?'♥':'♡')+'</button></span>'
      +'</div></li>';
  }).join('');
  if(ids.length>shown.length){
    h+='<li class="more-li"><button class="more-list" type="button" id="moreList">Afficher plus · '+(ids.length-shown.length)+' recipes left</button></li>';
  }
  $('list').innerHTML=h;
  place();
}
function refilter(){S.limit=PAGE;S.pin=false;draw();}
var toastTimer=null;
function toast(t){
  var e=$('toast');
  e.textContent=t;
  e.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(function(){e.classList.remove('on');},1600);
}
function copyText(t,label){
  function done(){toast(label+' copié');}
  function fail(){
    var ta=document.createElement('textarea');
    ta.value=t;
    ta.style.position='fixed';ta.style.opacity='0';
    document.body.appendChild(ta);
    ta.select();
    try{
      if(document.execCommand('copy'))done();
      else toast('Copie impossible');
    }catch(e){toast('Copie impossible');}
    document.body.removeChild(ta);
  }
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(t).then(done).catch(fail);
  }else{fail();}
}
$('q').addEventListener('input',function(e){S.q=e.target.value;refilter();});
$('clr').addEventListener('click',function(){
  S.q='';$('q').value='';$('q').focus();refilter();
});
$('reset').addEventListener('click',function(){
  S.q='';$('q').value='';S.y=0;S.on={};S.favOnly=false;drawCounts();
  drawYears();drawChips();refilter();
});
$('years').addEventListener('click',function(e){
  if(!e.target.closest)return;
  var b=e.target.closest('[data-y]');
  if(!b)return;
  S.y=parseInt(b.getAttribute('data-y'),10);
  drawYears();refilter();
  var bar=document.querySelector('.bar');
  if(bar)bar.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
});
$('chips').addEventListener('click',function(e){
  if(e.target.closest&&e.target.closest('#more')){
    S.more=!S.more;drawChips();return;
  }
  var b=e.target.closest?e.target.closest('[data-c]'):null;
  if(!b)return;
  var c=b.getAttribute('data-c');
  if(S.on[c])delete S.on[c];else S.on[c]=true;
  drawChips();refilter();
});
document.addEventListener('click',function(e){
  if(e.target.closest&&e.target.closest('#detailClose')){
    closeModal();
    return;
  }
  var servBtn=e.target.closest?e.target.closest('[data-serv]'):null;
  if(servBtn){
    S.serv=parseInt(servBtn.getAttribute('data-serv'),10)||6;
    place();
    return;
  }
  if(e.target.closest&&e.target.closest('#moreList')){
    S.limit+=PAGE;draw();return;
  }
  var fv=e.target.closest?e.target.closest('.rcard-fav'):null;
  if(fv){
    var fi=parseInt(fv.getAttribute('data-i'),10);
    var fr=R[fi];if(!fr)return;
    var fid=rid(fr),fidx=FAVS.indexOf(fid);
    if(fidx===-1){FAVS.push(fid);toast('Enregistré');fv.textContent='♥';}
    else{FAVS.splice(fidx,1);toast('Retiré des enregistrés');fv.textContent='♡';}
    fv.setAttribute('aria-pressed',String(fidx===-1));
    fv.setAttribute('aria-label',fidx===-1?'Retirer':'Enregistrer');
    save('suyenini-favs',FAVS);drawCounts();
    if(S.favOnly)draw();
    return;
  }
  var row=e.target.closest?e.target.closest('.rcard'):null;
  if(row){
    S.sel=parseInt(row.getAttribute('data-i'),10);
    S.pin=true;
    S.serv=6;
    S.detailOpen=true;
    var rows=document.querySelectorAll('.rcard');
    rows.forEach(function(x){x.setAttribute('aria-current',String(x===row));});
    place();
    try{
      var code=R[S.sel].code;
      if(code&&window.location.hash!=='#'+code)history.replaceState(null,'','#'+code);
    }catch(err){}
    return;
  }
  if(e.target.closest&&e.target.closest('#copy')){
    var r=R[S.sel];
    if(!r)return;
    track('copy_click',{recipe:r.name.slice(0,80),what:r.groups.length?'ingredients':'steps'});
    if(r.groups.length){
      copyText(r.name+' ('+S.serv+' portions'+(S.serv===6?', original':', divisé de l’original de 6 portions à titre indicatif. 1 cuillère = 15 ml')+')\n'+r.groups.map(function(g){return '['+g.label+']\n'+g.items.map(function(t){return scaleItem(t,S.serv);}).join('\n');}).join('\n'),'Ingrédients');
    }else{
      var st2=splitTips(r.steps);
      var tipTxt=st2.tips.length?('\n\n💡 TIP\n'+st2.tips.join('\n')):'';
      copyText(r.name+' ('+S.serv+' servings)\n'+st2.steps.map(function(s){return scaleStep(s,S.serv);}).join('\n')+tipTxt,'Instructions');
    }
  }
});
document.addEventListener('keydown',function(e){
  if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('rcard')){
    e.preventDefault();e.target.click();
  }
});
if(mq.addEventListener)mq.addEventListener('change',place);
var hCode=window.location.hash.replace(/^#/,'');
if(hCode){
  for(var hi=0;hi<R.length;hi++){
    if(R[hi].code===hCode){S.sel=hi;S.pin=true;S.detailOpen=true;break;}
  }
}

/* ---- 랜덤 뽑기 / 즐겨찾기 ---- */
function openModal(html){$('sheet').innerHTML=html;$('modal').hidden=false;}
function closeModal(){
  $('modal').hidden=true;$('sheet').innerHTML='';
  $('sheet').classList.remove('detail-sheet');
  if(S.detailOpen){
    S.detailOpen=false;S.sel=-1;
    try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}
    var rows=document.querySelectorAll('.rcard');
    rows.forEach(function(x){x.setAttribute('aria-current','false');});
  }
}
$('modal').addEventListener('click',function(e){if(e.target===$('modal'))closeModal();});
/* ---- 바텀 시트 아래로 드래그해서 닫기 (2026-12-16) ---- */
(function(){
  var sh=$('sheet');if(!sh)return;
  var startY=0,dy=0,on=false;
  sh.addEventListener('touchstart',function(e){
    if(sh.scrollTop<=0){on=true;startY=e.touches[0].clientY;dy=0;sh.style.transition='none';}
  },{passive:true});
  sh.addEventListener('touchmove',function(e){
    if(!on)return;
    var d=e.touches[0].clientY-startY;
    if(d>0){dy=d;sh.style.transform='translateY('+d+'px)';e.preventDefault();}
    else{dy=0;sh.style.transform='';}
  },{passive:false});
  sh.addEventListener('touchend',function(){
    if(!on)return;on=false;sh.style.transition='';sh.style.transform='';
    if(dy>100)closeModal();
  },{passive:true});
})();
var slotTimer=null,slotPick=-1;
function spinRandom(){
  var pool=filteredIds();
  if(!pool.length){toast('Aucune recette à choisir. Effacez quelques filtres.');return;}
  openModal('<h3>Que mange-t-on aujourd’hui ?</h3><p class="sub">Un choix aléatoire parmi vos filtres actuels.</p>'
    +'<div class="slot-name" id="slotName">…</div>'
    +'<div class="sheet-btns"><button type="button" id="slotAgain">Choisir à nouveau</button>'
    +'<button type="button" class="primary" id="slotGo" disabled>Voir cette recette</button>'
    +'<button type="button" id="slotClose">Fermer</button></div>');
  var steps=0,total=22;
  clearTimeout(slotTimer);
  function tick(){
    slotPick=pool[Math.floor(Math.random()*pool.length)];
    var el=$('slotName');
    if(!el)return;
    el.textContent=R[slotPick].name;
    steps++;
    if(steps<total){
      slotTimer=setTimeout(tick,40+steps*steps*1.6);
    }else{
      var go=$('slotGo');if(go)go.disabled=false;
    }
  }
  tick();
  $('slotAgain').addEventListener('click',spinRandom);
  $('slotClose').addEventListener('click',closeModal);
  $('slotGo').addEventListener('click',function(){
    closeModal();
    S.sel=slotPick;S.pin=true;S.serv=6;S.detailOpen=true;
    draw();
  });
}
$('randomBtn').addEventListener('click',spinRandom);
$('favBtn').addEventListener('click',function(){
  if(document.body.classList.contains('yt-mode'))showRecipes();
  S.favOnly=!S.favOnly;
  drawCounts();refilter();
  if(S.favOnly&&!FAVS.length)toast('Aucune recette enregistrée');
});
var favTop=$('favBtnTop');
if(favTop)favTop.addEventListener('click',function(){$('favBtn').click();});
function parseQty(t){
  var m=String(t).match(/^(.*?)\s*(?:environ\s*)?(\d+(?:\.\d+)?)(?:\s*~\s*(\d+(?:\.\d+)?))?\s*(kg|ml|L|l|g|cuillère|bouteille|portions|feuilles|morceaux|poignées|feuilles|gousses|racines|louche|pièces|entier|paquet|tasse|tiges|boîte|botte|tête|bloc)?$/i);
  if(!m||!m[1].trim())return null;
  return {name:m[1].trim(),lo:parseFloat(m[2]),hi:m[3]?parseFloat(m[3]):parseFloat(m[2]),unit:m[4]?' '+m[4]:''};
}
document.addEventListener('click',function(e){
  if(e.target.closest&&e.target.closest('#favToggle')){
    var r=R[S.sel];if(!r)return;
    var id=rid(r),idx=FAVS.indexOf(id);
    if(idx===-1){FAVS.push(id);toast('Enregistré');}
    else{FAVS.splice(idx,1);toast('Retiré des enregistrés');}
    save('suyenini-favs',FAVS);drawCounts();draw();
    return;
  }
  if(e.target.closest&&e.target.closest('#shareBtn')){
    var r3=R[S.sel];if(!r3)return;
    var rlink='https://suyenini.co.kr/'+(r3.code?'#'+r3.code:'');
    var st=r3.name+' - '+rlink;
    if(navigator.share){navigator.share({title:r3.name,text:st,url:rlink}).catch(function(){});}
    else{copyText(st,'Recette');}
    return;
  }
});
$('fabSearch').addEventListener('click',function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({top:0,behavior:reduce?'auto':'smooth'});
  setTimeout(function(){
    var q=$('q');
    if(q)q.focus({preventScroll:true});
  },reduce?0:450);
});
/* 플로팅 검색 버튼: 상단 검색창이 화면 밖으로 스크롤된 뒤에만 표시 (2026-12-15) */
(function(){
  var fabWrap=document.querySelector('.fab-wrap');
  var sbox=document.querySelector('.sbox');
  if(!fabWrap||!sbox)return;
  function showFab(show){fabWrap.classList.toggle('show',!!show);}
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){showFab(!en.isIntersecting);});
    });
    io.observe(sbox);
  }else{
    var onScroll=function(){
      var r=sbox.getBoundingClientRect();
      showFab(r.bottom<0);
    };
    window.addEventListener('scroll',onScroll,{passive:true});
    onScroll();
  }
})();
/* 크게/촘촘히 보기 토글 (2026-12-15) */
(function(){
  var vt=$('viewToggle');
  if(!vt)return;
  function applyView(){
    document.body.classList.toggle('compact',S.compact);
    vt.setAttribute('aria-pressed',String(S.compact));
    vt.textContent=S.compact?'Vue large':'Vue compacte';
  }
  vt.addEventListener('click',function(){
    S.compact=!S.compact;
    save('suyenini-compact',S.compact);
    applyView();
  });
  applyView();
})();
/* 유튜브 섹션: 채널 @su_ye_nini, 2026-12-15 확인 데이터 */
var YT={"latest":[{"id":"tJi8kj7QAs4","title":"아내에게 사랑받는 법? 생각보다 간단합니다😉 | 남편용 초간단 레시피","views":"3.1만","date":"3일 전"},{"id":"Jd9wCAtGzUo","title":"생후 2주 신생아 현실 육아.. 여섯째를 낳아달라고?💦 | 맘마존•수유꿀템•오남매 육아","views":"6.6만","date":"10일 전"}],"popular":[{"id":"iHnWRk0D-HI","title":"벽난로에 다락방까지! 오남매 육아에 최적화 된 단독 주택🏡 | 수연이네 집들이","views":"77만","date":"1개월 전"},{"id":"4tPhsF3Dewo","title":"아들 셋 키우며 처음 겪는 일들😅 딸과의 젠더리빌💙🩷 | 다섯째 젠더리빌","views":"21만","date":"5개월 전"}],"educational":[{"id":"rkcAzkFFvLc","title":"1살 아기에게도 필요한 성교육? 영유아 성고민 전부 물어보고 왔습니다!👶🏻","views":"8.2만","date":"8개월 전"},{"id":"dDVX9exhgGg","title":"아이를 위한 필수 영상‼️ 소아질병 예방부터 대처법까지! | 유치 관리•포경수술•성조숙증•응급실 가는 기준","views":"3.7만","date":"6개월 전"}]};
var YT_ROWS=[["latest","Vidéos récentes"],["popular","Les plus vues"],["educational","Questions-réponses avec des experts"]];
var YT_META={pre:"",post:" vues"};
function ytCard(v){
  return '<a class="yt-card" href="https://www.youtube.com/watch?v='+v.id+'" target="_blank" rel="noopener" onclick="if(window.track)track(\'youtube_video_click\',{video:\''+v.id+'\'})">'
  +'<span class="yt-thumb"><img src="https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg" alt="" loading="lazy"></span>'
  +'<b>'+esc(v.title)+'</b><span>'+esc(YT_META.pre+v.views+YT_META.post+' · '+v.date)+'</span></a>';
}
function drawYT(){
  var el=$('ytRows');
  if(!el||el.dataset.done)return;
  el.dataset.done='1';
  el.innerHTML=YT_ROWS.map(function(row){
    return '<div class="yt-row"><h3>'+esc(row[1])+'</h3><div class="yt-grid">'+YT[row[0]].map(ytCard).join('')+'</div></div>';
  }).join('');
}
window.showYT=function(){
  document.body.classList.add('yt-mode');
  var r=$('recipeTab'),y=$('ytTab');
  if(r){r.classList.remove('active');r.removeAttribute('aria-current');}
  if(y){y.classList.add('active');y.setAttribute('aria-current','page');}
  drawYT();
  window.scrollTo(0,0);
};
window.showRecipes=function(){
  document.body.classList.remove('yt-mode');
  var r=$('recipeTab'),y=$('ytTab');
  if(y){y.classList.remove('active');y.removeAttribute('aria-current');}
  if(r){r.classList.add('active');r.setAttribute('aria-current','page');}
  window.scrollTo(0,0);
};
if(window.location.hash==='#youtube'){window.showYT();}
drawCounts();
drawYears();drawChips();draw();
})();

