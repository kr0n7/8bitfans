var ALL=[],shown=0,PAGE=60;
var grid=document.getElementById('grid'),count=document.getElementById('count'),more=document.getElementById('more');
function fmt(eur){return eur?('€'+eur.toFixed(2).replace('.',',')):'price n/a'}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function card(c){
  var img=c.img?'<img loading="lazy" src="'+esc(c.img)+'" alt="'+esc(c.t)+' box art">':'<div class="nocover">NO COVER<br>ON FILE</div>';
  return '<article class="card">'+img+'<div class="body"><h3>'+c.t+'</h3><p class="price'+(c.eur?'':' none')+'">'+fmt(c.eur)+' loose</p></div></article>';
}
function current(){
  var q=document.getElementById('q').value.trim().toLowerCase();
  var sort=document.getElementById('sort').value;
  var list=ALL.filter(function(c){return !q||c.t.toLowerCase().indexOf(q)>-1});
  if(sort==='price-desc')list.sort(function(a,b){return (b.eur||0)-(a.eur||0)});
  else if(sort==='price-asc')list.sort(function(a,b){return (a.eur||99999)-(b.eur||99999)});
  else list.sort(function(a,b){return a.t.localeCompare(b.t)});
  return list;
}
function render(reset){
  var list=current();
  if(reset)shown=0;
  shown=Math.min(shown+PAGE,list.length);
  grid.innerHTML=list.slice(0,shown).map(card).join('')||'<p class="sub">No titles match that search.</p>';
  count.textContent=list.length+' titles';
  more.style.display=shown<list.length?'block':'none';
  more.textContent='Show more ('+(list.length-shown)+' remaining)';
}
more.addEventListener('click',function(){render(false)});
document.getElementById('q').addEventListener('input',function(){render(true)});
document.getElementById('sort').addEventListener('change',function(){render(true)});
fetch('catalog.json').then(function(r){return r.json()}).then(function(d){ALL=d;render(true)});
