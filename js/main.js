(()=>{
document.documentElement.classList.add('js');
const masks=[...document.querySelectorAll('[data-mask]')];
for(const el of masks){
  const walk=n=>{for(const c of [...n.childNodes]){
    if(c.nodeType===3){const f=document.createDocumentFragment();
      for(const t of c.textContent.split(/([ \n]+)/)){if(!t)continue;
        if(/^[ \n]+$/.test(t)){f.append(' ');continue}
        const w=document.createElement('span');w.className='w';const i=document.createElement('span');i.textContent=t;w.append(i);f.append(w)}
      c.replaceWith(f)}
    else if(c.nodeType===1&&c.tagName!=='BR')walk(c)}};
  walk(el);
}
// glue punctuation to the word before it (e.g. "PROCESS,")
document.querySelectorAll('em').forEach(em=>{const a=em.nextSibling;if(a&&a.nodeType===1&&a.classList.contains('w')&&/^[.,]$/.test(a.textContent)){const g=document.createElement('span');g.style.whiteSpace='nowrap';const last=em.lastElementChild;last.before(g);g.append(last,a);last.style.color='#000'}});
const stagger=el=>{
  if(el.hasAttribute('data-mask')){let line=-1,y=null;el.querySelectorAll('.w').forEach(w=>{const t=w.offsetTop;if(y===null||Math.abs(t-y)>8){line++;y=t}w.style.setProperty('--d',(line*.12+(el.tagName==='H1'?.1:0))+'s')})}
  if(el.classList.contains('logos'))[...el.children].forEach((c,i)=>c.style.setProperty('--d',i*.1+'s'));
};
document.querySelectorAll('.card').forEach((c,i)=>c.style.setProperty('--d',i*.14+'s'));
const targets=[...masks,...document.querySelectorAll('.pop')];
const enter=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){stagger(e.target);e.target.classList.add('in')}}),{threshold:.15});
// reset once fully off screen, so it replays on the next visit
const leave=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)e.target.classList.remove('in')}),{rootMargin:'40px 0px'});
(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>targets.forEach(t=>{enter.observe(t);leave.observe(t)}));
const nav=document.querySelector('.nav'),btn=nav.querySelector('.menu');
const set=o=>{nav.classList.toggle('open',o);btn.setAttribute('aria-expanded',o)};
btn.addEventListener('click',()=>set(!nav.classList.contains('open')));
nav.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>set(false)));
})();
