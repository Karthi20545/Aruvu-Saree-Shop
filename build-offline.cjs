// Run "node build-offline.cjs" from this folder after editing the source files.
const fs = require('node:fs');
const read = file => fs.readFileSync(file,'utf8');
const types = {woff2:'font/woff2',svg:'image/svg+xml',webp:'image/webp',jpg:'image/jpeg',png:'image/png'};
const data = file => 'data:'+types[file.split('.').pop()]+';base64,'+fs.readFileSync(file).toString('base64');
// Reuse one copy of each photograph across the rack, product views and galleries.
const pictures = Object.fromEntries(fs.readdirSync('assets').filter(x=>/^(?:(?:model|story|piece|rail)\d+|silk|border|curtain)\.webp$|^muse\d+\.jpg$/.test(x)).map(x=>[x.replace(/\.(?:webp|jpg)$/,''),data('assets/'+x)]));
const embed = str => str.replace(/assets\/[\w-]+\.(?:svg|webp|woff2|jpg|png)/g,file => data(file));
const scripts = [];
const html = read('index.html')
  .replace(/<link rel="preload"[^>]*>/g,'')
  .replace(/<script defer src="([^"]+)"><\/script>/g,(_,src)=>{scripts.push(src);return ''})
  .replace(/<link rel="stylesheet" href="([^"]+)">/g,(_,src)=>'<style>'+read(src).replace(/\/\*# sourceMappingURL=.+/,'')+'</style>');
const code = scripts.map(file=>read(file)
  .replace(/\/\/# sourceMappingURL=.+/,'')
  .replace('assets/${name}.webp','${pictures[name]}')
  .replace("'assets/'+p.img+'.webp'","pictures[p.img]")
  .replace('assets/story${[0,4,7,6][i]}.webp',"${pictures['story'+[0,4,7,6][i]]}")
  .replace("'assets/'+name+(name.startsWith('muse')?'.jpg':'.webp')","pictures[name]")
  .replace(/'assets\/([\w-]+)\.(jpg|png)'/g,(_,name,ext)=>{
    pictures[name] ??= data('assets/'+name+'.'+ext);
    return 'pictures['+JSON.stringify(name)+']';
  }));
code.unshift('const pictures='+JSON.stringify(pictures)+';');
fs.writeFileSync('ARUVI-offline.html',embed(html).replace('</body>',()=>code.map(script=>'<script>'+script+'</script>').join('\n')+'</body>'));

