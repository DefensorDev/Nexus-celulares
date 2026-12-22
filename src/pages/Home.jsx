
import { Link } from "react-router-dom";
import favicon from "../assets/favicon.webp";
import {
  ArrowRight,
  Smartphone,
  Wrench,
  ShieldCheck,
  Zap,
  FileArchiveIcon
} from "lucide-react";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <span className="eyebrow">
              <Zap size={15} /> TECNOLOGIA E CONECTIVIDADE
            </span>

            <h1>
              Seu próximo celular.
              <br />
              <span className="gradient-text">Sua melhor escolha.</span>
            </h1>

            <p>
              Conheça nossos produtos, acessórios e serviços
              de assistência técnica.
            </p>

            <div className="hero-actions">
              <Link to="/produtos" className="button primary">
                Explorar produtos <ArrowRight size={18} />
              </Link>

              <Link to="/assistencia" className="button secondary">
                Assistência técnica
              </Link>
            </div>

            <div className="hero-features">
              <span><ShieldCheck size={17} /> Atendimento próximo</span>
              <span><Zap size={17} /> Soluções para seu aparelho</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="glow"></div>
            <div className="phone-mockup">
              <div className="phone-camera"></div>
              <img src={favicon} alt="LM Celulares" className="hero-icon"/>
              <span>CELULARES</span>
            </div>
            <div className="floating-label">
              <Zap size={17} />
              <span>Tecnologia ao seu alcance</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">O QUE VOCÊ PROCURA?</span>
            <h2>Explore nossas soluções</h2>
            <p>Encontre produtos e conheça nossos serviços.</p>
          </div>

          <div className="feature-grid">
            <Link to="/produtos" className="feature-card">
              <Smartphone size={32} />
              <h3>Smartphones</h3>
              <p>Conheça os aparelhos disponíveis no catálogo.</p>
              <span>Ver produtos <ArrowRight size={16} /></span>
            </Link>

            <Link to="/assistencia" className="feature-card">
              <Wrench size={32} />
              <h3>Assistência técnica</h3>
              <p>Conheça os serviços e solicite um orçamento.</p>
              <span>Conhecer serviços <ArrowRight size={16} /></span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
