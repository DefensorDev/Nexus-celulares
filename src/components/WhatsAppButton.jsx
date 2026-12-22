
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const number = "5519996231898"; // Confirmar com a loja.

  const message = encodeURIComponent(
    "Olá! Gostaria de conhecer os produtos e serviços da LM Celulares."
  );

  return (
    <a
      href={`https://wa.me/${number}?text=${message}`}
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar pelo WhatsApp"
    >
      <MessageCircle size={25} />
    </a>
  );
}
