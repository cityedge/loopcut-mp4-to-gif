// Match RGB before palette quantization so near colors can remain opaque at zero tolerance.
function applyColorKey(pixels, key) {
  const {r, g, b, tolerance} = key;
  let opaque = pixels.length / 4;
  for (let i = 0; i < pixels.length; i += 4) {
    if (Math.abs(pixels[i] - r) <= tolerance &&
        Math.abs(pixels[i + 1] - g) <= tolerance &&
        Math.abs(pixels[i + 2] - b) <= tolerance) {
      pixels[i + 3] = 0;
      opaque--;
    }
  }
  return opaque;
}
