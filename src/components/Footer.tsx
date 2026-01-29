import { ShoppingBag, MessageCircle, Instagram, Twitter, Facebook, Mail, Phone } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { STORE_CONFIG } from "@/lib/store";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { t, dir } = useLanguage();

  return (
    <footer id="contact" dir={dir} className="bg-card border-t border-border/50 pt-16 pb-8">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold to-gold-light flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-background" />
              </div>
              <span className="text-xl font-bold gradient-text">{STORE_CONFIG.name}</span>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-md">
              {t("footerDesc")}
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-gold hover:text-background transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-gold hover:text-background transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-gold hover:text-background transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={`https://wa.me/${STORE_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-[#25D366] hover:text-white transition-all duration-300"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${STORE_CONFIG.email}`}
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-gold hover:text-background transition-all duration-300"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-foreground mb-4">{t("quickLinks")}</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-gold transition-colors duration-300">
                  {t("home")}
                </Link>
              </li>
              <li>
                <Link to="/#products" className="text-muted-foreground hover:text-gold transition-colors duration-300">
                  {t("products")}
                </Link>
              </li>
              <li>
                <Link to="/#offers" className="text-muted-foreground hover:text-gold transition-colors duration-300">
                  {t("offers")}
                </Link>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-gold transition-colors duration-300">
                  {t("privacyPolicy")}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact - Icons Only */}
          <div>
            <h4 className="text-lg font-bold text-foreground mb-4">{t("contactUs")}</h4>
            <div className="flex items-center gap-4">
              <a
                href={`mailto:${STORE_CONFIG.email}`}
                className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-gold hover:text-background transition-all duration-300"
                aria-label="Email"
                title={STORE_CONFIG.email}
              >
                <Mail className="w-6 h-6" />
              </a>
              <a 
                href={`https://wa.me/${STORE_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-[#25D366] hover:text-white transition-all duration-300"
                aria-label="WhatsApp"
                title="+201552119251"
              >
                <MessageCircle className="w-6 h-6" />
              </a>
              <a
                href="tel:+201552119251"
                className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-gold hover:text-background transition-all duration-300"
                aria-label="Phone"
                title="+201552119251"
              >
                <Phone className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border/50 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © {currentYear} {STORE_CONFIG.name}. {t("allRightsReserved")}.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
