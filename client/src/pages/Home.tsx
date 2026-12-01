/**
 * Estilo: Sol de Vila — tropicalismo gráfico de bairro, cartaz de samba e informação prática.
 * Princípios: programação antes de promessa, fotografia real, ritmo editorial e reservas sem atrito.
 */
import { FormEvent, useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, CalendarDays, ChevronDown, Clock3, Instagram, MapPin, Menu, MessageCircle, Star, Ticket, Users, X } from "lucide-react";

const WHATSAPP = "551129545060";
const GOOGLE_REVIEWS = "https://share.google/Rg4Ljbdju3NVdz1LW";
const SYMPLA = "https://www.sympla.com.br/produtor/prainhadavilabar";
const INSTAGRAM = "https://www.instagram.com/prainhadavilabar/";
const PRAINHA_INSTAGRAM_POST = "https://www.instagram.com/reel/DgVSRY9Bw80/";
const PRAINHA_SECOND_INSTAGRAM_POST = "https://www.instagram.com/p/DgThsgugBqH/";
const MAP = "https://www.google.com/maps/search/?api=1&query=Prainha+da+Vila+Bar+Rua+Diamantina+331+Vila+Maria+Sao+Paulo";

const assets = {
  logo: "/assets/optimized/logo_prainha-200.webp",
  hero: "/assets/optimized/prainha-hero-user-900.webp",
  heroSrcSet: "/assets/optimized/prainha-hero-user-480.webp 480w, /assets/optimized/prainha-hero-user-900.webp 900w, /assets/optimized/prainha-hero-user-1200.webp 1200w",
  room: "/assets/optimized/ambiente_prainha-900.webp",
  roomSrcSet: "/assets/optimized/ambiente_prainha-480.webp 480w, /assets/optimized/ambiente_prainha-900.webp 900w",
  structureOne: "/assets/optimized/estrutura-prainha-01-900.webp",
  structureOneSrcSet: "/assets/optimized/estrutura-prainha-01-480.webp 480w, /assets/optimized/estrutura-prainha-01-900.webp 900w",
  structureTwo: "/assets/optimized/estrutura-prainha-02-900.webp",
  structureTwoSrcSet: "/assets/optimized/estrutura-prainha-02-480.webp 480w, /assets/optimized/estrutura-prainha-02-900.webp 900w",
  structureThree: "/assets/optimized/estrutura-prainha-03-900.webp",
  structureThreeSrcSet: "/assets/optimized/estrutura-prainha-03-480.webp 480w, /assets/optimized/estrutura-prainha-03-900.webp 900w",
  structureFour: "/assets/optimized/estrutura-prainha-04-900.webp",
  structureFourSrcSet: "/assets/optimized/estrutura-prainha-04-480.webp 480w, /assets/optimized/estrutura-prainha-04-900.webp 900w",
  sambaPoster: "/assets/optimized/samba-enossa-praia-poster-900.webp",
  sambaPosterSrcSet: "/assets/optimized/samba-enossa-praia-poster-480.webp 480w, /assets/optimized/samba-enossa-praia-poster-900.webp 900w",
};

const reservationOptions = ["RESERVA DE ANIVERSÁRIO", "RESERVA COMUM"];
const SAMBA_INSTAGRAM = "https://www.instagram.com/sambaenossapraia/";

