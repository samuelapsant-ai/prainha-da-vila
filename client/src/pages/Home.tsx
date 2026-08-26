/**
 * Estilo: Sol de Vila — tropicalismo gráfico de bairro, cartaz de samba e informação prática.
 * Princípios: programação antes de promessa, fotografia real, ritmo editorial e reservas sem atrito.
 */
import { FormEvent, useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, CalendarDays, ChevronDown, Clock3, MapPin, Menu, MessageCircle, Star, Ticket, Users, X } from "lucide-react";

const WHATSAPP = "551129545060";
const GOOGLE_REVIEWS = "https://share.google/Rg4Ljbdju3NVdz1LW";
const SYMPLA = "https://www.sympla.com.br/produtor/prainhadavilabar";
const INSTAGRAM = "https://www.instagram.com/prainhadavilabar/";
const MAP = "https://www.google.com/maps/search/?api=1&query=Prainha+da+Vila+Bar+Rua+Diamantina+331+Vila+Maria+Sao+Paulo";

const assets = {
  logo: "/assets/logo_prainha.jpg",
  room: "/assets/ambiente_prainha.jpg",
  poster: "/assets/evento_prainha.jpg",
  facade: "/assets/fachada_prainha.jpg",
};

const reservationOptions = ["Reserva de mesa", "Aniversário", "Informações sobre evento"];

