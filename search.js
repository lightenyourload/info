/* Site search - Lighten Your Load.
   Full-text search across every page listed in sitemap.xml (so pages kept out of the sitemap, like drafts, stay out of search).
   Runs entirely in the browser: pages are fetched from this site and searched here; nothing is sent anywhere else. */
(function(){
var form=document.getElementById('ss-form'),inp=document.getElementById('ss-q'),out=document.getElementById('ss-results'),st=document.getElementById('ss-status');
if(!form) return;
var SKIP='script,style,noscript,svg,nav,.site-nav,.lyl-nav,.page-footer,footer,form,input,select,textarea,button,.pf,.pf-overlay,.signup,.sr-only,[hidden],.produce-item>.num';
var BOUND='h1,h2,h3,h4,li[id],section[id]';
var units=null;

function fold(s){return (s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase()}
function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function clean(s){return s.replace(/\s+/g,' ').trim()}

function pages(){
  return fetch('sitemap.xml').then(function(r){return r.text()}).then(function(x){
    var locs=[].map.call(new DOMParser().parseFromString(x,'application/xml').getElementsByTagName('loc'),function(l){
      var p=new URL(l.textContent.trim()).pathname.replace(/^\//,'');return p||'index.html'});
    return locs.length?locs:['index.html'];
  }).catch(function(){return['index.html','dirty-dozen.html','tread-carefully.html','fill-your-basket.html','what-can-i-do.html','resources.html','privacy.html']});
}

function titleFor(el){
  if(/^H\d$/.test(el.tagName)) return clean(el.textContent);
  var n=el.querySelector('.name');
  if(n) return clean((n.childNodes[0]||n).textContent);
  var h=el.querySelector('h1,h2,h3,h4');
  return h?clean(h.textContent):'';
}

function indexPage(url,html){
  var doc=new DOMParser().parseFromString(html,'text/html');
  var pt=clean((doc.title||url).replace(/\s*[-|·–—]\s*Lighten Your Load\s*$/i,''));
  if(url==='index.html'||/^Lighten Your Load/i.test(pt)) pt='Home';
  doc.querySelectorAll(SKIP).forEach(function(e){e.remove()});
  var list=[],cur={page:pt,url:url,title:pt,anchor:'',text:''};list.push(cur);
  var w=doc.createTreeWalker(doc.body,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);
  var n;
  while((n=w.nextNode())){
    if(n.nodeType===1){
      if(n.matches(BOUND)){
        var a=n.id?n:(n.parentElement&&n.parentElement.closest('[id]'));
        cur={page:pt,url:url,title:titleFor(n)||pt,anchor:a?a.id:'',text:''};list.push(cur);
      }
    } else cur.text+=' '+n.nodeValue;
  }
  return list.map(function(u){u.text=clean(u.text);if(u.title&&u.text.indexOf(u.title)===0)u.text=u.text.slice(u.title.length).trim();u.f=fold(u.text);u.ft=fold(u.title);return u}).filter(function(u){return u.text.length>2});
}

function load(){
  if(units) return Promise.resolve(units);
  return pages().then(function(ps){
    return Promise.all(ps.map(function(p){
      return fetch(p).then(function(r){return r.ok?r.text():''}).then(function(h){return h?indexPage(p,h):[]}).catch(function(){return[]});
    }));
  }).then(function(all){units=[].concat.apply([],all);return units});
}

function rx(w){return new RegExp('(^|[^a-z0-9])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'g')}
function score(u,words){
  var s=0;
  for(var i=0;i<words.length;i++){
    var r=rx(words[i]),inT=r.test(u.ft),m=u.f.match(rx(words[i]));
    if(!inT&&!m) return 0;
    if(inT) s+=10+(u.ft===words[i]?10:0);
    if(m) s+=Math.min(3,m.length);
  }
  // reference lists mention everything; let the pages that explain a topic come first
  if(u.url==='resources.html'||/^references$/i.test(u.title)) s*=0.25;
  return s;
}

function snippet(u,words){
  var t=u.text,f=u.f,at=-1;
  for(var i=0;i<words.length&&at<0;i++){var mm=rx(words[i]).exec(f);if(mm)at=mm.index+mm[1].length}
  var start=Math.max(0,at-70),end=Math.min(t.length,(at<0?0:at)+150);
  if(start>0){var sp=t.indexOf(' ',start);if(sp>-1&&sp<at)start=sp+1}
  if(end<t.length){var ep=t.lastIndexOf(' ',end);if(ep>start)end=ep}
  var s=t.slice(start,end),fs=fold(s),marks=[];
  words.forEach(function(w){var r=rx(w),mm;while((mm=r.exec(fs))){var j=mm.index+mm[1].length;marks.push([j,j+w.length])}});
  marks.sort(function(a,b){return a[0]-b[0]});
  var o='',p=0;
  marks.forEach(function(m){if(m[0]<p)return;o+=esc(s.slice(p,m[0]))+'<mark>'+esc(s.slice(m[0],m[1]))+'</mark>';p=m[1]});
  o+=esc(s.slice(p));
  return (start>0?'… ':'')+o+(end<t.length?' …':'');
}

function run(raw){
  var q=clean(raw||'');
  inp.value=q;
  document.title=(q?'“'+q+'” - ':'')+'Search - Lighten Your Load';
  out.innerHTML='';
  if(q.length<2){st.textContent='';return}
  st.textContent='Searching…';
  var words=fold(q).split(' ').filter(function(w){return w.length>1});
  load().then(function(us){
    var seen={},r=us.map(function(u){return[score(u,words),u]}).filter(function(x){return x[0]>0}).sort(function(a,b){return b[0]-a[0]})
      .filter(function(x){var k=x[1].url+'#'+x[1].anchor+'|'+x[1].title;if(seen[k])return false;seen[k]=1;return true}).slice(0,40);
    if(!r.length){
      st.innerHTML='Nothing on our site matches <strong>“'+esc(q)+'”</strong> yet.';
      out.innerHTML='<li class="ss-none"><p>Can’t find what you’re after? Let us know and we’ll look into it.</p><a class="ss-btn" href="contact.html?topic=general&item='+encodeURIComponent(q)+'">Get in touch →</a></li>';
      return;
    }
    st.innerHTML=r.length+(r.length===40?'+':'')+' result'+(r.length===1?'':'s')+' for <strong>“'+esc(q)+'”</strong>';
    out.innerHTML=r.map(function(x){var u=x[1],href=u.url+(u.anchor?'#'+u.anchor:'');
      var crumb=u.page+(u.title&&u.title!==u.page?' › '+esc(u.title):'');
      return '<li><a class="ss-hit" href="'+href+'"><span class="ss-crumb">'+esc(u.page)+'</span><span class="ss-title">'+esc(u.title&&u.title!==u.page?u.title:u.page)+'</span><span class="ss-snip">'+snippet(u,words)+'</span></a></li>'}).join('');
  });
}

form.addEventListener('submit',function(e){e.preventDefault();var q=clean(inp.value);
  history.replaceState(null,'','search.html'+(q?'?q='+encodeURIComponent(q):''));run(q)});
run(new URLSearchParams(location.search).get('q'));
if(!inp.value) inp.focus();
})();
