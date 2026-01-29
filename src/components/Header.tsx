import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag, Search, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import { STORE_CONFIG } from "@/lib/store";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t, dir } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === "ar" ? "en" : "ar");
  };

  return (
    <header
      dir={dir}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold to-gold-light flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-background" />
            </div>
            <span className="text-xl font-bold gradient-text">{STORE_CONFIG.name}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-muted-foreground hover:text-gold transition-colors duration-300 font-medium"
            >
              {t("home")}
            </Link>
            <a
              href="#products"
              onClick={(e) => scrollToSection(e, "products")}
              className="text-muted-foreground hover:text-gold transition-colors duration-300 font-medium cursor-pointer"
            >
              {t("products")}
            </a>
            <a
              href="#offers"
              onClick={(e) => scrollToSection(e, "offers")}
              className="text-muted-foreground hover:text-gold transition-colors duration-300 font-medium cursor-pointer"
            >
              {t("offers")}
            </a>
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, "contact")}
              className="text-muted-foreground hover:text-gold transition-colors duration-300 font-medium cursor-pointer"
            >
              {t("contactUs")}
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleLanguage}
              className="hidden md:flex"
              title={language === "ar" ? "Switch to English" : "التبديل للعربية"}
            >
              <Globe className="w-5 h-5" />
            </Button>
            <a href="#products">
              <Button 
                variant="ghost" 
                size="icon" 
                className="hidden md:flex"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
                }}
                title={language === "ar" ? "البحث" : "Search"}
              >
                <Search className="w-5 h-5" />
              </Button>
            </a>
            <Link to="/admin">
              <Button variant="gold" size="sm" className="hidden md:flex">
                {t("adminPanel")}
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border/50 animate-fade-in-up">
            <nav className="flex flex-col gap-4">
              <Link
                to="/"
                className="text-muted-foreground hover:text-gold transition-colors duration-300 font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t("home")}
              </Link>
              <a
                href="#products"
                className="text-muted-foreground hover:text-gold transition-colors duration-300 font-medium py-2 cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  setIsMobileMenuOpen(false);
                  document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {t("products")}
              </a>
              <a
                href="#offers"
                className="text-muted-foreground hover:text-gold transition-colors duration-300 font-medium py-2 cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  setIsMobileMenuOpen(false);
                  document.getElementById("offers")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {t("offers")}
              </a>
              <a
                href="#contact"
                className="text-muted-foreground hover:text-gold transition-colors duration-300 font-medium py-2 cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  setIsMobileMenuOpen(false);
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {t("contactUs")}
              </a>
              <Button
                variant="ghost"
                onClick={toggleLanguage}
                className="justify-start"
              >
                <Globe className="w-5 h-5 me-2" />
                {language === "ar" ? "English" : "العربية"}
              </Button>
              <Link to="/admin">
                <Button variant="gold" className="mt-2 w-full">
                  {t("adminPanel")}
                </Button>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
