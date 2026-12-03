/* Produce finder - Lighten Your Load.
   Powers the homepage hero box (.pf) and a magnifier added as the last item in the nav on every page.
   Runs entirely in the browser: nothing is sent anywhere. */
(function(){
var D=[{"n": "Strawberries", "g": "dd", "r": "1", "b": "Buy Organic", "i": "icons/strawberries.webp", "k": "strawberry", "s": "strawberries"}, {"n": "Apples", "g": "dd", "r": "2", "b": "Buy Organic", "i": "icons/apples.webp", "k": "apple", "s": "apples"}, {"n": "Spinach & leafy greens", "g": "dd", "r": "3", "b": "Buy Organic", "i": "icons/spinach-leafy-greens.webp", "k": "spinach silverbeet chard rocket leafy greens salad mesclun baby spinach", "s": "spinach-leafy-greens"}, {"n": "Grapes", "g": "dd", "r": "4", "b": "Buy Organic", "i": "icons/grapes.webp", "k": "grape sultana", "s": "grapes"}, {"n": "Stone fruit", "g": "dd", "r": "5", "b": "Buy Organic", "i": "icons/stone-fruit.webp", "k": "peach peaches nectarine nectarines apricot apricots plum plums cherry cherries", "s": "stone-fruit"}, {"n": "Blueberries", "g": "dd", "r": "6", "b": "Buy Organic", "i": "icons/blueberries.webp", "k": "blueberry berries", "s": "blueberries"}, {"n": "Pears", "g": "dd", "r": "7", "b": "Buy Organic", "i": "icons/pears.webp", "k": "pear nashi", "s": "pears"}, {"n": "Raspberries & blackberries", "g": "dd", "r": "8", "b": "Buy Organic", "i": "icons/raspberries-blackberries.webp", "k": "raspberry blackberry berries", "s": "raspberries-blackberries"}, {"n": "Lettuce", "g": "dd", "r": "9", "b": "Buy Organic", "i": "icons/lettuce.webp", "k": "iceberg cos romaine lettuce", "s": "lettuce"}, {"n": "Capsicum / bell peppers", "g": "dd", "r": "10", "b": "Buy Organic", "i": "icons/capsicum.webp", "k": "capsicum peppers pepper bell pepper", "s": "capsicum"}, {"n": "Celery", "g": "dd", "r": "11", "b": "Buy Organic", "i": "icons/celery.webp", "k": "celery", "s": "celery"}, {"n": "Kale & Asian greens", "g": "dd", "r": "12", "b": "Buy Organic", "i": "icons/kale-asian-greens.webp", "k": "kale bok choy pak choy choy sum gai lan asian greens", "s": "kale-asian-greens"}, {"n": "Broccoli & broccolini", "g": "tc", "r": "", "b": "Wash well", "i": "icons/broccoli-broccolini.webp", "k": "broccoli broccolini", "s": "broccoli-broccolini"}, {"n": "Cucumbers", "g": "tc", "r": "", "b": "Peel", "i": "icons/cucumbers.webp", "k": "cucumber lebanese continental", "s": "cucumbers"}, {"n": "Garlic", "g": "tc", "r": "", "b": "Buy AU-grown", "i": "icons/garlic.webp", "k": "garlic", "s": "garlic"}, {"n": "Ginger", "g": "tc", "r": "", "b": "Organic", "i": "icons/ginger.webp", "k": "ginger", "s": "ginger"}, {"n": "Green beans", "g": "tc", "r": "", "b": "Wash well", "i": "icons/green-beans.webp", "k": "beans green bean french beans", "s": "green-beans"}, {"n": "Oranges & citrus", "g": "tc", "r": "", "b": "Buy AU-grown", "i": "icons/oranges-citrus.webp", "k": "orange oranges lemon lemons lime limes mandarin mandarins grapefruit citrus", "s": "oranges-citrus"}, {"n": "Potatoes", "g": "tc", "r": "", "b": "Peel well", "i": "icons/potatoes.webp", "k": "potato spud spuds", "s": "potatoes"}, {"n": "Rockmelon", "g": "tc", "r": "", "b": "Scrub before cutting", "i": "icons/rockmelon.webp", "k": "rockmelon cantaloupe melon", "s": "rockmelon"}, {"n": "Snow peas & sugar snap peas", "g": "tc", "r": "", "b": "Wash well", "i": "icons/snow-snap-peas.webp", "k": "snow peas sugar snap peas", "s": "snow-snap-peas"}, {"n": "Tomatoes", "g": "tc", "r": "", "b": "Buy local", "i": "icons/tomatoes.webp", "k": "tomato cherry tomatoes", "s": "tomatoes"}, {"n": "Zucchini", "g": "tc", "r": "", "b": "Wash well", "i": "icons/zucchini.webp", "k": "zucchini courgette", "s": "zucchini"}, {"n": "Asparagus", "g": "fyb", "r": "", "b": "Cleanest", "i": "icons/asparagus.webp", "k": "asparagus", "s": "asparagus"}, {"n": "Avocados", "g": "fyb", "r": "", "b": "Cleanest", "i": "icons/avocado.webp", "k": "avocado avo avos", "s": "avocado"}, {"n": "Bananas", "g": "fyb", "r": "", "b": "", "i": "icons/bananas.webp", "k": "banana", "s": "bananas"}, {"n": "Beetroot", "g": "fyb", "r": "", "b": "", "i": "icons/beetroot.webp", "k": "beetroot beet", "s": "beetroot"}, {"n": "Cabbage", "g": "fyb", "r": "", "b": "", "i": "icons/cabbage.webp", "k": "cabbage", "s": "cabbage"}, {"n": "Carrots", "g": "fyb", "r": "", "b": "", "i": "icons/carrots.webp", "k": "carrot", "s": "carrots"}, {"n": "Cauliflower", "g": "fyb", "r": "", "b": "", "i": "icons/cauliflower.webp", "k": "cauliflower", "s": "cauliflower"}, {"n": "Eggplant", "g": "fyb", "r": "", "b": "", "i": "icons/eggplant.webp", "k": "eggplant aubergine", "s": "eggplant"}, {"n": "Frozen garden peas (shelled)", "g": "fyb", "r": "", "b": "", "i": "icons/frozen-peas.webp", "k": "peas frozen peas", "s": "frozen-peas"}, {"n": "Kiwifruit", "g": "fyb", "r": "", "b": "", "i": "icons/kiwifruit.webp", "k": "kiwi kiwifruit", "s": "kiwifruit"}, {"n": "Leeks", "g": "fyb", "r": "", "b": "", "i": "icons/leeks.webp", "k": "leek", "s": "leeks"}, {"n": "Mangoes", "g": "fyb", "r": "", "b": "", "i": "icons/mangoes.webp", "k": "mango", "s": "mangoes"}, {"n": "Mushrooms", "g": "fyb", "r": "", "b": "", "i": "icons/mushrooms.webp", "k": "mushroom", "s": "mushrooms"}, {"n": "Onions", "g": "fyb", "r": "", "b": "", "i": "icons/onions.webp", "k": "onion", "s": "onions"}, {"n": "Papaya / Pawpaw", "g": "fyb", "r": "", "b": "", "i": "icons/papaya.webp", "k": "papaya pawpaw", "s": "papaya"}, {"n": "Pineapples", "g": "fyb", "r": "", "b": "", "i": "icons/pineapples.webp", "k": "pineapple", "s": "pineapples"}, {"n": "Pumpkin", "g": "fyb", "r": "", "b": "", "i": "icons/pumpkin.webp", "k": "pumpkin butternut", "s": "pumpkin"}, {"n": "Shallots & spring onions", "g": "fyb", "r": "", "b": "", "i": "icons/shallots-spring-onions.webp", "k": "shallot shallots spring onion scallion", "s": "shallots-spring-onions"}, {"n": "Sweet corn", "g": "fyb", "r": "", "b": "", "i": "icons/sweet-corn.webp", "k": "corn sweetcorn", "s": "sweet-corn"}, {"n": "Sweet potato", "g": "fyb", "r": "", "b": "", "i": "icons/sweet-potato.webp", "k": "sweet potato kumara", "s": "sweet-potato"}, {"n": "Watermelon", "g": "fyb", "r": "", "b": "", "i": "icons/watermelon.webp", "k": "watermelon melon", "s": "watermelon"}];
var G={dd:{name:"The Dirty Dozen AU",url:"dirty-dozen.html",cls:"pf-dd",act:"Buy organic if you can"},
tc:{name:"Tread Carefully",url:"tread-carefully.html",cls:"pf-tc",act:""},
fyb:{name:"Fill Your Basket",url:"fill-your-basket.html",cls:"pf-fyb",act:"Fewest residues detected"}};
var EX=["grapes","avocado","spinach","garlic","strawberries","tomatoes"];
var ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';
var P=[
{n:"Grow your own",u:"what-can-i-do.html#grow",l:"What can I do · Grow your own",c:"var(--clean,#2d6a4f)",k:"grow garden gardening grow your own pots raised bed soil lead vegesafe community garden crop swap swap seedlings backyard"},
{n:"Know your farmer",u:"what-can-i-do.html#farmer",l:"What can I do · Know your farmer",c:"#8a6d3b",k:"farmer farmers market markets local grower organic certified certification label labels bud demeter ofc organic food chain natural chemical free"},
{n:"Speak up",u:"what-can-i-do.html#speak-up",l:"What can I do · Speak up",c:"var(--tread,#5a3d9a)",k:"speak up petition petitions mp member parliament senator senators council councils write letter email apvma submission submissions consultation spraymap spray map spraying advocacy campaign change"},
{n:"Chip in for testing",u:"what-can-i-do.html#chip-in",l:"What can I do · Chip in",c:"var(--dirty,#b5341a)",k:"chip in donate donation donations support fund funding residue report testing tests pesticide action australia paa"},
{n:"Wash what you buy",u:"what-can-i-do.html#how-to-wash",l:"What can I do · Washing",c:"var(--ink,#1a1a1a)",k:"wash washing rinse rinsing soak soaking bicarb bicarbonate baking soda vinegar clean cleaning scrub peel peeling"},
{n:"The Dirty Dozen AU",u:"dirty-dozen.html",l:"Guide · Buy organic if you can",c:"var(--dirty,#b5341a)",k:"dirty dozen guide list highest residues buy organic download pdf"},
{n:"Tread Carefully",u:"tread-carefully.html",l:"Guide · Wash, peel or buy local",c:"var(--tread,#5a3d9a)",k:"tread carefully guide list download pdf"},
{n:"Fill Your Basket",u:"fill-your-basket.html",l:"Guide · Fewest residues detected",c:"var(--clean,#2d6a4f)",k:"fill your basket guide clean fifteen cleanest lowest residues download pdf"},
{n:"Sources",u:"resources.html",l:"Bibliography · How we work",c:"#1a5a7a",k:"sources source bibliography references reference studies research data evidence how we work methodology"},
{n:"Contact us",u:"contact.html",l:"Questions, corrections and requests",c:"#2d6a4f",k:"contact email message get in touch question feedback correction error media request"},
{n:"Privacy",u:"privacy.html",l:"How we handle your data",c:"#555",k:"privacy data email unsubscribe cookies analytics"}
];
var DOC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg>';
function norm(s){return s.toLowerCase().replace(/&/g,' ').replace(/[^a-z ]/g,' ').replace(/\s+/g,' ').trim()}
function score(d,q){var name=norm(d.n),k=norm(d.k+' '+d.n),w=k.split(' ');
 if(name===q)return 100; if(name.indexOf(q)===0)return 90;
 for(var i=0;i<w.length;i++){if(w[i]===q)return 85; if(w[i].indexOf(q)===0)return 70}
 if(k.indexOf(q)>-1)return 50; if(q.length>3&&q.slice(-1)==='s')return score(d,q.slice(0,-1))-5; return 0}
function render(box,raw){var list=box.querySelector('.pf-results'),q=norm(raw),site=box.classList.contains('pf-in-overlay');
 if(q.length<2){list.innerHTML='';list.hidden=true;return}
 var r=D.map(function(d){return[score(d,q),d,0]}).concat(site?P.map(function(d){return[score(d,q)-3,d,1]}):[]).filter(function(x){return x[0]>0}).sort(function(a,b){return b[0]-a[0]}).slice(0,6);
 list.hidden=false;
 if(!r.length){var pm=!site&&P.some(function(d){return score(d,q)>0});
  var ss='<li class="pf-none pf-site">Looking for something else? <button type="button" class="pf-site-btn" data-q="'+raw.replace(/"/g,'&quot;')+'">'+ICON+' Try our site search</button></li>';
  var ask='<li class="pf-none">Not in our guides yet. <a href="contact.html?topic=produce&item='+encodeURIComponent(raw.trim())+'">Ask us to look into it →</a></li>';
  list.innerHTML=site?ask:(pm?ss:ask+ss);return}
 list.innerHTML=r.map(function(x){var d=x[1];
  if(x[2]){return '<li><a class="pf-hit pf-page" style="--c:'+d.c+';--clt:#f3f1ec" href="'+d.u+'"><span class="pf-ico">'+DOC+'</span><span class="pf-txt"><span class="pf-name">'+d.n+'</span><span class="pf-line">'+d.l+'</span></span><span class="pf-go" aria-hidden="true">→</span></a></li>'}
  var g=G[d.g],line=g.name+(d.g==='dd'&&d.r?' · #'+d.r:'')+' · '+(d.g==='tc'?d.b:g.act);
  return '<li><a class="pf-hit '+g.cls+'" href="'+g.url+'#'+d.s+'"><img src="'+d.i+'" alt="" width="40" height="40"><span class="pf-txt"><span class="pf-name">'+d.n+'</span><span class="pf-line">'+line+'</span></span><span class="pf-go" aria-hidden="true">→</span></a></li>'}).join('')}
function wire(box){var inp=box.querySelector('input'),i=0,site=box.classList.contains('pf-in-overlay');
 if(site){inp.setAttribute('enterkeyhint','search');inp.addEventListener('keydown',function(e){if(e.key==='Enter'&&inp.value.trim()){e.preventDefault();location.href='search.html?q='+encodeURIComponent(inp.value.trim())}});return}
 inp.addEventListener('input',function(){render(box,inp.value)});
 inp.addEventListener('keydown',function(e){if(e.key==='Enter'){var a=box.querySelector('.pf-hit');if(a){e.preventDefault();location.href=a.href}}});
 if(!box.classList.contains('pf-in-overlay'))setInterval(function(){if(!inp.value&&document.activeElement!==inp){i=(i+1)%EX.length;inp.placeholder='Try \u201c'+EX[i]+'\u201d'}},2600)}
document.querySelectorAll('.pf').forEach(wire);
document.addEventListener('click',function(e){var b=e.target.closest('.pf-site-btn');if(b){location.href='search.html?q='+encodeURIComponent(b.getAttribute('data-q').trim())}});

/* Nav magnifier + overlay */
var hero=document.getElementById('pf-home');
var ov=document.createElement('div');ov.className='pf-overlay';ov.hidden=true;
ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Search our site');
ov.innerHTML='<div class="pf-sheet"><div class="pf pf-in-overlay" role="search"><label for="pf-ov">Search our site</label><div class="pf-field">'+ICON+'<input id="pf-ov" type="search" autocomplete="off"></div><ul class="pf-results" hidden></ul></div><button class="pf-close" type="button" aria-label="Close search">×</button></div>';
document.body.appendChild(ov);wire(ov.querySelector('.pf'));
var ovIn=ov.querySelector('input'),last=null;
function openF(q){var sq=document.getElementById('ss-q');if(sq){sq.focus();sq.select();return}last=document.activeElement;ov.hidden=false;document.body.classList.add('pf-locked');if(typeof q==='string'){ovIn.value=q}setTimeout(function(){ovIn.focus()},30)}
function closeF(){ov.hidden=true;document.body.classList.remove('pf-locked');if(last)last.focus()}
ov.addEventListener('click',function(e){if(e.target===ov||e.target.closest('.pf-close'))closeF()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!ov.hidden)closeF()});
function mkBtn(cls){var b=document.createElement('button');b.type='button';b.className=cls;b.setAttribute('aria-label','Search our site');b.innerHTML=ICON;b.addEventListener('click',function(){openF()});return b}
var nl=document.querySelector('.lyl-nav .nav-links');
if(nl){var li=document.createElement('li');li.className='pf-nav-li';li.appendChild(mkBtn('pf-nav-btn'));nl.appendChild(li)}
var banner=document.querySelector('.page-header')||document.querySelector('.hero');
if(banner&&!hero){banner.appendChild(mkBtn('pf-mbtn'));banner.classList.add('has-pf-mbtn')}

/* Landed from the finder on a guide: highlight the item and offer "Find another" */
var GLOW={'dirty-dozen.html':['var(--dirty,#b5341a)','var(--dirty-lt,#fdf1ee)'],'tread-carefully.html':['var(--tread,#5a3d9a)','var(--tread-lt,#f5f2fd)'],'fill-your-basket.html':['var(--clean,#2d6a4f)','var(--clean-lt,#eef7f2)']};
var here=location.pathname.split('/').pop()||'index.html',gc=GLOW[here];
if(gc&&document.querySelector('li.produce-item')){
 var pov=document.createElement('div');pov.className='pf-overlay';pov.hidden=true;
 pov.setAttribute('role','dialog');pov.setAttribute('aria-modal','true');pov.setAttribute('aria-label','Produce Finder');
 pov.innerHTML='<div class="pf-sheet"><div class="pf pf-produce-ov" role="search"><label for="pf-again">Produce Finder: What’s in your shop today?</label><div class="pf-field">'+ICON+'<input id="pf-again" type="search" autocomplete="off" placeholder="Try “grapes”"></div><ul class="pf-results" hidden></ul></div><button class="pf-close" type="button" aria-label="Close Produce Finder">×</button></div>';
 document.body.appendChild(pov);var pbox=pov.querySelector('.pf'),pin=pov.querySelector('input'),plast=null;wire(pbox);
 function openP(){plast=document.activeElement;pin.value='';render(pbox,'');pov.hidden=false;document.body.classList.add('pf-locked');setTimeout(function(){pin.focus()},30)}
 function closeP(back){pov.hidden=true;document.body.classList.remove('pf-locked');if(back&&plast)plast.focus()}
 pov.addEventListener('click',function(e){if(e.target===pov||e.target.closest('.pf-close'))closeP(true);else if(e.target.closest('.pf-hit'))closeP(false)});
 pin.addEventListener('keydown',function(e){if(e.key==='Enter')closeP(false)});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pov.hidden)closeP(true)});
 var again=document.createElement('button');again.type='button';again.className='pf-again';again.innerHTML=ICON+'<span>Find another</span>';
 again.addEventListener('click',openP);
 function land(){
  var old=document.querySelector('.pf-landed');if(old)old.classList.remove('pf-landed');
  var id=decodeURIComponent(location.hash.slice(1)),li=id&&document.getElementById(id);
  if(!li||!li.matches('li.produce-item')){if(again.parentNode)again.remove();return}
  li.style.setProperty('--pf-c',gc[0]);li.style.setProperty('--pf-lt',gc[1]);
  var nt=li.querySelector('.note')||li.querySelector('.name');
  again.style.gridColumn=nt?getComputedStyle(nt).gridColumnStart+' / -1':'';
  li.appendChild(again);void li.offsetWidth;li.classList.add('pf-landed');
 }
 window.addEventListener('hashchange',land);land();
}
})();
