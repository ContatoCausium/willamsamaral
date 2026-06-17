import { motion } from 'framer-motion';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa6';
import { HiOutlineMail } from 'react-icons/hi';
import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Building2,
  Calculator,
  FileCheck2,
  FileText,
  Landmark,
  MapPin,
  Menu,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  UserRoundCheck,
} from 'lucide-react';
import LogoWA from './assets/images/logo-wa-white.svg?react';
import LogoFooter from './assets/images/logo-footer.svg?react';
import WillamsPhoto from './assets/images/willams-profile-optimized.jpg';
import './App.css';

const whatsappUrl = 'https://wa.me/5581995477197?text=Ol%C3%A1%2C%20Willams!%20Vim%20pelo%20site%20e%20quero%20orienta%C3%A7%C3%A3o%20cont%C3%A1bil.';

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const services = [
  {
    icon: UserRoundCheck,
    title: 'Gestão Especializada em MEI',
    text: 'Abertura, DAS, declaração anual, regularização de dívidas e orientação para contratação de funcionário.',
  },
  {
    icon: Building2,
    title: 'Migração de MEI para ME',
    text: 'Desenquadramento, transição para Microempresa e definição do melhor caminho tributário.',
  },
  {
    icon: FileCheck2,
    title: 'Certificado Digital',
    text: 'Apoio para emissão de e-CPF e e-CNPJ A1 ou A3 para notas fiscais e assinaturas digitais.',
  },
  {
    icon: MapPin,
    title: 'Endereço Virtual em Recife',
    text: 'Sede virtual estratégica para registro de CNPJ, ideal para prestadores de serviços.',
  },
  {
    icon: FileText,
    title: 'IRPF e Planejamento Fiscal',
    text: 'Declaração de imposto de renda, livro caixa, malha fina e organização fiscal.',
  },
  {
    icon: ShieldCheck,
    title: 'Defesas Administrativas',
    text: 'Impugnações, recursos e suporte junto à Receita Federal, CARF e Prefeitura do Recife.',
  },
  {
    icon: Landmark,
    title: 'Alvarás e Licenças',
    text: 'Regularização com Prefeitura, Vigilância Sanitária, órgãos ambientais e Corpo de Bombeiros.',
  },
  {
    icon: Calculator,
    title: 'Planejamento Tributário',
    text: 'Simulações entre Simples Nacional, Lucro Presumido e Lucro Real para reduzir riscos e custos.',
  },
];

const audiences = ['MEIs que querem se formalizar', 'Empresas que ultrapassaram o limite do MEI', 'Prestadores de serviços', 'Profissionais liberais', 'Empresas que precisam de sede fiscal', 'Pessoas com pendências fiscais'];

const testimonials = [
  {
    name: 'Cliente MEI',
    role: 'Prestador de serviços',
    text: 'Consegui regularizar minhas guias e entender o que precisava fazer para crescer com segurança.',
  },
  {
    name: 'Empresário local',
    role: 'Microempresa em Recife',
    text: 'Atendimento rápido, direto e com clareza sobre imposto, prefeitura e obrigações da empresa.',
  },
  {
    name: 'Profissional liberal',
    role: 'IRPF e livro caixa',
    text: 'Recebi orientação para organizar meus documentos e evitar problemas com a Receita Federal.',
  },
];

