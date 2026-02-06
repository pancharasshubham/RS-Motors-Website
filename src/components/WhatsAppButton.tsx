import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const openWhatsApp = () => {
    const message = encodeURIComponent("Hi! I'm interested in booking a Vespa test ride at RS Motor's Kamshet.");
    window.open(`https://wa.me/917028553371?text=${message}`, '_blank');
  };

  return (
    <button
      onClick={openWhatsApp}
      className="floating-whatsapp"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={28} />
    </button>
  );
};

export default WhatsAppButton;
