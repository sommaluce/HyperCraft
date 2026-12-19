from pathlib import Path
import re,json,base64
art={p.name:'data:image/'+('svg+xml' if p.suffix=='.svg' else p.suffix[1:])+';base64,'+base64.b64encode(p.read_bytes()).decode() for p in Path('art').glob('*')}
pages={}
for p in Path('HTML').glob('*.html'):
 s=p.read_text()
 for url in re.findall(r'(?:href|src)="([^"]+)"',s):
  if not url.startswith(('http','#')):assert (p.parent/url).is_file(),url
 s=s.replace('<link rel="stylesheet" href="../CSS/base.css">','<style>'+Path('CSS/base.css').read_text()+'</style>')
 s=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+(p.parent/m[1]).read_text()+'</script>',s)
 s=s.replace("'../art/'+i+'.webp'","parent.images[i+'.webp']")
 s=re.sub(r"""(?:window\.)?location.href = '(?:../HTML/)?(\w+).html';""",r"parent.go('\1');",s)
 s=s.replace("location.replace('Cart.html')","parent.go('Cart')")
 s=s.replace("localStorage","parent.hcLocal").replace("sessionStorage","parent.hcSession")
 pages[p.stem]=s.replace('</head>',r"""<script>document.addEventListener('click',e=>{if(e.defaultPrevented)return;const a=e.target.closest('a');if(!a)return;const m=a.getAttribute('href').match(/^(?:\.\.\/HTML\/)?(\w+)\.html/);if(m){e.preventDefault();parent.go(m[1])}})</script></head>""")
out="""<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HyperCraft Atlas</title><style>body{margin:0;background:#081216}iframe{width:100%;height:100dvh;border:0;display:block}</style><iframe title="HyperCraft"></iframe><script>
function storage(name){
 try{let store=window[name];store.getItem("hc.world");return store}catch{
 const data=new Map();return {getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v)),removeItem:k=>data.delete(k)}
 }}
window.hcLocal=storage("localStorage");window.hcSession=storage("sessionStorage");
window.images="""+json.dumps(art)+';const pages='+json.dumps(pages).replace('</','<\\/')+r""";
function go(name){if(location.hash==='#'+name)render();else location.hash=name}
function render(){
 const name=location.hash.slice(1);
 const html=Object.hasOwn(pages,name)?pages[name]:pages.Index;
 document.querySelector('iframe').srcdoc=html.replace(/\.\.\/art\/([\w.]+)/g,(_,f)=>images[f]);
}
addEventListener('hashchange',render);render();
</script></html>"""
Path('HyperCraft-Merch.html').write_text(out)
