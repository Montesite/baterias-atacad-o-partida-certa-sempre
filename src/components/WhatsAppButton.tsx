import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/5544999652193"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contato via WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-12 h-12 sm:w-14 sm:h-14 bg-whatsapp text-whatsapp-foreground rounded-full flex items-center justify-center shadow-lg hover:brightness-110 transition-all animate-whatsapp-pulse"
    >
      <MessageCircle size={24} className="sm:hidden" />
      <MessageCircle size={28} className="hidden sm:block" />
    </a>
  );
};

export default WhatsAppButton;