function Header({ menuOpen, onClose, onToggle }: { menuOpen: boolean; onClose: () => void; onToggle: () => void }) {
  return (
    <header className="site-header">
      <a href="/" className="brand-lockup" aria-label="Prainha da Vila — início">
        <img src={assets.logo} alt="Prainha da Vila" />
        <span><b>Prainha</b><em>da Vila</em></span>
      </a>
      <nav className={menuOpen ? "site-nav site-nav--open" : "site-nav"} aria-label="Navegação principal">
        <a href="#a-casa" onClick={onClose}>A casa</a>
        <a href="#programacao" onClick={onClose}>Programação fixa</a>
        <a href="#samba-e-nossa-praia" onClick={onClose}>SAMBA É NOSSA PRAIA</a>
        <a href="#ingressos" onClick={onClose}>Ingressos</a>
        <a href="#estrutura" onClick={onClose}>Estrutura</a>
        <a href="/quem-somos" onClick={onClose}>Quem somos</a>
        <a className="header-social" href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram oficial do Prainha da Vila Bar"><Instagram size={15} /> Instagram</a>
        <a className="header-cta" href="#reservas" onClick={onClose}>Reservar <ArrowUpRight size={15} /></a>
      </nav>
      <button type="button" className="menu-toggle" onClick={onToggle} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}>
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </header>
  );
}

