// O palco: hero preso à rolagem por ~2,6 telas. Os papéis 3D voam do caos para as pilhas em volta do celular,
// o título do hero sai por cima e "Cada papel no seu lugar." entra com os três itens.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { criarCena } from './papeis/cena.js';

export function montarPalco({ reduzido }) {
  const sec = document.querySelector('.palco');
  if (!sec) return null;
  const canvas = sec.querySelector('.palco__canvas');
  const mobile = window.matchMedia('(max-width: 760px)').matches;
  const hero = sec.querySelector('.palco__hero');
  const ordem = sec.querySelector('.palco__ordem');
  const linhasHero = hero.querySelectorAll('.mascara > span');
  const restoHero = hero.querySelectorAll('.palco__sub, .palco__cta');
  const role = sec.querySelector('.palco__role');
  const linhasOrdem = ordem.querySelectorAll('.mascara > span');
  const itens = ordem.querySelectorAll('.checks li');
  const riscos = ordem.querySelectorAll('.checks path');

  let cena = null;
  try {
    cena = criarCena(canvas, { mobile, reduzido, fibraUrl: '/texturas/papel-fibra.webp' });
  } catch (erro) {
    console.warn('Sem WebGL: o palco fica só com o texto.', erro);
    sec.classList.add('sem-3d');
  }

  const mostrarOrdem = ligado => {
    ordem.setAttribute('aria-hidden', String(!ligado));
    hero.setAttribute('aria-hidden', String(ligado));
  };

  if (reduzido) {
    // sem voo: o palco troca entre caos e ordem com um fade curto
    gsap.set(linhasOrdem, { yPercent: 0 });
    gsap.set(riscos, { strokeDashoffset: 0 });
    gsap.set(ordem, { autoAlpha: 0, visibility: 'hidden' });
    gsap.set(itens, { opacity: 1 });
    let naOrdem = false;
    ScrollTrigger.create({
      trigger: sec,
      start: 'top top',
      end: '+=100%',
      pin: true,
      onUpdate(st) {
        const agora = st.progress > 0.5;
        if (agora === naOrdem) return;
        naOrdem = agora;
        gsap.to(hero, { autoAlpha: agora ? 0 : 1, duration: 0.25 });
        gsap.to(ordem, { autoAlpha: agora ? 1 : 0, duration: 0.25 });
        if (cena) {
          gsap.to(canvas, { opacity: 0, duration: 0.12, onComplete: () => {
            cena.definirProgresso(agora ? 1 : 0);
            cena.desenharUmaVez();
            gsap.to(canvas, { opacity: 1, duration: 0.2 });
          } });
        }
        mostrarOrdem(agora);
      },
    });
    cena?.desenharUmaVez();
    return cena;
  }

  gsap.set(ordem, { visibility: 'visible' });
  gsap.set(linhasOrdem, { yPercent: 112 });
  const tl = gsap.timeline({
    defaults: { ease: 'power2.inOut' },
    scrollTrigger: {
      trigger: sec,
      start: 'top top',
      end: '+=260%',
      pin: true,
      scrub: 0.5,
      onUpdate: st => {
        cena?.definirProgresso(st.progress);
        mostrarOrdem(st.progress > 0.6);
      },
    },
  });
  // a linha do tempo dura exatamente 1: as posições abaixo são frações do pin
  tl.to({}, { duration: 1 }, 0);
  tl.to(linhasHero, { yPercent: -112, duration: 0.14, stagger: 0.025 }, 0.04);
  tl.to(restoHero, { autoAlpha: 0, y: -24, duration: 0.1, stagger: 0.02 }, 0.04);
  tl.to(role, { autoAlpha: 0, duration: 0.06 }, 0.02);
  tl.to(linhasOrdem, { yPercent: 0, duration: 0.12, stagger: 0.03, ease: 'power3.out' }, 0.6);
  tl.to(itens, { opacity: 1, duration: 0.06, stagger: 0.04 }, 0.7);
  tl.to(riscos, { strokeDashoffset: 0, duration: 0.08, stagger: 0.04, ease: 'power1.out' }, 0.71);

  if (!cena) return null;

  // só renderiza com o palco na tela (o gatilho é o pin-spacer, que tem a altura do trecho preso)
  ScrollTrigger.create({
    trigger: sec.parentElement,
    start: 'top bottom',
    end: 'bottom top',
    onToggle: st => (st.isActive ? cena.iniciar() : cena.parar()),
  });
  cena.iniciar();

  if (!mobile) {
    window.addEventListener('pointermove', e => {
      cena.apontar((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
    }, { passive: true });
  }
  let espera;
  window.addEventListener('resize', () => {
    clearTimeout(espera);
    espera = setTimeout(() => cena.redimensionar(), 120);
  });
  return cena;
}
