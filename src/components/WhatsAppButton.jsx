import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <button
      type="button"
      className="whatsapp-float"
      onClick={() => alert("Este é um projeto demonstrativo.")}
      aria-label="Projeto demonstrativo"
    >
      <MessageCircle size={25} />
    </button>
  );
}