function Header() {
  return (
    <header className="header">
      <a className="brand" href="#inicio" aria-label="Willams Amaral Início">
        <LogoWA className="brandLogo" alt="Willams Amaral Contabilidade" />
      </a>

      <nav className="nav" aria-label="Menu principal">
        <a href="#servicos">Serviços</a>
        <a href="#diferenciais">Diferenciais</a>
        <a href="#processo">Como funciona</a>
        <a href="#contato">Contato</a>
      </nav>

      <a className="headerCta" href={whatsappUrl} target="_blank" rel="noreferrer">
        WhatsApp <ArrowUpRight size={16} />
      </a>

      <button className="menuButton" aria-label="Abrir menu">
        <Menu size={22} />
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="hero sectionDark">
      <div className="verticalText right">CONTABILIDADE DIGITAL EM RECIFE</div>
      <div className="verticalText left">MEI • ME • IRPF • CNPJ</div>

      <motion.div className="heroContent" initial="hidden" animate="visible" variants={stagger}>
        <motion.p className="eyebrow" variants={fadeUp}>
          <Sparkles size={16} /> Atendimento contábil moderno e local
        </motion.p>

        <motion.h1 variants={fadeUp}>
          CONTABILIDADE ÁGIL PARA <span className="fillText" data-text="MEI, ME">MEI, ME</span> E EMPRESAS DE SERVIÇOS
        </motion.h1>

        <motion.p className="heroText" variants={fadeUp}>
          Formalização, regularização, imposto de renda, endereço virtual, certificado digital e defesa administrativa com orientação segura em Recife/PE.
        </motion.p>

        <motion.div className="heroActions" variants={fadeUp}>
          <a className="primaryBtn" href={whatsappUrl} target="_blank" rel="noreferrer">
            Falar no WhatsApp <FaWhatsapp size={18} />
          </a>
          <a className="secondaryBtn" href="#servicos">
            Ver serviços
          </a>
        </motion.div>
      </motion.div>

      <motion.div className="heroVisual" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, ease: 'easeOut' }}>
        <div className="profileCardFull">
          <img className="profileBg" src={WillamsPhoto} alt="Willams Amaral - Contador" />
          <div className="profileOverlay">
            <div className="profileContent">
              <div className="profileNameRow">
                <h3>Willams Amaral</h3>
                <ShieldCheck size={22} className="profileCheck" />
              </div>
              <p>CRC/PE · Contabilidade Digital em Recife</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function BlueStrip() {
  return (
    <section className="blueStrip" aria-label="Áreas de atendimento">
      <motion.div className="stripItem" whileHover={{ y: -7 }}>
        <Briefcase size={20} />
        <span>MEI</span>
      </motion.div>
      <motion.div className="stripItem" whileHover={{ y: -7 }}>
        <Building2 size={20} />
        <span>ME</span>
      </motion.div>
      <motion.div className="stripItem" whileHover={{ y: -7 }}>
        <FileText size={20} />
        <span>IRPF</span>
      </motion.div>
      <motion.div className="stripItem" whileHover={{ y: -7 }}>
        <FileCheck2 size={20} />
        <span>CNPJ</span>
      </motion.div>
    </section>
  );
}

