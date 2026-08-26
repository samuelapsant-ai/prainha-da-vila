/**
 * Estilo: Sol de Vila — página institucional objetiva, com materialidade de cartaz e informação de serviço.
 */
import { ArrowLeft, ArrowUpRight, CalendarDays, MapPin, MessageCircle, Ticket } from "lucide-react";

const assets = { logo: "/assets/logo_prainha.jpg", room: "/assets/ambiente_prainha.jpg" };
const WHATSAPP = "551129545060";
const SYMPLA = "https://www.sympla.com.br/produtor/prainhadavilabar";

export default function QuemSomos() {
  return (
    <div className="about-page">
      <header className="about-header"><a href="/" className="back-link"><ArrowLeft size={17} /> Voltar para a Prainha</a><a href={`https://wa.me/${WHATSAPP}`} className="about-reserve" target="_blank" rel="noreferrer">Falar sobre reserva <ArrowUpRight size={16} /></a></header>
      <main>
        <section className="about-hero"><div className="page-width about-hero__grid"><div><p className="section-kicker">QUEM SOMOS</p><h1>Um endereço<br />de <em>encontro.</em></h1><p>A Prainha da Vila Bar fica na Vila Maria, em São Paulo, e recebe programação musical, celebrações e reservas divulgadas nos canais oficiais da casa.</p></div><div className="about-hero__photo"><img src={assets.room} alt="Interior da Prainha da Vila" /><span>RUA DIAMANTINA<br />331</span></div></div></section>
        <section className="about-text"><div className="page-width about-text__grid"><p className="vertical-label">A CASA<br />NA VILA</p><div><h2>Quando tem programação, a conversa continua por aqui.</h2><p>A presença da Prainha se organiza em torno de música, eventos e encontros. Para não prometer o que muda a cada data, a programação é conduzida pelos canais atualizados da própria casa e pelos eventos publicados no Sympla.</p><p>Para quem quer reunir amigos, comemorar ou se informar sobre uma data específica, o caminho é simples: consultar o evento e falar com a equipe pelo WhatsApp para confirmar.</p></div></div></section>
        <section className="about-facts"><div className="page-width about-facts__grid"><article><MapPin size={22} /><span>ONDE FICA</span><b>Rua Diamantina, 331<br />Vila Maria · São Paulo</b></article><article><CalendarDays size={22} /><span>PROGRAMAÇÃO</span><b>Eventos e atrações divulgados pelos canais oficiais</b></article><article><Ticket size={22} /><span>INGRESSOS</span><a href={SYMPLA} target="_blank" rel="noreferrer">Consultar eventos no Sympla <ArrowUpRight size={16} /></a></article><article><MessageCircle size={22} /><span>RESERVAS</span><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">(11) 2954-5060 <ArrowUpRight size={16} /></a></article></div></section>
        <section className="about-cta"><div className="page-width about-cta__inner"><img src={assets.logo} alt="" /><div><p className="section-kicker section-kicker--light">VILA MARIA</p><h2>O próximo encontro<br />começa com uma mensagem.</h2></div><a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Olá, Prainha da Vila! Gostaria de falar sobre uma reserva.")}`} target="_blank" rel="noreferrer">Conversar no WhatsApp <ArrowUpRight size={18} /></a></div></section>
      </main>
    </div>
  );
}
