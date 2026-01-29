import { Timer, Flame, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Offer {
  id: string;
  title: string;
  description: string;
  discount: number;
  endDate: string;
  bgGradient: string;
  icon: "timer" | "flame" | "gift";
}

const offers: Offer[] = [
  {
    id: "1",
    title: "عرض نهاية الأسبوع",
    description: "خصم على جميع المنتجات المختارة",
    discount: 30,
    endDate: "2025-02-01",
    bgGradient: "from-gold/20 to-gold/5",
    icon: "timer",
  },
  {
    id: "2",
    title: "العرض الساخن",
    description: "منتجات مميزة بأسعار لا تُقاوم",
    discount: 50,
    endDate: "2025-01-30",
    bgGradient: "from-rose/20 to-rose/5",
    icon: "flame",
  },
  {
    id: "3",
    title: "هدية مجانية",
    description: "احصل على هدية مع كل طلب",
    discount: 0,
    endDate: "2025-02-15",
    bgGradient: "from-purple-500/20 to-purple-500/5",
    icon: "gift",
  },
];

const iconMap = {
  timer: Timer,
  flame: Flame,
  gift: Gift,
};

const OffersSection = () => {
  return (
    <section id="offers" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />
      
      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="gradient-text-rose">العروض</span> الحصرية
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            لا تفوت هذه العروض المميزة! عروض محدودة لفترة محدودة
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {offers.map((offer, index) => {
            const Icon = iconMap[offer.icon];
            return (
              <div
                key={offer.id}
                className={`relative rounded-2xl p-6 bg-gradient-to-br ${offer.bgGradient} border border-border/50 card-hover animate-fade-in-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-background/50 backdrop-blur-sm flex items-center justify-center mb-4 pulse-glow">
                  <Icon className="w-7 h-7 text-gold" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {offer.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {offer.description}
                </p>

                {/* Discount Badge */}
                {offer.discount > 0 && (
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose/20 text-rose font-bold mb-4">
                    <span className="text-2xl">{offer.discount}%</span>
                    <span className="text-sm">خصم</span>
                  </div>
                )}

                {/* CTA */}
                <Button variant="gold" className="w-full" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>
                  استفد الآن
                </Button>

                {/* Shine Effect */}
                <div className="shine absolute inset-0 rounded-2xl pointer-events-none" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OffersSection;
