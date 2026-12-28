const THEMES={
"Obsidian Gold 2027":["#050c1c","#d9b36a","#2dd4bf"],"Noir Gold":["#070707","#d9b36a","#8a6d3b"],"Sapphire":["#04122e","#38bdf8","#2563eb"],
"Emerald":["#03170f","#34d399","#d9b36a"],"Violet":["#150826","#a78bfa","#ec4899"],"Crimson":["#1c0508","#f87171","#d9b36a"],
"Ocean Teal":["#03202a","#2dd4bf","#38bdf8"],"Sunset Amber":["#211106","#f59e0b","#ef4444"],"Rose Ivory":["#2a1118","#fda4af","#f3d99a"],
"Royal Indigo":["#0b1030","#818cf8","#d9b36a"],"Magenta Pop":["#22051c","#e879f9","#38bdf8"],"Carbon Mono":["#0a0a0a","#e5e7eb","#9ca3af"],
"Burgundy Wine":["#20060d","#fb7185","#d9b36a"],"Lime Cyber":["#0a1a05","#a3e635","#2dd4bf"],"Arctic Ice":["#eaf4fb","#0284c7","#2dd4bf"],
"Peach Cream":["#fff3e6","#ea580c","#db2777"],"Aurora Night":["#050816","#34d399","#a78bfa"],"Desert Sand":["#f7ecd7","#b45309","#0f766e"],
"Forest Moss":["#0c1a10","#84cc16","#d9b36a"],"Berry Sorbet":["#fff0f6","#db2777","#7c3aed"],"Graphite Copper":["#141414","#d97706","#e5e7eb"],
"Navy Champagne":["#071022","#f3d99a","#7dd3fc"],"Mint Cream":["#ecfdf5","#059669","#d97706"],"Plum Noir":["#18051f","#c084fc","#f3d99a"]};
const PRESETS=["Current Design Combo","Noir Luxury","Sapphire Neon Tech","Emerald Editorial","Violet Aurora","Crimson Bold","Arctic Minimal Light","Peach Friendly Light","Carbon Mono Tech","Sunset Retro","Royal Cinematic","Aurora Night Bento","Desert Editorial Light","Berry Pop Light","Forest Calm","Plum Duotone","Sky Studio Light","Graphite Sharp","Mint Cream Soft","Custom"];
const $=id=>document.getElementById(id);
const themeSel=$('c-theme'),presetSel=$('c-preset');
Object.keys(THEMES).forEach(t=>themeSel.add(new Option(t)));
PRESETS.forEach(t=>presetSel.add(new Option(t)));
const sw=$('swatches');
Object.entries(THEMES).slice(0,12).forEach(([name,[bg,a,b]])=>{
 const btn=document.createElement('button');btn.className='sw';btn.title=name;btn.setAttribute('aria-label',name);
 btn.style.background=`linear-gradient(135deg,${a},${b})`;btn.onclick=()=>{themeSel.value=name;apply()};sw.append(btn)});
function state(){return{design:$('c-design').value,preset:presetSel.value,theme:themeSel.value,style:$('c-style').value,font:$('c-font').value,layout:$('c-layout').value,motion:$('c-motion').value}}
function apply(save=true){const s=state(),[bg,a,b]=THEMES[s.theme]||THEMES["Obsidian Gold 2027"],r=document.documentElement.style;
 r.setProperty('--bg',bg);r.setProperty('--accent',a);r.setProperty('--accent2',b);
 document.body.classList.toggle('light',["Arctic Ice","Peach Cream","Desert Sand","Berry Sorbet","Mint Cream"].includes(s.theme));
 document.body.classList.toggle('compact',s.layout==='Compact'||s.layout==='Grid Dense');
 document.body.classList.toggle('spacious',s.layout==='Spacious');document.body.classList.toggle('wide',s.layout==='Wide');
 const fonts={"Marcellus":"Georgia,serif","Luxury Serif":"'Playfair Display',Georgia,serif","Editorial":"'Libre Baskerville',Georgia,serif","Modern":"system-ui,sans-serif","Friendly":"'Comic Sans MS',system-ui,sans-serif","Tech Mono":"ui-monospace,monospace","Elegant":"'Cormorant Garamond',Georgia,serif","Display Bold":"Impact,system-ui,sans-serif","Rounded":"'Arial Rounded MT Bold',system-ui,sans-serif","Classic":"'Times New Roman',serif"};
 r.setProperty('--font',fonts[s.font]||fonts.Marcellus);
 r.setProperty('--radius',s.style==='Sharp Luxury'?'6px':s.style==='Clay Soft'?'34px':'22px');
 if(save){localStorage.setItem('atlas-theme',JSON.stringify(s));
  const u=new URL(location);Object.entries(s).forEach(([k,v])=>u.searchParams.set(k,v));history.replaceState(null,'',u)}}
function load(s){if(!s)return;const map={design:'c-design',preset:'c-preset',theme:'c-theme',style:'c-style',font:'c-font',layout:'c-layout',motion:'c-motion'};
 Object.entries(map).forEach(([k,id])=>{if(s[k])$(id).value=s[k]});apply(false)}
try{const q=Object.fromEntries(new URLSearchParams(location.search));
 load(Object.keys(q).length?q:JSON.parse(localStorage.getItem('atlas-theme')||'null'))}catch(e){}
['c-design','c-preset','c-theme','c-style','c-font','c-layout','c-motion'].forEach(id=>$(id).addEventListener('change',()=>apply()));
$('fab').onclick=()=>$('customizer').classList.toggle('open');
$('close').onclick=()=>$('customizer').classList.remove('open');
$('reset').onclick=()=>{load({design:'Studio Atlas',preset:'Current Design Combo',theme:'Obsidian Gold 2027',style:'Liquid Glass',font:'Marcellus',layout:'Cinematic',motion:'Calm Glow'});apply();toast('Theme reset')};
$('surprise').onclick=()=>{const t=Object.keys(THEMES);themeSel.value=t[Math.floor(Math.random()*t.length)];apply();toast(themeSel.value)};
$('export').onclick=()=>{const blob=new Blob([JSON.stringify(state(),null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='atlas-zel-theme.json';a.click()};
$('import').onchange=async e=>{try{load(JSON.parse(await e.target.files[0].text()));apply();toast('Theme imported')}catch{toast('Invalid theme file')}};
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}
document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{await navigator.clipboard.writeText(b.dataset.copy);toast('Link copied')});
$('dlqr').onclick=()=>{const svg=document.querySelector('.qr svg').outerHTML;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));a.download='atlas-zel-gumroad-qr.svg';a.click()};
// Calm 3D tilt (no blinking), disabled for touch / Motion Off / reduced motion
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduced&&matchMedia('(pointer:fine)').matches){
 document.querySelectorAll('.tilt').forEach(el=>{
  el.addEventListener('pointermove',e=>{if($('c-motion').value==='Motion Off')return;
   const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   el.style.transform=`perspective(900px) rotateX(${-y*7}deg) rotateY(${x*9}deg) translateY(-3px)`});
  el.addEventListener('pointerleave',()=>el.style.transform='')})}
const words=['Every niche.','templates.','planners.','coloring books.','creator tools.'];let wi=0;
if(!reduced)setInterval(()=>{wi=(wi+1)%words.length;$('rotator').textContent=words[wi]},3200);
