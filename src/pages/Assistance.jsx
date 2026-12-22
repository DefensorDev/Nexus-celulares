
import { Wrench, Battery, MonitorSmartphone, Plug } from "lucide-react";

const number = "5519996231898";

const services = [
  {
    icon: MonitorSmartphone,
    title: "Troca de tela",
    description: "Avaliação e reparo de telas danificadas."
  },
  {
    icon: Battery,
    title: "Troca de bateria",
    description: "Avaliação de problemas de autonomia."
  },
  {
    icon: Plug,
    title: "Conector de carga",
    description: "Diagnóstico de problemas de carregamento."
  },
  {
    icon: Wrench,
    title: "Diagnóstico técnico",
    description: "Identificação de possíveis falhas no aparelho."
  }
];

export default function Assistance() {
  function request(service) {
    const message = encodeURIComponent(
      `Olá! Gostaria de solicitar informações sobre ${service}.`
    );

    window.open(
      `https://wa.me/${number}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <section className="section page-section">
      <div className="container">
        <span className="eyebrow">CUIDADO COM SEU APARELHO</span>
        <h1 className="page-title">Assistência técnica</h1>

        <p className="page-description">
          Conheça os serviços e consulte as possibilidades de reparo
          para seu smartphone.
        </p>

        <div className="service-grid">
          {services.map(({ icon: Icon, title, description }) => (
            <article className="service-card" key={title}>
              <Icon size={32} />
              <h3>{title}</h3>
              <p>{description}</p>

              <button
                className="text-button"
                onClick={() => request(title)}
              >
                Solicitar orçamento →
              </button>
            </article>
          ))}
        </div>

        <p className="demo-notice">
          Serviços ilustrativos, sujeitos à confirmação pela LM Celulares.
        </p>
      </div>
    </section>
  );
}