function PopularServices() {
  return (
    <section id="servicos" className="popular sectionDark sectionPadding">
      <motion.div className="sectionHeader" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
        <p className="eyebrow">Serviços principais</p>
        <h2>SOLUÇÕES MAIS BUSCADAS <span className="fillText" data-text="PARA O SEU NEGÓCIO">PARA O SEU NEGÓCIO</span></h2>
        <p>Um portfólio completo para abrir, regularizar, proteger e organizar sua vida fiscal.</p>
      </motion.div>

      <motion.div className="featuredGrid" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger}>
        {services.slice(0, 3).map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.article className={`featuredCard card${index + 1}`} key={service.title} variants={fadeUp} whileHover={{ y: -12 }}>
              <Icon size={34} />
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <a href={whatsappUrl} target="_blank" rel="noreferrer">Solicitar orientação <ArrowUpRight size={16} /></a>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
}

function ServicesGrid() {
  return (
    <section className="servicesWhite sectionPadding">
      <motion.div className="whiteHeader" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
        <h2>ABRA, REGULARIZE E ORGANIZE SUA EMPRESA COM <span>ORIENTAÇÃO ESPECIALIZADA</span></h2>
      </motion.div>

      <motion.div className="servicesGrid" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger}>
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <motion.article className="serviceCard" key={service.title} variants={fadeUp}>
              <Icon size={28} />
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
}

function Differentials() {
  return (
    <section id="diferenciais" className="differentials sectionDark sectionPadding">
      <div className="twoColumns">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
          <p className="eyebrow">Por que escolher</p>
          <h2>AGILIDADE DIGITAL COM <span className="fillText" data-text="CONHECIMENTO LOCAL">CONHECIMENTO LOCAL</span></h2>
          <p className="sectionText">A proposta é reduzir burocracia, evitar riscos fiscais e dar clareza para decisões do seu negócio com atuação direta em demandas de Recife e Pernambuco.</p>
        </motion.div>

        <motion.div className="benefitList" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger}>
          {[
            'Domínio da legislação de Recife e Pernambuco',
            'Apoio em certificado digital e endereço virtual',
            'Experiência em defesa do contribuinte',
            'Planejamento fiscal para evitar multas e custos desnecessários',
          ].map((item) => (
            <motion.div className="benefitItem" key={item} variants={fadeUp}>
              <BadgeCheck size={20} />
              <span>{item}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function AudienceAndProcess() {
  return (
    <section id="processo" className="process sectionPadding">
      <motion.div className="processHeader" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
        <p className="eyebrow dark">Para quem é</p>
        <h2>ATENDIMENTO PARA QUEM PRECISA RESOLVER A CONTABILIDADE SEM COMPLICAÇÃO</h2>
      </motion.div>

      <div className="audienceGrid">
        {audiences.map((item) => (
          <motion.div className="audienceItem" key={item} whileHover={{ scale: 1.03 }}>
            <ReceiptText size={20} />
            {item}
          </motion.div>
        ))}
      </div>

      <div className="timeline">
        {['Diagnóstico inicial', 'Definição da melhor solução', 'Regularização ou abertura', 'Acompanhamento e suporte'].map((step, index) => (
          <motion.div className="timelineItem" key={step} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.12 }}>
            <span className="fillText" data-text={String(index + 1).padStart(2, '0')}>{String(index + 1).padStart(2, '0')}</span>
            <span>{step}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="testimonials sectionDark sectionPadding">
      <motion.div className="testimonialsHeader" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
        <h2>O QUE OS CLIENTES <span className="fillText" data-text="DIZEM?">DIZEM?</span></h2>
        <p>Depoimentos ilustrativos. Substitua por avaliações reais do cliente quando tiver autorização.</p>
      </motion.div>

      <div className="testimonialRow">
        {testimonials.map((item) => (
          <motion.article className="testimonialCard" key={item.name} whileHover={{ y: -10 }}>
            <div className="quote">“</div>
            <p>{item.text}</p>
            <strong>{item.name}</strong>
            <span>{item.role}</span>
          </motion.article>
        ))}
      </div>

      <div className="dots"><span /><span /><span /></div>
    </section>
  );
}

function FinalCta() {
  return (
    <section id="contato" className="finalCta sectionDark">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
        <p className="eyebrow">Fale agora</p>
        <h2>RESOLVA SUA CONTABILIDADE COM SEGURANÇA, AGILIDADE E ORIENTAÇÃO ESPECIALIZADA.</h2>
        <p>Abra, regularize ou organize sua empresa com apoio contábil em Recife/PE.</p>
        <a className="primaryBtn" href={whatsappUrl} target="_blank" rel="noreferrer">
          Chamar no WhatsApp <FaWhatsapp size={18} />
        </a>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer sectionDark">
      <a className="brand" href="#inicio">
        <LogoFooter className="brandLogo brandLogoFooter" alt="Willams Amaral Contabilidade & Consultoria" />
      </a>
      <nav className="nav footerNav">
        <a href="#servicos">Serviços</a>
        <a href="#diferenciais">Diferenciais</a>
        <a href="#processo">Como funciona</a>
        <a href="#contato">Contato</a>
      </nav>
      <div className="footerSocial">
        <a href="https://wa.me/5581995477197" target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp size={20} /></a>
        <a href="https://www.instagram.com/amaralwillams/" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram size={20} /></a>
        <a href="mailto:willams@ctcontabil.com.br" aria-label="E-mail"><HiOutlineMail size={20} /></a>
      </div>
      <p>© 2026 Willams Amaral. Serviços Contábeis em Recife/PE.</p>
    </footer>
  );
}

export default function App() {
  return (
    <main>
      <Header />
      <Hero />
      <BlueStrip />
      <PopularServices />
      <ServicesGrid />
      <Differentials />
      <AudienceAndProcess />
      <Testimonials />
      <FinalCta />
      <Footer />
    </main>
  );
}
