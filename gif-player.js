// The app's GIF writer emits full-canvas frames with local palettes after the
// first frame. Reuse those compressed bytes as standalone still GIFs. This is
// intentionally for our own encoder output, not an arbitrary GIF decoder.
function standaloneGifFrame(chunk,first,last,width,height,delay) {
  const header=new Uint8Array([71,73,70,56,57,97,width&255,width>>8,height&255,height>>8,0x70,0,0]);
  return {blob:new Blob([...(first?[]:[header]),chunk,...(last?[]:[new Uint8Array([0x3b])])],{type:'image/gif'}),delay};
}

// Decode only the current/next frame, rather than retaining a video's worth of
// RGBA bitmaps. Compressed frame blobs remain available for head/end navigation.
class GifFramePlayer {
  constructor(target,frames,loop,onchange,onerror) {
    this.target=target;this.frames=frames;this.loop=loop;
    this.onchange=onchange;this.onerror=onerror;
    this.index=0;this.playing=false;this.ended=false;this.disposed=false;
    this.remaining=frames[0].delay;this.timer=0;this.generation=0;this.cache=new Map();
  }
  prepare(index) {
    if(this.cache.has(index))return this.cache.get(index).ready;
    const url=URL.createObjectURL(this.frames[index].blob),image=new Image();image.src=url;
    const entry={url,image,ready:image.decode().then(()=>url)};
    // Prefetch may be abandoned after a seek/dispose; always handle its rejection.
    entry.ready.catch(()=>{});this.cache.set(index,entry);return entry.ready;
  }
  prune(index) {
    const next=index+1<this.frames.length?index+1:(this.loop?0:index);
    for(const [key,entry] of this.cache)if(key!==index&&key!==next){URL.revokeObjectURL(entry.url);this.cache.delete(key);}
    this.prepare(next).catch(()=>{});
  }
  async show(index,generation,continuePlaying,duration=this.frames[index].delay) {
    try {
      const url=await this.prepare(index);
      if(this.disposed||generation!==this.generation)return;
      this.index=index;this.remaining=duration;this.target.src=url;this.prune(index);this.onchange();
      if(continuePlaying&&this.playing){
        this.deadline=performance.now()+this.remaining;
        this.timer=setTimeout(()=>{
          this.timer=0;
          if(this.disposed||generation!==this.generation||!this.playing)return;
          if(this.index===this.frames.length-1&&!this.loop){
            this.playing=false;this.ended=true;this.onchange();return;
          }
          const next=(this.index+1)%this.frames.length;
          this.remaining=1;this.show(next,generation,true);
        },this.remaining);
      }
    } catch(error) {
      if(this.disposed||generation!==this.generation)return;
      this.pause();this.onerror(error);
    }
  }
  play() {
    if(this.disposed||this.playing)return;
    if(this.ended){this.index=0;this.remaining=this.frames[0].delay;this.ended=false;}
    this.playing=true;const generation=++this.generation;this.onchange();
    this.show(this.index,generation,true,this.remaining);
  }
  pause() {
    if(this.timer)this.remaining=Math.max(1,this.deadline-performance.now());
    clearTimeout(this.timer);this.timer=0;this.playing=false;this.generation++;this.onchange();
  }
  seek(index) {
    if(this.disposed)return;
    this.pause();this.ended=index===this.frames.length-1;
    this.index=index;
    this.remaining=this.frames[index].delay;
    this.show(index,++this.generation,false);
  }
  dispose() {
    this.pause();this.disposed=true;
    this.target.removeAttribute('src');
    for(const entry of this.cache.values())URL.revokeObjectURL(entry.url);
    this.cache.clear();this.frames=[];
  }
}
