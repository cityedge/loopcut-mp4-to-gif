// Each reply contains one compressed frame. Only one raw frame is in flight.
// Preview and export share the same high-precision quantizer and GIF writer.
const {GIFEncoder} = modules['index'];
self.onmessage = ({data}) => {
  try {
    const {rgba,w,h,colors,repeat,delay,first,last,key} = data;
    const pixels=new Uint8Array(rgba);
    if(key)applyColorKey(pixels,key);
    const {palette,indexed}=nativeIndexFrame(pixels,colors,!!key);
    const encoder = GIFEncoder({auto:false});
    if (first) encoder.writeHeader();
    encoder.writeFrame(indexed,w,h,{palette,first,repeat,delay,transparent:!!key,transparentIndex:0,dispose:key ? 2 : 0});
    if (last) encoder.finish();
    const chunk = encoder.bytes().buffer;
    self.postMessage({chunk},[chunk]);
  } catch { self.postMessage({error:true}); }
};
