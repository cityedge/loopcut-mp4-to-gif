const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),context=vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(root,'native-quantizer.js'),'utf8'),context);
const api=vm.runInContext('({nativeIndexFrame,nativeLab,nativeNearest,nativeTree})',context);
function frame(colors){return Uint8Array.from(colors.flatMap(c=>[...c,255]));}
const close=Array.from({length:8},(_,i)=>[192+i,144,120]);
const exact=api.nativeIndexFrame(frame(close),64,false);
assert.equal(new Set(exact.indexed).size,8,'preserve distinct colors within one RGB565 bucket');
for(let i=0;i<8;i++)assert.deepEqual(Array.from(exact.palette[exact.indexed[i]]),close[i]);
const tree=api.nativeTree(close);
for(let i=0;i<256;i++){
 const lab=api.nativeLab(i,130,112);
 const distances=close.map(c=>api.nativeLab(...c).reduce((s,v,a)=>s+(v-lab[a])**2,0));
 assert.equal(api.nativeNearest(lab,tree),distances.indexOf(Math.min(...distances)));
}
for(const color of [[0,0,0],[255,255,255],[25,10,4]]){
 const one=api.nativeIndexFrame(frame([color]),2,false);
 assert.deepEqual(Array.from(one.palette[one.indexed[0]]),color);
}
const empty=api.nativeIndexFrame(new Uint8Array(160),64,true);
assert(empty.indexed.every(v=>v===0));assert(empty.palette.length<=64);
// Smooth warm gradient and diverse background: bounds and determinism.
const w=256,h=128,rgba=new Uint8Array(w*h*4);
for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 const p=(y*w+x)*4,skin=x>=96&&x<160;
 const t=(y*64+x%64)/(h*64);
 rgba[p]=skin?Math.round(100+140*t):(x*13+y*3)%256;
 rgba[p+1]=skin?Math.round(62+135*t):(x*3+y*11)%256;
 rgba[p+2]=skin?Math.round(44+121*t):(x*7+y*17)%256;rgba[p+3]=255;
}
function error(out){let sum=0,n=0;for(let y=0;y<h;y++)for(let x=96;x<160;x++){
 const p=(y*w+x)*4,lab=api.nativeLab(...rgba.subarray(p,p+3)),q=api.nativeLab(...out.palette[out.indexed[y*w+x]]);
 sum+=lab.reduce((v,a,i)=>v+(a-q[i])**2,0);n++;
}return sum/n;}
for(const colors of [64,128,256]){
 const plain=api.nativeIndexFrame(rgba,colors,false);
 assert(plain.palette.length<=colors);
 assert(plain.indexed.every(i=>i<plain.palette.length));
 console.log(JSON.stringify({colors,gradientError:error(plain)}));
 assert.deepEqual(api.nativeIndexFrame(rgba,colors,false),plain,'deterministic output');
}
const tmp=path.join(root,'tests/tmp');fs.mkdirSync(tmp,{recursive:true});
const rgb=Buffer.alloc(w*h*3);for(let i=0;i<w*h;i++)rgb.set(rgba.subarray(i*4,i*4+3),i*3);
fs.writeFileSync(path.join(tmp,'skin-gradient.ppm'),Buffer.concat([Buffer.from(`P6\n${w} ${h}\n255\n`),rgb]));
console.log('NATIVE QUANTIZER TESTS PASSED');
