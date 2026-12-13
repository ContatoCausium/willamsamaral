// O movimento das seções abaixo do palco. Cada seção mostra papel num estado novo:
// o comprovante saindo do celular, as guias carimbadas, as pilhas que viram gráfico, o cupom, as folhas de preço.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const moeda = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const ehCelular = () => window.matchMedia('(max-width: 760px)').matches;

/* ---------- 01 · Abrir empresa ---------- */
export function montarAbrir({ reduzido }) {
  const sec = document.querySelector('.abrir');
  if (!sec) return;
  const relogio = sec.querySelector('[data-relogio]');
  const digita = sec.querySelector('[data-digita]');
  const frase = digita.dataset.digita;
  const enviar = sec.querySelector('.zap__enviar');
  const bolhas = [...sec.querySelectorAll('.bolha')];
  const cnpj = sec.querySelector('.cnpj');

  if (reduzido) {
    relogio.textContent = '15';
    gsap.set(bolhas, { opacity: 1, y: 0, scale: 1 });
    gsap.set(cnpj, { yPercent: 0 });
    return;
  }

  gsap.set(cnpj, { yPercent: 100 });
  const tl = gsap.timeline({
    defaults: { ease: 'power2.out' },
    scrollTrigger: { trigger: sec, start: 'top top', end: '+=160%', pin: true, scrub: 0.5 },
  });
  tl.to({}, { duration: 1 }, 0);

  const dias = { v: 0 };
  tl.to(dias, {
    v: 15, duration: 0.8, ease: 'none',
    onUpdate: () => { relogio.textContent = String(Math.round(dias.v)).padStart(2, '0'); },
  }, 0.05);

  const letras = { n: 0 };
  tl.to(letras, {
    n: frase.length, duration: 0.24, ease: 'none',
    onUpdate: () => { digita.textContent = frase.slice(0, Math.round(letras.n)); },
  }, 0.04);
  tl.to(enviar, { scale: 0.86, duration: 0.02, ease: 'power1.in' }, 0.3);
  tl.to(enviar, { scale: 1, duration: 0.03 }, 0.32);
  tl.to(letras, {
    n: 0, duration: 0.005, ease: 'none',
    onUpdate: () => { digita.textContent = frase.slice(0, Math.round(letras.n)); },
  }, 0.33);
  tl.to(bolhas[0], { opacity: 1, y: 0, scale: 1, duration: 0.06 }, 0.33);
  tl.to(bolhas[1], { opacity: 1, y: 0, scale: 1, duration: 0.06 }, 0.48);
  tl.to(bolhas[2], { opacity: 1, y: 0, scale: 1, duration: 0.06 }, 0.66);
  tl.to(cnpj, { yPercent: 0, duration: 0.22, ease: 'power2.out' }, 0.7);
}

/* ---------- 02 · Impostos em dia ---------- */
export function montarImpostos({ reduzido }) {
  const sec = document.querySelector('.impostos');
  if (!sec) return;
  const tira = sec.querySelector('.tira__guias');
  const guias = [...tira.querySelectorAll('.guia')];
  const pagas = guias.filter(g => g.hasAttribute('data-pago'));

  if (reduzido) {
    pagas.forEach(g => g.classList.add('carimbada'));
    sec.querySelector('.tira').style.overflowX = 'auto';
    return;
  }

  const distancia = () => Math.max(0, tira.scrollWidth - (document.documentElement.clientWidth - tira.parentElement.getBoundingClientRect().left));
  gsap.to(tira, {
    x: () => -distancia(),
    ease: 'none',
    scrollTrigger: {
      trigger: sec,
      start: 'top top',
      end: () => `+=${Math.max(distancia() * 1.15, window.innerHeight * 1.3)}`,
      pin: true,
      scrub: 0.5,
      invalidateOnRefresh: true,
      onUpdate: st => {
        // cada guia leva o carimbo quando chega a vez dela, de janeiro a novembro
        pagas.forEach((g, i) => g.classList.toggle('carimbada', st.progress >= 0.04 + (i / pagas.length) * 0.86));
      },
    },
  });
}

