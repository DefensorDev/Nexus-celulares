
import { Link } from "react-router-dom";
import { Smartphone, MapPin, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div>
          <Link to="/" className="logo">
            <Smartphone size={23} />
            <span>LM<span className="accent">.</span> CELULARES</span>
          </Link>
          <p>Tecnologia, produtos e assistência.</p>
        </div>

        <div className="footer-links">
          <Link to="/produtos">Produtos</Link>
          <Link to="/assistencia">Assistência</Link>
          <Link to="/sobre">Sobre</Link>
          <Link to="/contato">Contato</Link>
        </div>

        <div className="footer-contact">
          <p><MapPin size={16} /> Piracicaba - SP</p>
          <p><MessageCircle size={16} /> Atendimento pelo WhatsApp</p>
        </div>
      </div>

      <div className="container copyright">
        © {new Date().getFullYear()} LM Celulares. Demonstração não oficial.
      </div>
    </footer>
  );
}