function Header({ menuOpen, onClose, onToggle }: { menuOpen: boolean; onClose: () => void; onToggle: () => void }) {
  return (
    <header className="site-header">
      <a href="/" className="brand-lockup" aria-label="Prainha da Vila — início">
        <img src={assets.logo} alt="Prainha da Vila" />
        <span><b>Prainha</b><em>da Vila</em></span>
      </a>
      <nav className={menuOpen ? "site-nav site-nav--open" : "site-nav"} aria-label="Navegação principal">
        <a href="#a-casa" onClick={onClose}>A casa</a>
        <a href="#programacao" onClick={onClose}>Programação</a>
        <a href="#estrutura" onClick={onClose}>Estrutura</a>
        <a href="/quem-somos" onClick={onClose}>Quem somos</a>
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
  const [reservation, setReservation] = useState({ type: reservationOptions[0], date: "", people: "2 pessoas", name: "" });

  const message = useMemo(() => {
    const date = reservation.date ? new Date(`${reservation.date}T12:00:00`).toLocaleDateString("pt-BR") : "a confirmar";
    return `Olá, Prainha da Vila! Gostaria de solicitar uma reserva.\n\nMotivo: ${reservation.type}\nData: ${date}\nQuantidade: ${reservation.people}\nNome: ${reservation.name || "não informado"}\n\nAguardo a confirmação. Obrigado!`;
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
              <h1>O encontro<br />tem <em>endereço.</em></h1>
              <p className="hero-intro">Samba, pagode, aniversários e aquele lugar de sempre para juntar a turma na Vila Maria.</p>
              <div className="hero-actions">
                <a href="#reservas" className="button button--tomato">Fazer uma reserva <ArrowRight size={18} /></a>
                <a href={SYMPLA} className="quiet-link" target="_blank" rel="noreferrer">Ver eventos no Sympla <ArrowUpRight size={16} /></a>
              </div>
            </div>
            <div className="hero-photo">
              <img src={assets.room} alt="Área interna da Prainha da Vila" />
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
              <h2>Não é só uma saída.<br /><em>É o ponto de encontro.</em></h2>
              <p className="body-copy">A Prainha da Vila reúne programação musical, celebrações e encontros em um endereço conhecido da Vila Maria. Acompanhe as datas divulgadas e fale com a equipe para confirmar sua reserva.</p>
              <a href="/quem-somos" className="text-action">Conheça a casa <ArrowRight size={16} /></a>
            </div>
            <div className="rating-block">
              <div className="rating-stars" aria-label="4,5 de 5 no Google"><Star size={18} fill="currentColor" /><Star size={18} fill="currentColor" /><Star size={18} fill="currentColor" /><Star size={18} fill="currentColor" /><Star size={18} fill="currentColor" /></div>
              <b>4,5</b><span>no Google</span>
              <a href={GOOGLE_REVIEWS} target="_blank" rel="noreferrer">2,9 mil avaliações públicas <ArrowUpRight size={14} /></a>
            </div>
          </div>
        </section>

        <section className="program-section" id="programacao">
          <div className="page-width">
            <div className="section-topline"><p className="section-kicker">PROGRAMAÇÃO</p><a href={INSTAGRAM} target="_blank" rel="noreferrer">Acompanhar no Instagram <ArrowUpRight size={16} /></a></div>
            <div className="program-heading"><h2>A programação muda.<br /><em>O endereço é o mesmo.</em></h2><p>As atrações e condições são atualizadas nos canais oficiais. Consulte o evento desejado antes de reservar.</p></div>
            <div className="program-lines">
              <article><span>01</span><div><b>Pagode e samba</b><p>Programações divulgadas pela casa e pelos produtores.</p></div><a href={INSTAGRAM} target="_blank" rel="noreferrer">Ver no Instagram <ArrowUpRight size={17} /></a></article>
              <article><span>02</span><div><b>Eventos especiais</b><p>Ingressos antecipados e páginas de evento pelo Sympla.</p></div><a href={SYMPLA} target="_blank" rel="noreferrer">Abrir Sympla <ArrowUpRight size={17} /></a></article>
              <article><span>03</span><div><b>Seu aniversário</b><p>Fale com a equipe para tirar dúvidas e combinar a reserva.</p></div><a href="#reservas">Consultar reserva <ArrowRight size={17} /></a></article>
            </div>
          </div>
        </section>

        <section className="gallery-section" aria-label="Prainha em imagens">
          <div className="gallery-layout page-width">
            <div className="gallery-event"><img src={assets.poster} alt="Cartaz de evento divulgado pela Prainha da Vila" /><span>EVENTOS</span></div>
            <div className="gallery-note"><SunMark /><h3>Casa cheia<br />começa com<br />informação clara.</h3><p>Fotos oficiais, agenda e reservas no mesmo lugar.</p></div>
            <div className="gallery-room"><img src={assets.facade} alt="Área externa da Prainha da Vila" /><span>VILA MARIA</span></div>
          </div>
          <p className="gallery-disclaimer page-width">Galeria de demonstração com imagens públicas de referência. A versão final deve receber o acervo oficial autorizado pela Prainha da Vila.</p>
        </section>

        <section className="structure-section" id="estrutura">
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
            <div className="reservation-copy"><p className="section-kicker section-kicker--light">RESERVAS</p><h2>Você escolhe<br />a data. <em>A casa confirma.</em></h2><p>Preencha o básico e a conversa chega organizada para a equipe pelo WhatsApp. A disponibilidade final é sempre confirmada pela Prainha.</p><div className="reservation-steps"><span><b>01</b> Motivo</span><span><b>02</b> Data</span><span><b>03</b> Pessoas</span></div></div>
            <form className="reservation-form" onSubmit={reserve}>
              <div className="form-top"><span>RESERVA PRAINHA</span><img src={assets.logo} alt="" /></div>
              <label><span>O que você quer organizar?</span><div className="select-field"><select value={reservation.type} onChange={(event) => setReservation((current) => ({ ...current, type: event.target.value }))}>{reservationOptions.map((option) => <option key={option}>{option}</option>)}</select><ChevronDown size={17} /></div></label>
              <div className="form-row"><label><span>Data desejada</span><input required type="date" value={reservation.date} onChange={(event) => setReservation((current) => ({ ...current, date: event.target.value }))} /></label><label><span>Quantas pessoas?</span><div className="select-field"><select value={reservation.people} onChange={(event) => setReservation((current) => ({ ...current, people: event.target.value }))}><option>2 pessoas</option><option>3 a 5 pessoas</option><option>6 a 10 pessoas</option><option>Mais de 10 pessoas</option></select><ChevronDown size={17} /></div></label></div>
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
