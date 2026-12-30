import Cinema from "./Cinema";
import { useRef, useState } from "react";
import { ArrowRight, BarChart3, CalendarCheck, Check, ClipboardList, Factory, Globe, Mail, Menu, MessageCircle, Monitor, Package, Play, Settings, ShieldCheck, Smartphone, Users, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import logo from "./assets/logo.png";
import "./App.css";

type Product = "industrial" | "auto";
type Feature = { icon: LucideIcon; title: string; description: string };
type Plan = { name: string; description: string; features: string[]; featured?: boolean };

const PHONE = "5541997328757";
const EMAIL = "contato@claumannsistemas.com.br";
const media = (name: string) => `${import.meta.env.BASE_URL}media/${name}`;
const nameOf = (product: Product) => product === "industrial" ? "Claumann Industrial" : "Claumann Auto";
const whatsapp = (product?: Product, plan?: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(product ? `Olá, gostaria de conhecer o ${nameOf(product)}${plan ? `, plano ${plan}` : ""} e solicitar uma demonstração ou proposta para minha empresa.` : "Olá, gostaria de conhecer as soluções da Claumann Sistemas Integrados e solicitar uma demonstração.")}`;

const industrialFeatures: Feature[] = [
  { icon: ClipboardList, title: "Ordens de serviço", description: "Abertura, execução, checklists, evidências e histórico de intervenções." },
  { icon: Settings, title: "Gestão de ativos", description: "Estrutura hierárquica de equipamentos, componentes e documentação técnica." },
  { icon: CalendarCheck, title: "PCM e preventivas", description: "Programação de manutenção, recorrências, prioridades e planejamento." },
  { icon: Package, title: "Estoque e requisições", description: "Controle de peças, consumos e materiais vinculados aos equipamentos." },
  { icon: BarChart3, title: "Indicadores industriais", description: "MTBF, MTTR, disponibilidade e relatórios para decisões de manutenção." },
  { icon: ShieldCheck, title: "Gestão e rastreabilidade", description: "Perfis de acesso, auditoria, análise de falhas e melhoria contínua." },
];

const autoFeatures: Feature[] = [
  { icon: Package, title: "Estoque de veículos", description: "Cadastre e organize veículos, fotos, vídeos, valores e disponibilidade." },
  { icon: Globe, title: "Vitrine digital própria", description: "Personalize marca, banners, slogan, contatos e exposição do estoque." },
  { icon: Users, title: "CRM e leads", description: "Centralize oportunidades, atendimentos, agenda e acompanhamento de vendedores." },
  { icon: ClipboardList, title: "Propostas e vendas", description: "Acompanhe negociações, vendas e documentos em um único painel." },
  { icon: BarChart3, title: "Financeiro e indicadores", description: "Acompanhe resultados, comissões, metas e lucratividade da revenda." },
  { icon: ShieldCheck, title: "Pós-venda e equipe", description: "Acompanhe garantias e solicitações de pós-venda, com gestão de acessos." },
];

const plans: Record<Product, Plan[]> = {
  industrial: [
    { name: "Starter", description: "Organize e digitalize os processos essenciais da manutenção.", features: ["Ordens de serviço", "Árvore de equipamentos", "Planejamento de manutenção", "Estoque e requisições"] },
    { name: "Professional", description: "Amplie o controle da operação por meio de indicadores e rastreabilidade.", features: ["Tudo do Starter", "Solicitações de manutenção", "Indicadores e relatórios", "Recursos avançados de gestão"], featured: true },
    { name: "Plus", description: "Integre processos e necessidades específicas da indústria.", features: ["Tudo do Professional", "RCA e melhoria contínua", "Produção e OEE", "Integrações e customizações"] },
  ],
  auto: [
    { name: "Starter", description: "Digitalize a vitrine e organize o estoque da sua revenda.", features: ["Dashboard e estoque", "Vitrine digital personalizável", "Fotos e vídeos", "Leads básicos"] },
    { name: "Professional", description: "Estruture o processo de atendimento e a gestão comercial.", features: ["Tudo do Starter", "CRM e acompanhamento de leads", "Propostas, vendas e documentos", "Gestão de vendedores"], featured: true },
    { name: "Premium", description: "Acompanhe o negócio com recursos comerciais e financeiros avançados.", features: ["Tudo do Professional", "Financeiro e comissões", "Lucratividade, metas e indicadores", "Recursos avançados de gestão"] },
  ],
};

const links = [
  { label: "Industrial", href: "#industrial" },
  { label: "Auto", href: "#auto" },
  { label: "Vídeos", href: "#videos" },
  { label: "Planos", href: "#planos" },
  { label: "Contato", href: "#contato" },
];

function Brand() {
  return <a className="brand" href="#inicio" aria-label="Claumann Sistemas Integrados, início">
    <img src={logo} width="48" height="48" alt="" />
    <span><strong>CLAUMANN</strong><small>SISTEMAS INTEGRADOS</small></span>
  </a>;
}

function DemoLink({ product, plan, children, className = "button primary" }: { product?: Product; plan?: string; children: React.ReactNode; className?: string }) {
  return <a className={className} href={whatsapp(product, plan)} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="container navigation">
      <Brand />
      <nav className={`site-nav ${open ? "is-open" : ""}`} id="site-navigation" aria-label="Navegação principal">
        {links.map(({ label, href }) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a href="#contato" className="button primary mobile-nav-cta" onClick={() => setOpen(false)}>Solicitar demonstração <ArrowRight size={16}/></a>
      </nav>
      <a href="#contato" className="button primary desktop-nav-cta">Solicitar demonstração <ArrowRight size={16}/></a>
      <button className="menu-toggle" type="button" aria-controls="site-navigation" aria-expanded={open} aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen(value => !value)}>{open ? <X size={25}/> : <Menu size={25}/>}</button>
    </div>
  </header>;
}

function Hero() {
  return <section id="solucoes" className="hero">
    <div className="container">
      <div className="hero-heading">
        <p className="eyebrow"><span/> Tecnologia aplicada à gestão</p>
        <h2>Gestão inteligente para <span>quem produz e quem vende.</span></h2>
        <p>Do chão de fábrica à revenda de veículos, a Claumann conecta pessoas, processos e informações em sistemas criados para a rotina do seu negócio.</p>
      </div>
      <div className="hero-products">
        <a className="hero-product industrial" href="#industrial">
          <div className="hero-product-heading">
            <div><p>Manutenção industrial e PCM</p><h2>Claumann <span>Industrial</span></h2></div>
            <span className="round-arrow" aria-hidden="true"><ArrowRight size={21}/></span>
          </div>
          <div className="hero-screen"><img src={media("industrial-dashboard.webp")} alt="Painel demonstrativo do Claumann Industrial com indicadores de manutenção" width="1440" height="810" fetchPriority="high" /></div>
          <div className="hero-product-bottom"><span>Ativos, ordens, preventivas e indicadores.</span><strong>Conhecer sistema <ArrowRight size={16}/></strong></div>
        </a>
        <a className="hero-product auto" href="#auto">
          <div className="hero-product-heading">
            <div><p>Gestão para lojas de veículos</p><h2>Claumann <span>Auto</span></h2></div>
            <span className="round-arrow" aria-hidden="true"><ArrowRight size={21}/></span>
          </div>
          <div className="hero-screen"><img src={media("auto-dashboard.webp")} alt="Painel demonstrativo do Claumann Auto com indicadores comerciais" width="1440" height="810" fetchPriority="high"/></div>
          <div className="hero-product-bottom"><span>Estoque, vitrine, CRM e vendas.</span><strong>Conhecer sistema <ArrowRight size={16}/></strong></div>
        </a>
      </div>
      <div className="hero-footer"><span><Monitor size={17}/> Gestão no computador</span><span><Smartphone size={17}/> Acesso pelo celular</span><span><ShieldCheck size={17}/> Perfis de acesso por equipe</span></div>
    </div>
  </section>;
}

function Features({ features }: { features: Feature[] }) {
  return <div className="feature-grid">{features.map(({ icon: Icon, title, description }) => <article className="feature" key={title}><span className="feature-icon"><Icon size={23} strokeWidth={1.8}/></span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>;
}

function ProductSection({ product, onPlans, videoRef, onPlay }: { product: Product; onPlans: () => void; videoRef: React.RefObject<HTMLVideoElement | null>; onPlay: () => void }) {
  const industrial = product === "industrial";
  return <section id={product} className={`product-section ${product}`} aria-labelledby={`title-${product}`}>
    <div className="container">
      <div className="product-intro">
        <div className="product-copy">
          <p className="product-kicker">{industrial ? "Para indústrias e equipes de manutenção" : "Para revendas e lojas de veículos"}</p>
          <h2 id={`title-${product}`}>Claumann <span>{industrial ? "Industrial" : "Auto"}</span></h2>
          <h3>{industrial ? "Mais controle sobre a manutenção da sua indústria." : "Sua revenda organizada, sua vitrine sempre disponível."}</h3>
          <p>{industrial ? "Planeje atividades, acompanhe ordens de serviço e tenha visibilidade de ativos, estoque e indicadores. Uma plataforma que aproxima o PCM da execução." : "Da publicação do veículo ao pós-venda, gerencie sua operação comercial e ofereça aos clientes uma vitrine digital personalizada e integrada ao estoque."}</p>
          <div className="product-actions">
            <DemoLink product={product}><MessageCircle size={19}/> Solicitar demonstração</DemoLink>
            <a href="#planos" className="button secondary" onClick={onPlans}>Ver planos <ArrowRight size={17}/></a>
          </div>
          {industrial ? <div className="product-note"><Monitor size={19}/><span>Implantação em nuvem, on-premise ou híbrida, conforme o projeto.</span></div> : <div className="product-note"><Globe size={19}/><span>Já tem um site? Podemos avaliar a integração com a sua presença digital atual.</span></div>}
        </div>
        <div className={`video-panel ${industrial ? "landscape-panel" : "portrait-panel"}`}>
          <div className="video-top"><span className="video-icon"><Play size={15} fill="currentColor"/></span><div><strong>Conheça o sistema em ação</strong><small>Vídeo institucional · {industrial ? "45" : "46"} segundos</small></div></div>
          <div className="video-body">
            {!industrial && <div className="auto-video-context"><img src={media("auto-vitrine.webp")} alt="Exemplo de vitrine digital personalizada do Claumann Auto" width="1440" height="810" loading="lazy"/><p>Vitrine digital conectada ao painel administrativo.</p></div>}
            <video ref={videoRef} controls playsInline preload="none" poster={media(industrial ? "industrial-poster.webp" : "auto-poster.webp")} onPlay={onPlay} aria-label={`Vídeo institucional do ${nameOf(product)}`} width={industrial ? 1920 : 720} height={industrial ? 1080 : 1280}>
              <source src={media(industrial ? "claumann-industrial.mp4" : "claumann-auto.mp4")} type="video/mp4"/>
              Seu navegador não reproduz o vídeo. <a href={media(industrial ? "claumann-industrial.mp4" : "claumann-auto.mp4")}>Abrir vídeo</a>.
            </video>
          </div>
          <p className="video-caption">Demonstração com informações fictícias.</p>
        </div>
      </div>
      <Features features={industrial ? industrialFeatures : autoFeatures} />
    </div>
  </section>;
}

function Plans({ product, setProduct }: { product: Product; setProduct: (p: Product) => void }) {
  return <section id="planos" className="plans-section">
    <div className="container">
      <div className="section-heading"><p className="eyebrow">Planos por solução</p><h2>Uma estrutura para cada negócio.</h2><p>Escolha o sistema e conheça os recursos de cada plano. O investimento é definido conforme o escopo da sua empresa.</p></div>
      <div className="plan-switch" aria-label="Selecionar sistema para ver os planos">
        <button type="button" className={product === "industrial" ? "selected industrial" : ""} aria-pressed={product === "industrial"} onClick={() => setProduct("industrial")}><Factory size={19}/> Industrial</button>
        <button type="button" className={product === "auto" ? "selected auto" : ""} aria-pressed={product === "auto"} onClick={() => setProduct("auto")}><Globe size={19}/> Auto</button>
      </div>
      <div className={`plan-grid ${product}`} aria-live="polite">
        {plans[product].map(plan => <article className={`plan-card ${plan.featured ? "featured" : ""}`} key={`${product}-${plan.name}`}>
          {plan.featured && <span className="recommendation">Mais indicado</span>}
          <h3>{plan.name}</h3><p>{plan.description}</p>
          <div className="plan-price">Investimento <strong>Sob consulta</strong></div>
          <ul>{plan.features.map(feature => <li key={feature}><Check size={17}/><span>{feature}</span></li>)}</ul>
          <DemoLink product={product} plan={plan.name} className={`button ${plan.featured ? "primary" : "secondary"}`}>Solicitar proposta <ArrowRight size={17}/></DemoLink>
        </article>)}
      </div>
      <p className="plans-footnote">Recursos sujeitos ao plano contratado e ao escopo de implantação. Necessita de uma solução personalizada? <a href="#contato">Fale com nossa equipe.</a></p>
    </div>
  </section>;
}

function Contact() {
  return <section id="contato" className="contact-section"><div className="container">
    <div className="contact-card">
      <div><p className="eyebrow">Vamos conversar</p><h2>Veja a Claumann aplicada ao seu negócio.</h2><p>Agende uma demonstração, conte sobre a sua operação e encontre a solução que atende às necessidades da sua empresa.</p></div>
      <div className="contact-actions">
        <DemoLink product="industrial" className="button contact-industrial"><MessageCircle size={20}/> Demonstração Industrial <ArrowRight size={18}/></DemoLink>
        <DemoLink product="auto" className="button contact-auto"><MessageCircle size={20}/> Demonstração Auto <ArrowRight size={18}/></DemoLink>
        <a className="email-link" href={`mailto:${EMAIL}`}><Mail size={17}/>{EMAIL}</a>
      </div>
    </div>
  </div></section>;
}

function Footer() {
  return <footer className="site-footer"><div className="container">
    <div className="footer-grid">
      <div><Brand/><p>Sistemas de gestão para indústrias e revendas de veículos, desenvolvidos para conectar a rotina operacional à tomada de decisão.</p></div>
      <div><h2>Soluções</h2><a href="#industrial">Claumann Industrial</a><a href="#auto">Claumann Auto</a><a href="#videos">Vídeos institucionais</a><a href="#planos">Planos</a></div>
      <div><h2>Contato</h2><a href={`mailto:${EMAIL}`}>{EMAIL}</a><DemoLink className="footer-link">Atendimento pelo WhatsApp <ArrowRight size={14}/></DemoLink><a href="#contato">Solicitar demonstração</a></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Claumann Sistemas Integrados.</span><span>Todos os direitos reservados.</span></div>
  </div></footer>;
}

function App() {
  const [selectedPlan, setSelectedPlan] = useState<Product>("industrial");
  const industrialVideo = useRef<HTMLVideoElement>(null);
  const autoVideo = useRef<HTMLVideoElement>(null);
  return <>
    <a href="#conteudo" className="skip-link">Ir para o conteúdo</a>
    <Header />
    <main id="conteudo">
      <Cinema />
      <Hero />
      <div id="videos"><div id="funcionalidades">
        <ProductSection product="industrial" onPlans={() => setSelectedPlan("industrial")} videoRef={industrialVideo} onPlay={() => autoVideo.current?.pause()}/>
        <ProductSection product="auto" onPlans={() => setSelectedPlan("auto")} videoRef={autoVideo} onPlay={() => industrialVideo.current?.pause()}/>
      </div></div>
      <Plans product={selectedPlan} setProduct={setSelectedPlan}/>
      <Contact />
    </main>
    <Footer />
    <DemoLink className="floating-whatsapp"><MessageCircle size={28} aria-hidden="true"/><span className="sr-only">Fale conosco no WhatsApp</span></DemoLink>
  </>;
}
export default App;

