
import { MapPin, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section className="section page-section">
      <div className="container narrow">
        <span className="eyebrow">FALE CONOSCO</span>
        <h1 className="page-title">Entre em contato</h1>

        <div className="info-panel">
          <MapPin size={27} />
          <h2>Visite nossa loja</h2>
          <p>Rua do Rosário, 2394 - Paulista</p>
          <p>Piracicaba - SP, CEP 13401-138</p>

          <a
            className="button secondary"
            href="https://www.google.com/maps/search/?api=1&query=Rua+do+Rosario+2394+Piracicaba+SP"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver localização
          </a>
        </div>

        <div className="info-panel">
          <MessageCircle size={27} />
          <h2>WhatsApp</h2>
          <p>Consulte produtos e serviços diretamente.</p>
          <a
            className="button primary"
            href="https://wa.me/5519996231898"
            target="_blank"
            rel="noopener noreferrer"
          >
            Conversar pelo WhatsApp
          </a>
        </div>

        <p className="demo-notice">
          Telefone e endereço precisam ser confirmados com a empresa.
        </p>
      </div>
    </section>
  );
}
