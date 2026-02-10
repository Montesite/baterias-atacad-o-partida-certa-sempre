import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/5544999652193"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contato via WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-whatsapp text-whatsapp-foreground rounded-full flex items-center justify-center shadow-lg hover:brightness-110 transition-all animate-whatsapp-pulse"
    >
      <MessageCircle size={28} />
    </a>
  );
};

export default WhatsAppButton;
