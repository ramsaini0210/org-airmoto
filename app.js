(function(){
var d=document,h=d.querySelector('header.top'),b=d.querySelector('.burger'),m=d.getElementById('menu');
d.documentElement.classList.add('js');
if(!h.classList.contains('solid')){var s=function(){h.classList.toggle('solid',window.scrollY>30)};window.addEventListener('scroll',s,{passive:true});s()}
function menu(o){m.classList.toggle('show',o);h.classList.toggle('menu',o);b.setAttribute('aria-expanded',o)}
b.addEventListener('click',function(){menu(!m.classList.contains('show'))});
m.addEventListener('click',function(){menu(false)});
d.querySelectorAll('.item button').forEach(function(x){x.addEventListener('click',function(){var o=x.closest('.item').classList.toggle('open');x.setAttribute('aria-expanded',o)})});
var f=d.querySelectorAll('.fade');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){e.forEach(function(i){if(i.isIntersecting){i.target.classList.add('in');io.unobserve(i.target)}})},{rootMargin:'0px 0px -30px'});f.forEach(function(x){io.observe(x)})}
else f.forEach(function(x){x.classList.add('in')});
})();
