const worlds = ['Sunfall Keep','Obsidian Gate','Arcadia'];
const land = document.querySelector('#land');
const thumbs = document.querySelector('.thumbs');
let current = 0;
function selectWorld(i) {
    current = (i + worlds.length) % worlds.length;
    document.documentElement.dataset.world = current;
    [...thumbs.children].forEach((button,j) => {
        button.setAttribute('aria-pressed',current === j);
        land.children[j].classList.toggle('selected',current === j);
    });
    document.querySelector('.scene small').textContent = 'World 0' + (current+1) + ' / 03';
    document.querySelector('.scene strong').textContent = worlds[current];
    try {localStorage.setItem('hc.world',current)} catch {}
}
worlds.forEach((name,i)=>{
    const image = new Image();
    image.alt = '';
    image.src = '../art/'+i+'.webp';
    land.append(image);
    const button = document.createElement('button');
    button.setAttribute('aria-label',name);
    button.append(image.cloneNode());
    button.onclick = () => selectWorld(i);
    thumbs.append(button);
});
document.querySelectorAll('.arrows button').forEach((button,i)=>{
    button.onclick = () => selectWorld(current + (i ? 1 : -1));
});
selectWorld(Number(document.documentElement.dataset.world)||0);
document.querySelector('#join').onclick=()=>document.querySelector('dialog').showModal();
