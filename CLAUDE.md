# Site do Willams Amaral (Contabilidade & Consultoria)

Landing page de um contador em Recife/PE, montada sobre a template **Nota** do ProfitizeBuild (licença: uso em projetos próprios e de clientes; não revender nem publicar o prompt). Vite sem framework, Three.js, GSAP + ScrollTrigger e Lenis.

- `npm run dev` abre em localhost:5173; `npm run build` gera `dist/`.
- Cada seção é `src/sections/<nome>.html` + `.css`, incluída no `index.html` pelo marcador `<!-- @secao nome -->` (plugin no `vite.config.js`).
- Movimento: `src/motion/palco.js` (hero 3D), `src/motion/secoes.js` (demais seções), `src/motion/papeis/` (módulo 3D da template; `tela.js` foi redesenhada como a conversa de WhatsApp com o Willams).

## A regra da página
Um objeto conta a história inteira: **o papel**. Cada seção mostra papel num estado novo: caos e pilhas em volta do celular (palco), comprovante de CNPJ saindo do celular (abrir), guias do DAS carimbadas (impostos), pilhas que viram gráfico (TI), cupom térmico (serviços), retrato impresso com clipe (sobre), folhas de preço com clipe (planos). Nada de "três cards com ícone".

## Marca
- Marinho `#18325a`, ponto azul-piscina `#69cbd3`, papel `#f3f4f6`; tokens em `src/styles/tokens.css`. Seções azuis sempre com degradê radial e grão (`.azul`).
- Figtree 800 nos títulos (entreletra −0.045em), IBM Plex Mono só no cupom.
- O monograma WA é SVG inline (`nav.html`, `planos.html`, avatar em `abrir.html` e `tela.js`).

## Regras ao mexer
- **Pins antes do Lenis** (ordem em `src/main.js`). Depois de criar tudo, `ScrollTrigger.refresh()`.
- Não deixe deslocamento em % no CSS de algo que o GSAP anima (`translateY(110%)`): o GSAP lê como px e o elemento não volta. Defina o estado inicial com `gsap.set(..., { yPercent })`.
- Papéis 3D nunca cobrem texto: se mudar o tamanho/lugar do título do palco, ajuste `ZONAS` em `src/motion/papeis/cena.js`.
- Texto nos papéis do atlas continua ilegível (barras cinza).
- **Nada de fato inventado**: preço, número, CRC, depoimento e prazo vêm do Willams. O que falta fica `<span class="preencher">[preencher]</span>`.
- Fontes de conteúdo erradas no portfólio original (não usar): EIRELI, DIRF, GFIP, "CNAE errado custa R$ 300/mês ao MEI", "e-BEF até 31/12/2026" sem fonte, nome de cliente (ALGOBOM) sem autorização.

## Como conferir
1. `npm run dev`, rolar cada seção em 1456×840 e em 390×844 (meio e fim de cada trecho preso).
2. `prefers-reduced-motion`: sem Lenis nem pins longos; o palco troca caos/ordem por fade.
3. `npm run build` sem erro.
