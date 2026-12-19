const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
test('only merchandise has images, with safe local overrides',()=>{
 const localStorage={getItem:()=>null};
 const {products,productThumb}=vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../JS/Catalog.js'),'utf8')+';({products,productThumb})',{localStorage});
 for(const p of products){
  if(p.category==='server'){assert.equal(productThumb(p),'');continue}
  assert.ok(fs.existsSync(path.resolve(__dirname,'../HTML',p.photo)));
  localStorage.getItem=()=>'" onerror="invalid';
  assert.ok(productThumb(p).includes(p.photo));
  localStorage.getItem=()=>'data:image/png;base64,AAAA';
  assert.ok(productThumb(p).includes('data:image/png;base64,AAAA'));
 }
});
