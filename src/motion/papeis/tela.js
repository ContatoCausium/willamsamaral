// Tela do celular desenhada em canvas: vira textura nítida no plano da tela do celular 3D.
// No site do Willams a tela é a conversa de WhatsApp com ele: a guia chega, o cliente paga, o mês fecha.
// desenhar(r) recebe o progresso da revelação (0..1): as mensagens entram uma a uma.
import * as THREE from 'three';

export const TELA = { largura: 860, altura: 1960 };

const MARINHO = '#18325a';
const MARINHO_ESCURO = '#0f2140';
const TEAL = '#69cbd3';
const TEAL_ESCURO = '#2c8b94';
const TINTA = '#16213a';

// [lado, linhas] em ordem de chegada; 'doc' é o anexo da guia
const MENSAGENS = [
  ['willams', ['Bom dia! Chegou a guia do', 'DAS de novembro.']],
  ['doc', ['DAS · novembro.pdf', 'Vence dia 20']],
  ['cliente', ['Paguei agora. E a folha?']],
  ['willams', ['Folha fechada e eSocial', 'enviado. Tudo em dia.']],
];
const CHECKS = ['DAS pago', 'Folha e eSocial', 'Notas fiscais'];

const clamp01 = v => Math.min(1, Math.max(0, v));
const saida = v => 1 - Math.pow(1 - clamp01(v), 3);

function ret(g, x, y, w, h, r) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
}

