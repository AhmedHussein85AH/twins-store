import { ArrowDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const HeroSection = () => {
  const { t, dir } = useLanguage();

  return (
    <section dir={dir} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-pattern">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-rose/10 rounded-full blur-3xl animate-float delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-gold/5 to-transparent rounded-full" />
      </div>

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--gold) / 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(var(--gold) / 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      {/* Content */}
      <div className="container relative z-10 text-center px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/30 text-gold animate-fade-in-up">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">{t("favoriteStore")}</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in-up delay-100">
            <span className="text-foreground">{t("discover")}</span>
            <br />
            <span className="gradient-text">{t("exceptionalProducts")}</span>
            <br />
            <span className="text-foreground">{t("specialPrices")}</span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-200">
            {t("heroDesc")}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
            <Button variant="hero" size="xl" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>
              {t("browseProducts")}
            </Button>
            <Button variant="outline" size="xl" onClick={() => document.getElementById('offers')?.scrollIntoView({ behavior: 'smooth' })}>
              {t("exclusiveOffers")}
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-12 animate-fade-in-up delay-400">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text">+500</div>
              <div className="text-muted-foreground text-sm mt-1">{t("availableProducts")}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text-rose">+1000</div>
              <div className="text-muted-foreground text-sm mt-1">{t("happyCustomers")}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text">24/7</div>
              <div className="text-muted-foreground text-sm mt-1">{t("continuousSupport")}</div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-gold" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