function SunMark() {
  return <span className="sun-mark" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [reservation, setReservation] = useState({ type: reservationOptions[0], date: "", name: "" });

  const message = useMemo(() => {
    const date = reservation.date ? new Date(`${reservation.date}T12:00:00`).toLocaleDateString("pt-BR") : "a confirmar";
    return `Olá, equipe do Prainha da Vila! Gostaria de solicitar uma reserva.\n\nOpção: ${reservation.type}\nData: ${date}\nNome: ${reservation.name || "não informado"}\n\nAguardo a confirmação. Obrigado!`;
  }, [reservation]);

  const reserve = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="prainha-site">
      <Header menuOpen={menuOpen} onClose={() => setMenuOpen(false)} onToggle={() => setMenuOpen((value) => !value)} />
      <main>
        <section className="hero" id="inicio">
          <div className="hero-sun" aria-hidden="true"><SunMark /></div>
          <div className="hero-grid page-width">
            <div className="hero-copy">
              <p className="location-label"><span /> RUA DIAMANTINA, 331 · VILA MARIA</p>
              <h1>PRAINHA<br /><em>DA VILA</em></h1>
              <p className="hero-intro">Samba tem endereço!</p>
              <div className="hero-actions">
                <a href="#reservas" className="button button--tomato">Fazer uma reserva <ArrowRight size={18} /></a>
                <a href={SYMPLA} className="quiet-link" target="_blank" rel="noreferrer">Ver eventos no Sympla <ArrowUpRight size={16} /></a>
              </div>
              <a href={INSTAGRAM} className="instagram-feature" target="_blank" rel="noreferrer" aria-label="Siga o Prainha da Vila Bar no Instagram oficial">
                <span className="instagram-feature__icon"><Instagram size={22} /></span>
                <span className="instagram-feature__copy"><b>Siga o Prainha no Instagram</b><small>Novidades, eventos e a vida da casa</small></span>
                <ArrowUpRight className="instagram-feature__arrow" size={18} />
              </a>
            </div>
            <div className="hero-photo">
              <img src={assets.hero} srcSet={assets.heroSrcSet} sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 900px) calc(100vw - 64px), 560px" fetchPriority="high" decoding="async" alt="Salão do Prainha da Vila Bar, fotografado no espaço da casa" />
              <div className="photo-caption"><b>Vila Maria, SP</b><span>Bar · eventos · encontros</span></div>
              <span className="photo-stamp">PV<br />331</span>
            </div>
          </div>
          <div className="hero-strip">
            <div className="page-width hero-strip__inner"><span>PROGRAMAÇÃO &amp; INGRESSOS</span><b>CONFIRA AS PRÓXIMAS DATAS NO SYMPLA</b><a href={SYMPLA} target="_blank" rel="noreferrer"><ArrowUpRight size={17} /></a></div>
          </div>
        </section>

        <section className="intro-section" id="a-casa">
          <div className="page-width intro-layout">
            <p className="vertical-label">PRAINHA<br />DA VILA</p>
            <div>
              <p className="section-kicker">A CASA</p>
              <h2>Não é só um bar!<br /><em>É um ponto de encontro!</em></h2>
              <p className="body-copy">O Prainha da Vila Bar reúne programação musical, celebrações e encontros em um endereço conhecido da Vila Maria. Acompanhe as datas divulgadas e fale com a equipe para confirmar sua reserva.</p>
              <a href="/quem-somos" className="text-action">Conheça a casa <ArrowRight size={16} /></a>
            </div>
            <div className="rating-block">
              <div className="rating-stars" aria-label="4,5 de 5 no Google"><Star size={18} fill="currentColor" /><Star size={18} fill="currentColor" /><Star size={18} fill="currentColor" /><Star size={18} fill="currentColor" /><Star size={18} fill="currentColor" /></div>
              <b>4,5</b><span>no Google</span>
              <a href={GOOGLE_REVIEWS} target="_blank" rel="noreferrer">2,9 mil avaliações públicas <ArrowUpRight size={14} /></a>
            </div>
          </div>
        </section>

        <section className="instagram-showcase" id="instagram-prainha" aria-labelledby="instagram-showcase-heading">
          <div className="page-width">
            <div className="instagram-showcase__header">
              <div><p className="section-kicker"><Instagram size={15} /> INSTAGRAM OFICIAL DO PRAINHA</p><h2 id="instagram-showcase-heading">O Prainha <em>no Instagram.</em></h2></div>
              <a className="button button--black instagram-showcase__follow" href={INSTAGRAM} target="_blank" rel="noreferrer"><Instagram size={18} /> Venha nos conhecer no Instagram! <ArrowUpRight size={16} /></a>
            </div>
            <div className="instagram-showcase__grid" aria-label="Fotos oficiais do Prainha da Vila Bar">
              <a className="instagram-showcase__photo" href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Ver o Instagram oficial do Prainha da Vila Bar — salão da casa"><img src={assets.hero} srcSet={assets.heroSrcSet} sizes="(max-width: 640px) 48vw, 32vw" loading="lazy" decoding="async" alt="Salão do Prainha da Vila Bar com mesas e iluminação" /><span>O salão da casa</span><Instagram size={18} /></a>
              <a className="instagram-showcase__photo" href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Ver o Instagram oficial do Prainha da Vila Bar — ambiente da casa"><img src={assets.structureThree} srcSet={assets.structureThreeSrcSet} sizes="(max-width: 640px) 48vw, 32vw" loading="lazy" decoding="async" alt="Ambiente do Prainha da Vila Bar preparado para receber o público" /><span>Nosso ambiente</span><Instagram size={18} /></a>
              <a className="instagram-showcase__photo" href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Ver o Instagram oficial do Prainha da Vila Bar — espaço para encontros"><img src={assets.structureFour} srcSet={assets.structureFourSrcSet} sizes="(max-width: 640px) calc(100vw - 32px), 32vw" loading="lazy" decoding="async" alt="Espaço do Prainha da Vila Bar preparado para receber o público" /><span>Espaço de encontros</span><Instagram size={18} /></a>
            </div>
            <div className="instagram-showcase__posts">
              <article className="instagram-showcase__post">
                <div className="instagram-showcase__post-copy"><p className="section-kicker"><Instagram size={15} /> PUBLICAÇÃO OFICIAL</p><h3>Samba do Tatu · 05/12</h3></div>
                <div className="instagram-showcase__embed"><iframe title="Reel do Samba do Tatu publicado no Instagram oficial do Prainha" src={`${PRAINHA_INSTAGRAM_POST}embed/`} loading="lazy" allowFullScreen /></div>
                <a className="text-action" href={PRAINHA_INSTAGRAM_POST} target="_blank" rel="noreferrer">Abrir publicação no Instagram <ArrowUpRight size={15} /></a>
              </article>
              <article className="instagram-showcase__post">
                <div className="instagram-showcase__post-copy"><p className="section-kicker"><Instagram size={15} /> PUBLICAÇÃO OFICIAL</p><h3>Domingo com Cleverson Luiz · 06/12</h3></div>
                <div className="instagram-showcase__embed"><iframe title="Publicação do show de Cleverson Luiz no Instagram oficial do Prainha" src={`${PRAINHA_SECOND_INSTAGRAM_POST}embed/`} loading="lazy" allowFullScreen /></div>
                <a className="text-action" href={PRAINHA_SECOND_INSTAGRAM_POST} target="_blank" rel="noreferrer">Abrir publicação no Instagram <ArrowUpRight size={15} /></a>
              </article>
            </div>
          </div>
        </section>

        <section className="program-section" id="programacao">
          <div className="page-width">
            <div className="section-topline"><p className="section-kicker">PROGRAMAÇÃO FIXA</p><a href={INSTAGRAM} target="_blank" rel="noreferrer">Acompanhar no Instagram <ArrowUpRight size={16} /></a></div>
            <div className="program-heading"><h2>Fim de semana<br /><em>no Prainha.</em></h2><p>Confira a programação fixa da casa e consulte os canais oficiais para detalhes de cada data.</p></div>
            <div className="program-lines">
              <article><span>01</span><div><b>Sábados</b><p>Feijoada.</p></div></article>
              <article><span>02</span><div><b>Domingos</b><p>Macarronada.</p></div></article>
              <article><span>03</span><div><b>Área Kids</b><p>Disponível aos sábados, domingos e feriados.</p></div></article>
            </div>
          </div>
        </section>

        <section className="tickets-section" id="ingressos" aria-labelledby="tickets-heading">
          <div className="page-width ticket-layout">
            <div><p className="section-kicker section-kicker--light">INGRESSOS</p><h2 id="tickets-heading">ADQUIRA SEU INGRESSO</h2><p>Consulte os eventos e os ingressos disponíveis no Sympla oficial do Prainha da Vila Bar.</p></div>
            <a className="button button--yellow" href={SYMPLA} target="_blank" rel="noreferrer">Ver ingressos no Sympla <ArrowUpRight size={18} /></a>
          </div>
        </section>

        <section className="samba-section" id="samba-e-nossa-praia" aria-labelledby="samba-heading">
          <div className="page-width samba-layout">
            <div><p className="section-kicker">SAMBA É NOSSA PRAIA</p><h2 id="samba-heading">Vem tirar onda com a gente!</h2><p>Nosso grupo se apresenta todos os sábados no Prainha da Vila Bar!</p><a className="button button--tomato samba-instagram" href={SAMBA_INSTAGRAM} target="_blank" rel="noreferrer"><Instagram size={17} /> Acessar Instagram oficial <ArrowUpRight size={16} /></a></div>
            <a className="samba-card samba-media" href={SAMBA_INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Abrir o Instagram oficial do grupo Samba É Nossa Praia"><img src={assets.sambaPoster} srcSet={assets.sambaPosterSrcSet} sizes="(max-width: 640px) calc(100vw - 64px), 324px" loading="lazy" decoding="async" alt="Cartaz da Festa do Branco com o grupo Samba É Nossa Praia, no sábado, 19 de dezembro, às 13h" /></a>
          </div>
        </section>

        <section className="gallery-section" id="estrutura" aria-label="Prainha em imagens">
          <div className="gallery-layout page-width">
            <div className="gallery-event"><img src={assets.structureOne} srcSet={assets.structureOneSrcSet} sizes="(max-width: 640px) 100vw, 36vw" loading="lazy" decoding="async" alt="Salão do Prainha da Vila Bar com mesas e espaço para apresentações" /><span>ESTRUTURA</span></div>
            <div className="gallery-event gallery-third"><img src={assets.structureThree} srcSet={assets.structureThreeSrcSet} sizes="(max-width: 640px) 100vw, 28vw" loading="lazy" decoding="async" alt="Área interna do Prainha da Vila Bar com mesas e espaço de circulação" /><span>ESTRUTURA</span></div>
            <div className="gallery-room"><img src={assets.structureTwo} srcSet={assets.structureTwoSrcSet} sizes="(max-width: 640px) 100vw, 36vw" loading="lazy" decoding="async" alt="Salão do Prainha da Vila Bar com mesas organizadas" /><span>VILA MARIA</span></div>
          </div>
          <p className="gallery-disclaimer page-width">As imagens são oficiais.</p>
        </section>

        <section className="structure-section" id="experiencia">
          <div className="page-width structure-layout">
            <div className="structure-heading"><p className="section-kicker">A EXPERIÊNCIA</p><h2>Chegue para<br /><em>ficar à vontade.</em></h2></div>
            <div className="structure-list">
              <div><Users size={21} /><span>Encontros, comemorações e eventos</span></div>
              <div><Ticket size={21} /><span>Ingressos antecipados divulgados no Sympla</span></div>
              <div><MapPin size={21} /><span>Rua Diamantina, 331 · Vila Maria</span></div>
              <div><Clock3 size={21} /><span>Datas e horários confirmados nos canais oficiais</span></div>
            </div>
          </div>
        </section>

        <section className="reservation-section" id="reservas">
          <div className="page-width reservation-layout">
            <div className="reservation-copy"><p className="section-kicker section-kicker--light">RESERVAS</p><h2>Você escolhe<br />a data. <em>A casa confirma.</em></h2><p>Preencha o básico e a conversa chega organizada para a equipe pelo WhatsApp. A disponibilidade final é sempre confirmada pela equipe do Prainha.</p><div className="reservation-steps"><span><b>01</b> Opção</span><span><b>02</b> Data</span><span><b>03</b> WhatsApp</span></div></div>
            <form className="reservation-form" onSubmit={reserve}>
              <div className="form-top"><span>RESERVA PRAINHA</span><img src={assets.logo} alt="" /></div>
              <label><span>O que você quer organizar?</span><div className="select-field"><select value={reservation.type} onChange={(event) => setReservation((current) => ({ ...current, type: event.target.value }))}>{reservationOptions.map((option) => <option key={option}>{option}</option>)}</select><ChevronDown size={17} /></div></label>
              <label><span>Data desejada</span><input required type="date" value={reservation.date} onChange={(event) => setReservation((current) => ({ ...current, date: event.target.value }))} /></label>
              <label><span>Seu nome</span><input type="text" placeholder="Como podemos te chamar?" value={reservation.name} onChange={(event) => setReservation((current) => ({ ...current, name: event.target.value }))} /></label>
              <button className="button button--black button--full" type="submit"><MessageCircle size={18} /> Continuar no WhatsApp</button>
              {submitted && <p className="form-note">Mensagem pronta. Conclua o envio no WhatsApp para a equipe confirmar.</p>}
            </form>
          </div>
        </section>

        <section className="visit-section">
          <div className="page-width visit-layout"><div><p className="section-kicker section-kicker--light">COMO CHEGAR</p><h2>Vila Maria<br />é aqui.</h2></div><div className="visit-info"><p><MapPin size={20} /><span><b>Rua Diamantina, 331</b>Vila Maria · São Paulo, SP</span></p><p><MessageCircle size={20} /><span><b>(11) 2954-5060</b>Informações e reservas</span></p></div><a className="button button--yellow" href={MAP} target="_blank" rel="noreferrer">Abrir rota <ArrowUpRight size={18} /></a></div>
        </section>
      </main>
      <footer className="site-footer"><div className="page-width footer-layout"><a href="/" className="footer-brand"><img src={assets.logo} alt="Prainha da Vila" /><span>Prainha<br />da Vila</span></a><p>Rua Diamantina, 331 · Vila Maria · São Paulo</p><a href="#inicio">Voltar ao topo <ArrowUpRight size={15} /></a></div></footer>
    </div>
  );
}
