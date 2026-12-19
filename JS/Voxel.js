// Integer voxels, exposed faces only. Orthographic camera looking down 24 degrees.
const Voxel=(()=>{
 const dims=[0,1,2],colors=new Map();
 function shade(hex,f){
  const key=hex+f;
  if(!colors.has(key))colors.set(key,'rgb('+hex.match(/../g).map(c=>Math.min(255,Math.round(parseInt(c,16)*f))).join(',')+')');
  return colors.get(key);
 }
 function model(build){
  const cells=new Map();
  const put=(x,y,z,c)=>cells.set([x,y,z].join(),{p:[x,y,z],c});
  const box=(x,y,z,w,h,d,c)=>{for(let i=0;i<w;i++)for(let j=0;j<h;j++)for(let k=0;k<d;k++)put(x+i,y+j,z+k,c)};
  build(put,box);
  const faces=[];
  for(const {p,c} of cells.values())for(const axis of dims)for(const sign of [-1,1]){
   if(axis===1&&sign<0)continue;
   const q=p.slice();q[axis]+=sign;
   if(cells.has(q.join()))continue;
   const center=p.slice();center[axis]+=.5*sign;
   const corners=[[-1,-1],[-1,1],[1,1],[1,-1]].map(([a,b])=>{
    const point=center.slice();point[(axis+1)%3]+=a*.5;point[(axis+2)%3]+=b*.5;return point;
   });
   faces.push({axis,sign,center,corners,fill:shade(c,axis===1?1.13:axis===0?.69:.9)});
  }
  return faces;
 }
 function draw(canvas,mesh,angle,span=22,offset=0){
  const w=canvas.width,h=canvas.height,ctx=canvas.getContext('2d');
  ctx.clearRect(0,0,w,h);
  const scale=Math.min(w,h)/span,s=Math.sin(angle),c=Math.cos(angle),depth=([x,y,z])=>.914*(s*x+c*z)+.407*y;
  const visible=mesh.filter(f=>[s,1,c][f.axis]*f.sign>0);
  for(const f of visible)f.distance=depth(f.center);
  visible.sort((a,b)=>a.distance-b.distance);
  ctx.lineWidth=.65;ctx.lineJoin='round';
  for(const face of visible){
   ctx.fillStyle=ctx.strokeStyle=face.fill;ctx.beginPath();
   for(const [x,y,z] of face.corners)ctx.lineTo(w/2+scale*(x*c-z*s),h/2+scale*(.407*(s*x+c*z)-.914*y+offset));
   ctx.closePath();ctx.fill();ctx.stroke();
  }
 }
 function island(id){
  return model((p,b)=>{
   const stone=['4e5966','414858','687383','343d4a'],grass=['78aa42','6c9936','87b94c'],wood='894c30',snow='ffefce',red='f05c3f',blue='40b3ea';
   const n=(x,z)=>Math.abs((x*149+z*73+x*z*5+id*7)%23);
   function rock(cx,cz,r){
    for(let x=-r;x<=r;x++)for(let z=-r;z<=r;z++){
     const d=Math.hypot(x,z);if(d>r+.07*(n(x,z)%8))continue;
     const h=Math.floor((r-d)*1.15+n(x,z)%3);
     for(let j=0;j<=h;j++)p(x+cx,-j,z+cz,j?stone[(n(x,z)+j)%4]:id===4?'513d46':grass[n(x,z)%3]);
    }
   }
   function tree(x,z,h){
    b(x,1,z,1,h,1,wood);
    for(let i=0;i<3;i++)b(x-1,h-1+i,z-1,3,1,3,['216047','2e8152','4a9951'][i]);
    b(x,h+2,z,1,2,1,'79b849');
   }
   function tower(x,z,col){
    b(x-1,1,z-1,3,4,3,'abb2b4');p(x,3,z+1,'334355');
    b(x-2,5,z-2,5,1,5,col);b(x-1,6,z-1,3,1,3,col);
    b(x,7,z,1,3,1,wood);b(x+1,9,z,2,1,1,col);
   }
   if(id===1){
    for(const side of [-1,1]){rock(5*side,0,3);tower(5*side,0,side<0?red:blue)}
    b(-2,1,0,5,1,1,wood);
   }else rock(0,0,6);
   if(id===0){tower(-1,-1,'2e8fa0');tree(3,1,4);b(-2,-6,6,2,7,1,blue);b(-2,1,3,2,1,3,blue);b(3,1,-3,2,2,2,'ec9c37')}
   if(id===2){for(const pair of [[-4,0],[0,-3],[3,-1],[2,3]])tree(...pair,4+n(...pair)%3);b(-2,1,1,2,1,5,blue);b(-2,-5,6,2,7,1,blue)}
   if(id===3){for(let i=0;i<6;i++){const a=i*1.03;let x=Math.round(-4*Math.cos(a)),z=Math.round(4*Math.sin(a));b(x,i+1,z,2,1,2,i===5?'ffc54d':'ead1a0');if(i===5){b(x,7,z,1,4,1,wood);b(x+1,10,z,2,1,1,red)}}}
   if(id===4){for(let i=-5;i<=5;i++){p(i,0,0,'ff7531');p(0,0,i,'ffb337')}
    for(const x of [-3,3])for(const z of [-3,3]){b(x,1,z,2,4,2,'352c44');b(x,5,z,2,1,2,'ff7238');p(x,6,z,'ffd655')}
    b(-2,1,-5,5,5,1,'30293a');b(-1,1,-4,3,4,1,'ff692f')}
   if(id===5){b(-3,1,-3,6,4,5,snow);b(-1,1,2,2,3,1,wood);for(let i=0;i<4;i++)b(-4+i,5+i,-4,8-2*i,1,7,red);tree(4,-1,3);b(-4,1,3,3,2,2,'e9ab3a');p(2,2,1,blue)}
  });
 }
 function item(i){
  return model((p,b)=>{
   const color=['ee9451','bbdcff','ffbd28','c793ff','74c5f8','8ec449','7749b3','d53843'][i];
   if(i<3){
    for(let x=-5;x<=5;x++)for(let z=-5;z<=5;z++)if(Math.max(Math.abs(x),Math.abs(z))===5){
     const d=Math.min(Math.abs(x),Math.abs(z));
     b(x,-3,z,1,4+(d===0||d===5?4:d===1||d===4?2:0),1,color);
     p(x,-2,z,'fff3b8');if(!d)p(x,1,z,'68f4f2');
    }
   }else if(i===3){for(let y=-6;y<=6;y++)for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++)if(Math.abs(x)+Math.abs(z)+.66*Math.abs(y)<=4.6)p(x,y,z,x===0?'ffe2ff':color)}
   else if(i<6){b(-3,-1,-3,7,7,7,color);b(-2,-5,-1,5,4,3,'35465a');for(let x of [-2,2]){p(x,2,3,'151823');b(x,-6,-1,1,2,3,color)}b(-1,0,3,3,1,1,'fff0b9')}
   else {b(-4,-5,-2,9,10,5,color);for(let x of [-6,5]){b(x,-4,-1,2,8,3,color);b(x,-5,-1,2,1,3,'ffe9cd')}b(-4,-5,2,9,1,1,'fff0cf');b(-2,4,-1,5,2,3,'342736');for(let j=-2;j<=2;j++){p(j,0,3,'fff0cf');p(0,j,3,'fff0cf')}}
  });
 }
 function spin(canvas,mesh,span,offset=0){
  let a=.58,drag;
  const paint=()=>draw(canvas,mesh,a,span,offset);
  canvas.onpointerdown=e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId)};
  canvas.onpointermove=e=>{if(drag!=null){a+=(e.clientX-drag)*.017;drag=e.clientX;paint()}};
  canvas.onlostpointercapture=()=>drag=null;
  canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();a+=e.key==='ArrowLeft'?-.3:.3;paint()}};
  paint();
 }
 return {draw,island,item,spin};
})();
