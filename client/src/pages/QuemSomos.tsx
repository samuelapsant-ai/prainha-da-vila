/**
 * Estilo: Sol de Vila — página institucional objetiva, com materialidade de cartaz e informação de serviço.
 */
import { ArrowLeft, ArrowUpRight, CalendarDays, MapPin, MessageCircle, Ticket } from "lucide-react";

const assets = { logo: "/assets/optimized/logo_prainha-200.webp", room: "/assets/optimized/ambiente_prainha-900.webp", roomSrcSet: "/assets/optimized/ambiente_prainha-480.webp 480w, /assets/optimized/ambiente_prainha-900.webp 900w" };
const WHATSAPP = "551129545060";
const SYMPLA = "https://www.sympla.com.br/produtor/prainhadavilabar";

export default function QuemSomos() {
  return (
    <div className="about-page">
      <header className="about-header"><a href="/" className="back-link"><ArrowLeft size={17} /> Voltar para o Prainha</a><a href={`https://wa.me/${WHATSAPP}`} className="about-reserve" target="_blank" rel="noreferrer">Falar sobre reserva <ArrowUpRight size={16} /></a></header>
      <main>
        <section className="about-hero"><div className="page-width about-hero__grid"><div><p className="section-kicker">QUEM SOMOS</p><h1>Um endereço<br />de <em>encontro.</em></h1><p>O Prainha da Vila Bar é um bar e espaço de eventos na Vila Maria, zona norte de São Paulo. Fica na Rua Diamantina, 331, e reúne programação musical, comemorações e reservas.</p></div><div className="about-hero__photo"><img src={assets.room} srcSet={assets.roomSrcSet} sizes="(max-width: 900px) calc(100vw - 48px), 470px" fetchPriority="high" decoding="async" alt="Interior do Prainha da Vila Bar" /><span>RUA DIAMANTINA<br />331</span></div></div></section>
        <section className="about-text"><div className="page-width about-text__grid"><p className="vertical-label">A CASA<br />NA VILA</p><div><h2>Samba, encontros e celebrações na Vila Maria.</h2><p>A programação da casa inclui samba, pagode e eventos especiais. Aos sábados, o grupo Samba É Nossa Praia se apresenta no Prainha da Vila Bar; o perfil oficial do grupo convida o público com a frase “Vem tirar onda com a gente!”.</p><p>A agenda fixa inclui feijoada aos sábados, macarronada aos domingos e Área Kids aos sábados, domingos e feriados. Datas, condições e ingressos podem variar; consulte os canais oficiais e o Sympla para confirmar os detalhes.</p></div></div></section>
        <section className="about-facts"><div className="page-width about-facts__grid"><article><MapPin size={22} /><span>ONDE FICA</span><b>Rua Diamantina, 331<br />Vila Maria · São Paulo</b></article><article><CalendarDays size={22} /><span>PROGRAMAÇÃO</span><b>Sábados: feijoada<br />Domingos: macarronada<br />Área Kids aos sábados, domingos e feriados</b></article><article><Ticket size={22} /><span>INGRESSOS</span><a href={SYMPLA} target="_blank" rel="noreferrer">Consultar eventos no Sympla <ArrowUpRight size={16} /></a></article><article><MessageCircle size={22} /><span>RESERVAS</span><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">(11) 2954-5060 <ArrowUpRight size={16} /></a></article></div></section>
        <section className="about-cta"><div className="page-width about-cta__inner"><img src={assets.logo} alt="" /><div><p className="section-kicker section-kicker--light">VILA MARIA</p><h2>O próximo encontro<br />começa com uma mensagem.</h2></div><a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Olá, equipe do Prainha da Vila! Gostaria de falar sobre uma reserva.")}`} target="_blank" rel="noreferrer">Conversar no WhatsApp <ArrowUpRight size={18} /></a></div></section>
      </main>
    </div>
  );
}
