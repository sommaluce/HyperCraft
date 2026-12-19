(()=>{
 const cards=[...document.querySelectorAll('[data-product]')];
 const search=document.querySelector('.search input'),saved=document.querySelector('#saved');
 function filter(){
  let count=0;
  cards.forEach(card=>{
   const product=catalog.get(card.dataset.product);
   const liked=Hub.get('heart',[]).includes(product.id);
   card.hidden=!product.name.toLowerCase().includes(search.value.trim().toLowerCase()) || (saved.getAttribute('aria-pressed')==='true'&&!liked);
   if(!card.hidden)count++;
   card.querySelector('.heart').textContent=liked?'♥ Saved':'♡ Save';
   card.querySelector('.heart').setAttribute('aria-pressed',liked);
  });
  for(const section of document.querySelectorAll('main'))section.hidden=!section.querySelector('[data-product]:not([hidden])');
  document.querySelector('#results').textContent=count?count+' items':'No matches. Try another search or turn off Wishlist.';
 }
 cards.forEach((card,i)=>{
  const product=catalog.get(card.dataset.product);
  const view=document.createElement('button');view.className='view';
  if(product.photo){
   view.classList.add('merch-view');
   view.setAttribute('aria-label','Enlarge '+product.name);
   view.innerHTML=productThumb(product)+'<span>Enlarge</span>';
   card.querySelector('.emblem').replaceWith(view);
   view.onclick=()=>openPhoto(product,card,view);
  }else{
  view.setAttribute('aria-label','Preview '+product.name+' in 3D');
  view.innerHTML='<canvas width="320" height="240"></canvas><small>View 3D</small>';
  card.querySelector('.emblem').replaceWith(view);
  const mesh=Voxel.item(i);
  Voxel.draw(view.firstChild,mesh,.54,19);
  view.onclick=()=>{
   const pop=Hub.show('<small>Voxel study · Demo</small><h2>'+product.name+'</h2><canvas width="640" height="480" tabindex="0" aria-label="Rotate preview with arrow keys or drag"></canvas><p>Drag or use ← → to rotate.</p><button id="add">Add to cart · '+dollars(product.cents)+'</button>');
   const canvas=pop.querySelector('canvas');Voxel.spin(canvas,mesh,19);canvas.focus({preventScroll:true});
   pop.querySelector('#add').onclick=()=>{pop.close();card.querySelector('[data-action=add]').click()};
  };
  }
  const heart=document.createElement('button');heart.className='heart';heart.onclick=()=>{Hub.toggle('heart',product.id);filter()};
  card.append(heart);
 });
 search.oninput=filter;
 saved.onclick=()=>{saved.setAttribute('aria-pressed',saved.getAttribute('aria-pressed')!=='true');filter()};
 document.querySelector('#compare').onclick=()=>Hub.show('<h2>Rank comparison</h2>'+products.slice(0,3).map(p=>'<details open><summary>'+p.name+' · '+dollars(p.cents)+'</summary><ul>'+p.benefits.map(b=>'<li>'+b+'</li>').join('')+'</ul></details>').join(''));
 filter();
})();
(()=>{
 const cart=document.querySelector('.btn-cart');
 function drawer(){
  const ids=readCart(),total=cartTotals(ids);
  const pop=Hub.show('<small>Store / Cart</small><h2>Your cart</h2>'+(ids.length?ids.map(id=>{
   const product=catalog.get(id);
   return '<div class="line">'+productThumb(product)+'<span>'+product.name+'<br>'+dollars(product.cents)+'</span><button class="ghost" data-drop="'+id+'">Remove</button></div>';
  }).join('')+'<p>Transaction fee · '+dollars(total.fee)+'</p><h3>Total · USD '+dollars(total.total)+'</h3><a href="Checkout.html" class="btn">Demo checkout</a> <a href="Cart.html">Review cart</a>':'<p>No items yet. Close this panel to browse the store.</p>'));
  pop.classList.add('drawer');
  pop.onclose=()=>pop.classList.remove('drawer');
  pop.querySelectorAll('[data-drop]').forEach(btn=>btn.onclick=()=>{
   localStorage.setItem('cart',JSON.stringify(readCart().filter(id=>id!==btn.dataset.drop)));
   refreshCartCount();drawer();
  });
 }
 cart.addEventListener('click',e=>{if(!e.metaKey&&!e.ctrlKey){e.preventDefault();drawer()}});
 addEventListener('storage',e=>{if(e.key==='cart'&&document.querySelector('.drawer[open]'))drawer()});
})();

function openPhoto(product,card,view){
 const pop=Hub.show('<small>Merchandise</small><h2>'+product.name+'</h2>'+
 '<div class="photo-frame"><img alt="'+product.name+'"></div>'+
 '<div class="photo-buttons"><button class="ghost" id="zoom">Zoom in</button><button id="add">Add to cart · '+dollars(product.cents)+'</button></div>'+
 '<details class="photo-tools"><summary>Change image on this device</summary><p>Choose a PNG, JPEG or WebP up to 700 KB. Saved only in this browser.</p><input aria-label="Choose product image" type="file" accept="image/jpeg,image/png,image/webp"><button class="ghost">Restore original</button><p role="status"></p></details>');
 const frame=pop.querySelector('.photo-frame'),img=frame.firstChild,zoom=pop.querySelector('#zoom');
 const tools=pop.querySelector('.photo-tools'),status=tools.querySelector('[role=status]');
 const key='hc.photo.'+product.id;
 function refresh(){
  img.src=view.firstChild.src=photoSource(product);
  frame.classList.remove('large'); zoom.textContent='Zoom in';
 }
 refresh();
 zoom.onclick=()=>{
  const large=frame.classList.toggle('large');
  zoom.textContent=large?'Zoom out':'Zoom in';
  frame.scrollLeft=(frame.scrollWidth-frame.clientWidth)/2;
  frame.scrollTop=(frame.scrollHeight-frame.clientHeight)/2;
 };
 tools.querySelector('button').onclick=()=>{
  try{localStorage.removeItem(key);refresh();status.textContent='Original restored.'}
  catch{status.textContent='Storage unavailable.'}
 };
 tools.querySelector('input').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  if(file.size>700000||!/^image\/(png|jpeg|webp)$/.test(file.type)){status.textContent='Choose a supported image under 700 KB.';return}
  try{
   const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file)});
   const test=new Image();test.src=data;await test.decode();
   if(!pop.open||!img.isConnected)return;
   localStorage.setItem(key,data);refresh();status.textContent='Image saved in this browser.';
  }catch{status.textContent='Could not save. Check the file and browser storage.'}
 };
 pop.querySelector('#add').onclick=()=>{pop.close();card.querySelector('[data-action=add]').click()};
}
