const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const V=vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../JS/Voxel.js'),'utf8')+';Voxel');
for(const [type,count,width,height,span,offset] of [['island',6,480,350,24,1.5],['item',8,320,240,19,0]]){
 test(type+' models fit their previews throughout a full rotation',()=>{
  let points=0;
  const ctx={beginPath(){},closePath(){},fill(){},stroke(){},clearRect(){},lineTo(x,y){
   points++;assert.ok(x>=0&&x<=width&&y>=0&&y<=height, type+' '+x+' '+y);
  }};
  for(let i=0;i<count;i++){
   const mesh=V[type](i);assert.ok(mesh.length>20);
   for(let j=0;j<24;j++)V.draw({width,height,getContext:()=>ctx},mesh,j*Math.PI/12,span,offset);
  }
  assert.ok(points>10000);
 });
}
