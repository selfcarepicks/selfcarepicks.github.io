(function(){
var h=document.querySelector('header');
var b=document.querySelector('.burger');
if(b){b.addEventListener('click',function(){var o=h.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'Close':'Menu'})}
var p=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('header nav a').forEach(function(a){if(a.getAttribute('href')===p)a.setAttribute('aria-current','page')});
if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.12});
 document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
}else{document.querySelectorAll('.rv').forEach(function(el){el.classList.add('on')})}
/* count taps on store buttons (no cookies, no personal data) */
document.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a[rel~="sponsored"]');
 if(!a||a.hasAttribute('data-goatcounter-click')||!window.goatcounter||!goatcounter.count)return;
 var c=a.closest('.prod'),t=c&&c.querySelector('h1,h3'),n=((t&&t.textContent)||a.textContent||'link').trim().slice(0,60);
 goatcounter.count({path:'buy | '+p.replace('.html','')+' | '+n,title:'Store button: '+n,event:true});
});
})();
