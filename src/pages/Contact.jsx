
import { MapPin, MessageCircle } from "lucide-react";

export default function Contact() {
  function showLocation() {
    alert(
      "Nexus — Loja demonstrativa\n\n" +
      "Endereço fictício:\n" +
      "Rua Exemplo, 123\n" +
      "Centro — Cidade Fictícia, XX\n" +
      "CEP: 00000-000\n\n" +
      "Esta localização é apenas ilustrativa."
    );
  }

  function showContact() {
    alert(
      "Nexus — Atendimento\n\n" +
      "Olá! Gostaria de conhecer os produtos e serviços da Nexus.\n\n" +
      "Este é um projeto demonstrativo. Nenhuma mensagem foi enviada."
    );
  }

  return (
    <section className="section page-section">
      <div className="container narrow">
        <span className="eyebrow">FALE COM A NEXUS</span>
        <h1 className="page-title">Entre em contato</h1>

        <p className="page-description">
          Estamos prontos para ajudar você a encontrar a tecnologia
          ideal para o seu dia a dia.
        </p>

        <div className="info-panel">
          <MapPin size={27} />
          <h2>Visite nossa loja</h2>
          <p>Rua Exemplo, 123 — Centro</p>
          <p>Cidade Fictícia — XX, CEP 00000-000</p>

          <button
            className="button secondary"
            type="button"
            onClick={showLocation}
          >
            Ver localização
          </button>
        </div>

        <div className="info-panel">
          <MessageCircle size={27} />
          <h2>Atendimento Nexus</h2>
          <p>Consulte nossos produtos e serviços.</p>

          <button
            className="button primary"
            type="button"
            onClick={showContact}
          >
            Entrar em contato
          </button>
        </div>

        <p className="demo-notice">
          Nexus é uma marca fictícia criada para fins demonstrativos.
          Endereço e atendimento são ilustrativos.
        </p>
      </div>
    </section>
  );
}
