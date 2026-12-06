// Loopcut native quantizer, MIT. Weighted variance splitting and one refinement
// pass in Oklab. Full 24-bit RGB keys: no RGB565 buckets in either stage.
// Oklab equations: https://bottosson.github.io/posts/oklab/ (public-domain formula implementation).
const nativeLinear = Float64Array.from({length:256}, (_,i) => {
  const x=i/255; return x<=0.04045 ? x/12.92 : ((x+0.055)/1.055)**2.4;
});
function nativeLab(r,g,b) {
  r=nativeLinear[r]; g=nativeLinear[g]; b=nativeLinear[b];
  const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b);
  const m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b);
  const s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
  return [.2104542553*l+.793617785*m-.0040720468*s,
    1.9779984951*l-2.428592205*m+.4505937099*s,
    .0259040371*l+.7827717662*m-.808675766*s];
}
function nativeSamples(pixels) {
  const count=pixels.length/4, limit=Math.min(count,32768), stride=count/limit;
  const histogram=new Map(); let seed=1831565813;
  for(let i=0;i<limit;i++) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const index=stride===1?i:Math.floor((i+seed/4294967296)*stride), p=index*4;
    if(!pixels[p+3])continue;
    const r=pixels[p],g=pixels[p+1],b=pixels[p+2], key=(r<<16)|(g<<8)|b;
    const old=histogram.get(key);
    if(old)old.weight++;
    else histogram.set(key,{rgb:[r,g,b],lab:nativeLab(r,g,b),weight:1});
  }
  // Sparse opaque pixels can fall between stratified samples.
  if(!histogram.size)for(let p=0;p<pixels.length;p+=4)if(pixels[p+3]) {
    const rgb=Array.from(pixels.subarray(p,p+3));
    histogram.set(0,{rgb,lab:nativeLab(...rgb),weight:1}); break;
  }
  return [...histogram.values()];
}
function nativeBox(points) {
  const sums=[0,0,0], squares=[0,0,0]; let weight=0;
  for(const p of points) {
    weight+=p.weight;
    for(let a=0;a<3;a++){sums[a]+=p.lab[a]*p.weight;squares[a]+=p.lab[a]**2*p.weight;}
  }
  const errors=squares.map((v,a)=>Math.max(0,v-sums[a]**2/weight));
  const axis=errors.indexOf(Math.max(...errors));
  return {points,weight,axis,score:points.length>1?errors.reduce((a,b)=>a+b,0):0};
}
function nativeMean(points) {
  let weight=0; const sum=[0,0,0];
  for(const p of points){weight+=p.weight;for(let a=0;a<3;a++)sum[a]+=p.rgb[a]*p.weight;}
  return sum.map(v=>Math.max(0,Math.min(255,Math.round(v/weight))));
}
function nativeTree(palette) {
  const points=palette.map((rgb,index)=>({lab:nativeLab(...rgb),index}));
  function build(list,depth) {
    if(!list.length)return null;
    const axis=depth%3;list.sort((a,b)=>a.lab[axis]-b.lab[axis]||a.index-b.index);
    const mid=list.length>>1;
    return {...list[mid],axis,left:build(list.slice(0,mid),depth+1),right:build(list.slice(mid+1),depth+1)};
  }
  return build(points,0);
}
function nativeNearest(lab,tree) {
  let best=0,distance=Infinity;
  function visit(node) {
    if(!node)return;
    const d=(lab[0]-node.lab[0])**2+(lab[1]-node.lab[1])**2+(lab[2]-node.lab[2])**2;
    if(d<distance||(d===distance&&node.index<best)){distance=d;best=node.index;}
    const delta=lab[node.axis]-node.lab[node.axis];
    visit(delta<0?node.left:node.right);
    if(delta*delta<=distance)visit(delta<0?node.right:node.left);
  }
  visit(tree); return best;
}
function nativePalette(points,maxColors) {
  if(!points.length)return [[0,0,0]];
  if(points.length<=maxColors)return points.map(p=>p.rgb);
  const boxes=[nativeBox(points)];
  while(boxes.length<maxColors) {
    let at=0;for(let i=1;i<boxes.length;i++)if(boxes[i].score>boxes[at].score)at=i;
    const box=boxes[at];if(!box.score)break;
    const {axis}=box;
    box.points.sort((a,b)=>a.lab[axis]-b.lab[axis]);
    let total=0,cut=1;
    for(let i=0;i<box.points.length-1;i++){total+=box.points[i].weight;cut=i+1;if(total>=box.weight/2)break;}
    boxes[at]=nativeBox(box.points.slice(0,cut));boxes.push(nativeBox(box.points.slice(cut)));
  }
  let palette=boxes.map(box=>nativeMean(box.points));
  const tree=nativeTree(palette), groups=palette.map(()=>[]);
  for(const p of points)groups[nativeNearest(p.lab,tree)].push(p);
  palette=groups.map((group,i)=>group.length?nativeMean(group):palette[i]);
  return [...new Map(palette.map(rgb=>[rgb.join(','),rgb])).values()];
}
function nativeIndexFrame(pixels,colors,transparent) {
  const visiblePalette=nativePalette(nativeSamples(pixels),colors-(transparent?1:0));
  const tree=nativeTree(visiblePalette), cache=new Map(), indexed=new Uint8Array(pixels.length/4);
  const offset=transparent?1:0;
  for(let p=0,i=0;p<pixels.length;p+=4,i++) {
    if(transparent&&!pixels[p+3])continue;
    const r=pixels[p],g=pixels[p+1],b=pixels[p+2],key=(r<<16)|(g<<8)|b;
    let index=cache.get(key);
    if(index===undefined) {
      index=nativeNearest(nativeLab(r,g,b),tree);
      if(cache.size>=65536)cache.clear(); // Bound per-frame memory, including 4K.
      cache.set(key,index);
    }
    indexed[i]=index+offset;
  }
  return {palette:transparent?[[0,0,0],...visiblePalette]:visiblePalette,indexed};
}
