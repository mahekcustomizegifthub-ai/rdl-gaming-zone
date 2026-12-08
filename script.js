/* ===== EDIT YOUR DETAILS HERE ===== */
const CONFIG = {
  phone: "91XXXXXXXXXX",          // number with country code, digits only (e.g. 919876543210)
  phoneDisplay: "+91 XXXXX XXXXX", // how the number is shown on the page
  mapEmbedUrl: "",                 // paste the src link from Google Maps > Share > Embed a map
  waMessage: "Hello RDL GAMING ZONE, I would like to know more about gaming sessions."
};
/* ================================== */
document.documentElement.classList.add('js');
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const ready = /^\d{10,15}$/.test(CONFIG.phone);
// contact links
$$('[data-wa]').forEach(a=>{
  if(ready){a.href=`https://wa.me/${CONFIG.phone}?text=${encodeURIComponent(CONFIG.waMessage)}`;a.target='_blank';a.rel='noopener'}
  else a.addEventListener('click',e=>{e.preventDefault();$('#contact').scrollIntoView()});
});
$$('[data-call]').forEach(a=>{ if(ready)a.href='tel:+'+CONFIG.phone; else a.addEventListener('click',e=>e.preventDefault()) });
$$('[data-phone]').forEach(s=>s.textContent=CONFIG.phoneDisplay);
// map
if(CONFIG.mapEmbedUrl){$('#mapBox').innerHTML=`<iframe src="${CONFIG.mapEmbedUrl}" title="RDL GAMING ZONE location" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`}
$('#yr').textContent=new Date().getFullYear();
// loader
const hide=()=>$('#loader').classList.add('done');
addEventListener('load',()=>setTimeout(hide,1500));
setTimeout(hide,3500);
// nav
const nav=$('#nav'),menu=$('#menu'),btn=$('#menuBtn');
addEventListener('scroll',()=>nav.classList.toggle('solid',scrollY>40),{passive:true});
const setMenu=o=>{menu.classList.toggle('open',o);btn.setAttribute('aria-expanded',o)};
btn.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
$$('#menu a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
// scroll reveal
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12}):null;
$$('.reveal').forEach(el=>io?io.observe(el):el.classList.add('in'));
// interactive cards: tap to toggle highlight on touch devices
$$('.card').forEach(c=>{
  c.addEventListener('click',()=>{const on=c.classList.contains('on');$$('.card.on').forEach(x=>x.classList.remove('on'));if(!on)c.classList.add('on')});
  c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`translateY(-8px) perspective(700px) rotateY(${x*8}deg) rotateX(${-y*8}deg)`});
  c.addEventListener('mouseleave',()=>c.style.transform='');
});
