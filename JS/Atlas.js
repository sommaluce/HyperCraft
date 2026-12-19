const modes=[
 ['SkyWars','Sky citadel','Solo · Hard','Loot your starting island, bridge to the centre and be the last player standing.','Save blocks for the bridge back.'],
 ['BedWars','Twin bastions','Teams · Tactical','Defend your bed to keep respawning. Break the rival bed before eliminating the final defenders.','Assign one defender before crossing.'],
 ['Survival','Pinefall','Co-op · Easy','Gather wood and stone, build a shelter and prepare for nightfall.','Set up near water before dusk.'],
 ['Parkour','Sunspire','Solo · Precision','Climb a spiral of floating steps to the red pennant without falling.','Line up the next landing before sprinting.'],
 ['PvP Arena','Cinder ring','Duel · Hard','Fight a one-on-one duel between basalt pillars and open lava channels.','Use pillars to break line of sight.'],
 ['Hide and Seek','Mill village','Party · Easy','Blend into the village before the seeker arrives. Stay hidden until time runs out.','Choose a hiding place with a second exit.']
];
const host=document.querySelector('#atlas');
const visited=()=>Hub.get('visited',[]).filter(i=>modes[i]);
const badgeList=()=>[[visited().length>0,'First landing'],[visited().length===6,'Cartographer'],[Hub.get('heart',[]).length>0,'Collector'],[Hub.get('orders',[]).length>0,'Quartermaster']];
const label=(i)=>modes[i][0];
function mapPage(){
 host.innerHTML='<small>HyperCraft / Expedition 01</small><h1>World map</h1><p>Select an island to inspect its terrain and learn the rules. These are mode previews.</p><div class="route"><span></span></div><div class="isles"></div>';
 const tiles=host.querySelector('.isles');
 function update(){
  const done=visited();
  host.querySelector('.route span').textContent=done.length+' / 6 explored';
  [...tiles.children].forEach((tile,i)=>tile.querySelector('small').textContent=(done.includes(i)?'✓ ':'0'+(i+1)+' · ')+modes[i][1]);
 }
 modes.forEach(([name,place,kind,info,tip],i)=>{
  const tile=document.createElement('button');tile.className='isle';
  tile.innerHTML='<canvas width="480" height="350"></canvas><strong>'+name+'</strong><small></small>';
  const mesh=Voxel.island(i);
  Voxel.draw(tile.firstChild,mesh,.55,24,1.5);
  tile.onclick=()=>{
   if(!visited().includes(i))Hub.set('visited',[...visited(),i]);
   update();
   const pop=Hub.show('<small>'+place+'</small><h2>'+name+'</h2><canvas width="660" height="480" tabindex="0" aria-label="Rotate island with arrow keys or drag"></canvas><div class="hint">Drag or use ← → to rotate</div><b>'+kind+'</b><p>'+info+'</p><p class="tip">'+tip+'</p><button id="next">Next island →</button>');
   const canvas=pop.querySelector('canvas');Voxel.spin(canvas,mesh,24,1.5);canvas.focus({preventScroll:true});
   pop.querySelector('#next').onclick=()=>tiles.children[(i+1)%6].click();
  };
  tiles.append(tile);
 });
 update();
}
function profile(){
 let nick;try{nick=sessionStorage.getItem('hypercraft.nickname')}catch{}
 const done=visited(),orders=Hub.get('orders',[]),saved=Hub.get('heart',[]).map(id=>catalog.get(id)).filter(Boolean);
 host.innerHTML='<small>Local player / This browser</small><h1></h1><p>Progress and sample orders are shared by all demo profiles on this device.</p><a class="ghost" href="Login.html">Log in</a> <a class="ghost" href="Signup.html">Create profile</a><section class="sheet"><small>Exploration</small><h2>'+done.length*50+' XP · '+done.length+' of 6 islands</h2><progress max="6" value="'+done.length+'"></progress><p>'+(done.map(label).join(' · ')||'Discover an island to earn 50 XP.')+'</p><a href="Map.html">Open world map →</a></section><section class="sheet"><h2>Badges</h2>'+badgeList().map(([unlocked,title])=>'<p>'+(unlocked?'◆ Earned':'◇ Locked')+' · '+title+'</p>').join('')+'</section><section class="sheet"><h2>Wishlist</h2><p>'+(saved.map(p=>p.name).join(' · ')||'Save a product from the store.')+'</p><a href="Shop.html">Browse store →</a></section><section class="sheet"><h2>Demo inventory &amp; receipts</h2>'+(orders.map(o=>{const ids=o.items.filter(id=>catalog.has(id));return '<p>'+new Date(o.at).toLocaleDateString()+' · '+dollars(cartTotals(ids).total)+'<br>'+ids.map(id=>catalog.get(id).name).join(', ')+'</p>'}).join('')||'No sample orders yet.')+'</section>';
 host.querySelector('h1').textContent=nick||'Guest explorer';
}
if(document.title.endsWith('Map'))mapPage();else profile();