/* ---------- 03 · Empresas de TI ---------- */
export function montarTI({ reduzido }) {
  const sec = document.querySelector('.ti');
  if (!sec) return;
  const pilhas = [...sec.querySelectorAll('.pilha')];
  const etiqueta = sec.querySelector('.pilha__etiqueta');
  const contas = [...sec.querySelectorAll('[data-conta]')];

  const alvo = p => getComputedStyle(p).getPropertyValue('--alvo').trim() || '0px';
  if (reduzido) {
    pilhas.forEach(p => { p.style.setProperty('--h', alvo(p)); p.style.setProperty('--hn', '1'); });
    gsap.set(etiqueta, { opacity: 1 });
    return;
  }

  const tl = gsap.timeline({
    scrollTrigger: { trigger: sec.querySelector('.grafico'), start: 'top 88%', end: 'bottom 80%', scrub: 0.6 },
  });
  pilhas.forEach((p, i) => {
    tl.fromTo(p, { '--h': '0px', '--hn': 0 }, { '--h': alvo(p), '--hn': 1, duration: 1, ease: 'power1.out' }, i * 0.22);
  });
  tl.to(etiqueta, { opacity: 1, duration: 0.3 }, '>-0.1');

  // os valores da tabela contam uma vez, quando a tabela aparece
  contas.forEach(el => {
    const fim = Number(el.dataset.conta);
    const obj = { v: 0 };
    el.textContent = moeda.format(0);
    gsap.to(obj, {
      v: fim, duration: 1.3, ease: 'power2.out',
      onUpdate: () => { el.textContent = moeda.format(Math.round(obj.v)); },
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });
}

/* ---------- Serviços: o cupom térmico ---------- */
export function montarServicos({ reduzido }) {
  const papel = document.querySelector('.cupom');
  if (!papel || reduzido) return;
  gsap.fromTo(papel,
    { rotationY: ehCelular() ? 0 : -14, rotationZ: ehCelular() ? 2 : 3.5 },
    {
      rotationY: ehCelular() ? 0 : -4, rotationZ: 1, ease: 'none',
      scrollTrigger: { trigger: '.servicos__trilho', start: 'top bottom', end: 'bottom top', scrub: true },
    });
}

/* ---------- Planos e fecho ---------- */
export function montarPlanos({ reduzido }) {
  const sec = document.querySelector('.planos');
  if (!sec) return;
  const folhas = sec.querySelectorAll('.plano');
  const frase = sec.querySelector('[data-palavras]');

  // a frase final sobe palavra por palavra
  const texto = frase.textContent.trim();
  frase.setAttribute('aria-label', texto);
  frase.innerHTML = texto.split(/\s+/).map(p => `<span class="palavra" aria-hidden="true"><span>${p}</span></span>`).join(' ');

  if (reduzido) return;

  gsap.from(folhas, {
    y: -160, rotation: i => [-10, 8, 12][i] ?? 6, autoAlpha: 0,
    duration: 0.95, ease: 'back.out(2.4)', stagger: 0.13,
    scrollTrigger: { trigger: sec.querySelector('.planos__folhas'), start: 'top 82%' },
  });
  gsap.from(frase.querySelectorAll('.palavra > span'), {
    yPercent: 140, ease: 'power3.out', stagger: 0.12,
    scrollTrigger: { trigger: frase, start: 'top 90%', end: 'top 50%', scrub: 0.5 },
  });
}

/* ---------- títulos que sobem de dentro da máscara ---------- */
export function montarEntradas({ reduzido }) {
  if (reduzido) return;
  // o depoimento chega como uma folha presa no mural
  gsap.from('.depoimento', {
    y: -90, rotation: -7, autoAlpha: 0,
    duration: 0.9, ease: 'back.out(2)',
    scrollTrigger: { trigger: '.depoimentos__mural', start: 'top 82%' },
  });
  document.querySelectorAll('main > section:not(.palco) .titulo').forEach(t => {
    gsap.from(t.querySelectorAll('.mascara > span'), {
      yPercent: 140, duration: 0.9, ease: 'power3.out', stagger: 0.08,
      scrollTrigger: { trigger: t, start: 'top 86%' },
    });
  });
}

/* ---------- nav: cor da seção da vez, some ao descer e volta ao subir depois do palco ---------- */
export function montarNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  document.querySelectorAll('main [data-tema]').forEach(s => {
    ScrollTrigger.create({
      trigger: s,
      start: 'top 40px',
      end: 'bottom 40px',
      onToggle: st => { if (st.isActive) nav.dataset.tema = s.dataset.tema; },
    });
  });
  const palco = document.querySelector('.palco');
  const espaco = () => (palco.parentElement.classList.contains('pin-spacer') ? palco.parentElement : palco);
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: st => {
      const passou = espaco().getBoundingClientRect().bottom < 80;
      nav.classList.toggle('escondida', passou && st.direction === 1);
    },
  });
}

/* ---------- links do WhatsApp com a mensagem pronta ---------- */
export function prepararWhatsApp() {
  const msg = encodeURIComponent('Olá, Willams! Vim pelo site e quero falar sobre a contabilidade da minha empresa.');
  document.querySelectorAll('[data-whatsapp]').forEach(a => { a.href = `https://wa.me/5581995477197?text=${msg}`; });
}
