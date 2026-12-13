import '@fontsource-variable/figtree';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/600.css';

import './styles/tokens.css';
import './styles/base.css';
import './sections/nav.css';
import './sections/palco.css';
import './sections/abrir.css';
import './sections/impostos.css';
import './sections/ti.css';
import './sections/servicos.css';
import './sections/sobre.css';
import './sections/planos.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import { aplicarGrao } from './motion/grao.js';
import { montarPalco } from './motion/palco.js';
import {
  montarAbrir,
  montarImpostos,
  montarTI,
  montarServicos,
  montarPlanos,
  montarEntradas,
  montarNav,
  prepararWhatsApp,
} from './motion/secoes.js';

gsap.registerPlugin(ScrollTrigger);
const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

aplicarGrao();
prepararWhatsApp();

async function iniciar() {
  // a tela do celular 3D é desenhada em canvas: espera a Figtree antes da primeira textura
  try {
    await Promise.race([
      document.fonts.load('800 60px "Figtree Variable"'),
      new Promise(r => setTimeout(r, 1500)),
    ]);
  } catch {}

  // pins primeiro, na ordem da página; o Lenis só depois
  montarPalco({ reduzido });
  montarAbrir({ reduzido });
  montarImpostos({ reduzido });
  montarTI({ reduzido });
  montarServicos({ reduzido });
  montarPlanos({ reduzido });
  montarEntradas({ reduzido });
  montarNav();

  let lenis = null;
  if (!reduzido) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const alvo = document.querySelector(a.getAttribute('href'));
      if (!alvo) return;
      e.preventDefault();
      // seções presas ficam dentro do pin-spacer: rola até o começo dele
      const destino = alvo.parentElement?.classList.contains('pin-spacer') ? alvo.parentElement : alvo;
      if (lenis) lenis.scrollTo(destino, { offset: 0 });
      else destino.scrollIntoView();
    });
  });

  ScrollTrigger.refresh();
  lenis?.resize();
}

iniciar();
