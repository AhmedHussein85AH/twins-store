import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { STORE_CONFIG } from "@/lib/store";

const WhatsAppFloat = () => {
  const { t } = useLanguage();

  return (
    <a
      href={`https://wa.me/${STORE_CONFIG.whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-50 flex items-center gap-3 px-5 py-3 rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white font-bold shadow-lg shadow-[#25D366]/30 transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-[#25D366]/40 animate-float"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="hidden sm:inline">{t("contactUs")}</span>
    </a>
  );
};

export default WhatsAppFloat;