export function criarTela() {
  const cv = document.createElement('canvas');
  cv.width = TELA.largura;
  cv.height = TELA.altura;
  const g = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const F = '"Figtree Variable", Figtree, system-ui, sans-serif';
  let ultimo = -1;

  function monograma(cx, cy, s) {
    // o W e o A do logo em traços, com o ponto azul-piscina
    g.save();
    g.translate(cx, cy);
    g.scale(s, s);
    g.translate(-102, -52);
    g.fillStyle = '#ffffff';
    g.fill(new Path2D('M0,0h14.1c2.3,0,4.4,1.4,5.3,3.5l33.9,77.5,19-45.2L56.8,0h14.1c2.3,0,4.4,1.4,5.3,3.5l33.4,77.5L143.3,3.8c1-2.3,3.3-3.8,5.8-3.8h3.5c2.5,0,4.8,1.5,5.8,3.7l46.1,101.5h-13.2c-2.5,0-4.8-1.5-5.8-3.8l-34-75.8-33.5,75.7c-1,2.3-3.3,3.8-5.8,3.8h-4.9c-2.5,0-4.7-1.4-5.8-3.7l-20.4-44.1-20.5,44.1c-1,2.3-3.3,3.7-5.8,3.7h-4.2c-2.5,0-4.8-1.5-5.8-3.8L0,0Z'));
    g.fillStyle = TEAL;
    g.beginPath();
    g.arc(151.6, 69.2, 11.5, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function desenhar(r) {
    r = Math.round(clamp01(r) * 400) / 400;
    if (r === ultimo) return;
    ultimo = r;
    const W = TELA.largura, H = TELA.altura;
    g.clearRect(0, 0, W, H);
    g.globalAlpha = 1;

    // vidro da tela
    g.save();
    ret(g, 0, 0, W, H, 110);
    g.clip();
    const fundo = g.createLinearGradient(0, 0, 0, H);
    fundo.addColorStop(0, '#f2f4f8');
    fundo.addColorStop(1, '#e8ecf3');
    g.fillStyle = fundo;
    g.fillRect(0, 0, W, H);

    // topo do chat
    g.fillStyle = MARINHO;
    g.fillRect(0, 0, W, 320);
    g.restore();

    // ilha da câmera
    ret(g, W / 2 - 120, 44, 240, 58, 29);
    g.fillStyle = MARINHO_ESCURO;
    g.fill();

    g.fillStyle = MARINHO_ESCURO;
    g.beginPath();
    g.arc(150, 222, 64, 0, Math.PI * 2);
    g.fill();
    monograma(150, 224, 0.5);

    g.fillStyle = '#ffffff';
    g.font = `700 54px ${F}`;
    g.fillText('Willams Amaral', 246, 212);
    g.fillStyle = 'rgba(255,255,255,0.72)';
    g.font = `500 36px ${F}`;
    g.fillText('Contabilidade · online', 246, 266);

    // mensagens
    const mx = 56;
    let y = 400;
    MENSAGENS.forEach(([lado, linhas], i) => {
      const k = saida((r - i * 0.16) / 0.22);
      const lh = 56;
      g.font = `500 44px ${F}`;
      const larguraTexto = Math.max(...linhas.map(l => g.measureText(l).width));
      const doc = lado === 'doc';
      const w = doc ? 560 : larguraTexto + 72;
      const h = doc ? 190 : linhas.length * lh + 52;
      const x = lado === 'cliente' ? W - mx - w : mx;
      if (k > 0) {
        g.save();
        g.globalAlpha = k;
        g.translate(0, (1 - k) * 40);
        ret(g, x, y, w, h, lado === 'cliente' ? [38, 38, 10, 38] : [38, 38, 38, 10]);
        g.fillStyle = lado === 'cliente' ? MARINHO : '#ffffff';
        g.shadowColor = 'rgba(15,29,54,0.10)';
        g.shadowBlur = 10;
        g.shadowOffsetY = 4;
        g.fill();
        g.shadowColor = 'transparent';
        if (doc) {
          // folhinha do PDF
          ret(g, x + 32, y + 32, 96, 126, 12);
          g.fillStyle = '#eef1f6';
          g.fill();
          g.fillStyle = '#c3cad6';
          for (let b = 0; b < 4; b++) g.fillRect(x + 50, y + 62 + b * 22, b === 0 ? 40 : 60, 8);
          g.fillStyle = TINTA;
          g.font = `700 42px ${F}`;
          g.fillText(linhas[0], x + 156, y + 88);
          g.fillStyle = TEAL_ESCURO;
          g.font = `600 36px ${F}`;
          g.fillText(linhas[1], x + 156, y + 142);
        } else {
          g.fillStyle = lado === 'cliente' ? '#ffffff' : TINTA;
          g.font = `500 44px ${F}`;
          linhas.forEach((l, j) => g.fillText(l, x + 36, y + 70 + j * lh));
        }
        g.restore();
      }
      y += h + 30;
    });

    // cartão do mês fechado
    const kc = saida((r - 0.66) / 0.24);
    if (kc > 0) {
      const cy = y + 10;
      g.save();
      g.globalAlpha = kc;
      g.translate(0, (1 - kc) * 50);
      ret(g, mx, cy, W - 2 * mx, 330, 44);
      g.fillStyle = '#ffffff';
      g.shadowColor = 'rgba(15,29,54,0.10)';
      g.shadowBlur = 14;
      g.shadowOffsetY = 6;
      g.fill();
      g.shadowColor = 'transparent';
      g.fillStyle = MARINHO;
      g.font = `800 50px ${F}`;
      g.fillText('Novembro em dia', mx + 44, cy + 84);
      CHECKS.forEach((t, j) => {
        const kj = saida((r - 0.72 - j * 0.07) / 0.14);
        const yy = cy + 156 + j * 64;
        g.globalAlpha = kc * kj;
        g.fillStyle = TEAL;
        g.beginPath();
        g.arc(mx + 66, yy - 14, 22, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = MARINHO_ESCURO;
        g.lineWidth = 6;
        g.lineCap = 'round';
        g.lineJoin = 'round';
        g.beginPath();
        g.moveTo(mx + 55, yy - 14);
        g.lineTo(mx + 63, yy - 6);
        g.lineTo(mx + 78, yy - 23);
        g.stroke();
        g.fillStyle = TINTA;
        g.font = `500 40px ${F}`;
        g.fillText(t, mx + 112, yy);
      });
      g.restore();
    }

    // campo de mensagem e barra de início
    g.globalAlpha = 1;
    ret(g, mx, H - 200, W - 2 * mx - 120, 100, 50);
    g.fillStyle = '#ffffff';
    g.fill();
    g.fillStyle = '#9aa3b4';
    g.font = `500 38px ${F}`;
    g.fillText('Mensagem', mx + 44, H - 137);
    g.fillStyle = MARINHO;
    g.beginPath();
    g.arc(W - mx - 50, H - 150, 50, 0, Math.PI * 2);
    g.fill();
    ret(g, W / 2 - 130, H - 54, 260, 12, 6);
    g.fillStyle = '#c9cfda';
    g.fill();

    tex.needsUpdate = true;
  }

  return { textura: tex, desenhar };
}
