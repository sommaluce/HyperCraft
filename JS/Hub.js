const Hub=(()=>{
 const get=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('atlas.'+key))??fallback}catch{return fallback}};
 const set=(key,value)=>{try{localStorage.setItem('atlas.'+key,JSON.stringify(value))}catch{}};
 const toggle=(key,id)=>{let list=get(key,[]);list=list.includes(id)?list.filter(n=>n!==id):[...list,id];set(key,list);return list.includes(id)};
 const pop=document.createElement('dialog');
 document.body.append(pop);
 const show=html=>{
  pop.innerHTML='<form method="dialog" class="dismiss"><button aria-label="Close">×</button></form>'+html;
  if(!pop.open)pop.showModal();
  pop.scrollTop=0;
  return pop;
 };
 const links={Home:'Index','World map':'Map',Store:'Shop',Player:'Profile',Cart:'Cart',News:'News',Rules:'Rules',About:'aboutus','Log in':'Login'};
 function palette(){
  show('<h2>Jump to</h2><input aria-label="Find a page" placeholder="Search pages"><section class="jump">'+Object.entries(links).map(([title,url])=>'<a href="'+url+'.html">'+title+'</a>').join('')+'</section>');
  const field=pop.querySelector('input');field.focus();
  field.oninput=()=>pop.querySelectorAll('a').forEach(a=>a.hidden=!a.textContent.toLowerCase().includes(field.value.toLowerCase()));
  field.onkeydown=e=>{if(e.key==='Enter')pop.querySelector('a:not([hidden])')?.click()};
 }
 document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!document.querySelector('dialog[open]')){e.preventDefault();palette()}});
 const quick=document.createElement('button');quick.textContent='⌘ K';quick.className='quick';quick.title='Jump to a page';quick.onclick=palette;
 document.querySelector('.account').prepend(quick);
 return {get,set,toggle,show};
})();
