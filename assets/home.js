var buttons=document.querySelectorAll('.filters button');
var posts=document.querySelectorAll('#posts .post');
function filter(name){
  buttons.forEach(function(b){b.setAttribute('aria-pressed', b.dataset.filter===name ? 'true' : 'false')});
  posts.forEach(function(p){p.style.display=(name==='all'||p.dataset.gallery===name)?'':'none'});
}
buttons.forEach(function(b){b.addEventListener('click',function(){filter(b.dataset.filter)})});
document.querySelectorAll('[data-goto]').forEach(function(a){
  a.addEventListener('click',function(){filter(a.dataset.goto)});
});
