// Grão fino das seções azuis: um ruído de 180 px gerado uma vez em canvas e usado como fundo repetido.
export function aplicarGrao() {
  const t = 180;
  const cv = document.createElement('canvas');
  cv.width = cv.height = t;
  const g = cv.getContext('2d');
  const img = g.createImageData(t, t);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = (Math.random() * 255) | 0;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  document.documentElement.style.setProperty('--grao', `url(${cv.toDataURL('image/png')})`);
}
