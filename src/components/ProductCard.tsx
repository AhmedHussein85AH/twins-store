import { MessageCircle, Play, Heart, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { STORE_CONFIG, Product } from "@/lib/store";
import { Link } from "react-router-dom";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const { t, language } = useLanguage();

  const handleWhatsAppClick = () => {
    const productName = language === "ar" ? product.name : (product.nameEn || product.name);
    const message = encodeURIComponent(
      language === "ar" 
        ? `مرحباً! أرغب في الاستفسار عن المنتج: ${productName}\nالسعر: ${product.price} ${t("currency")}`
        : `Hello! I'm interested in: ${productName}\nPrice: ${product.price} ${STORE_CONFIG.currency}`
    );
    window.open(`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${message}`, "_blank");
  };

  const displayName = language === "ar" ? product.name : (product.nameEn || product.name);

  return (
    <div className="group relative bg-card rounded-2xl overflow-hidden card-hover border border-border/50">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden">
        {showVideo && product.video ? (
          <video
            src={product.video}
            autoPlay
            loop
            muted
            className="w-full h-full object-cover"
          />
        ) : (
          <img
            src={product.image}
            alt={displayName}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badges */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {product.discount && (
            <Badge className="bg-rose text-white border-0 px-3 py-1 text-sm font-bold animate-pulse-scale">
              {t("discount")} {product.discount}%
            </Badge>
          )}
          {product.isNew && (
            <Badge className="bg-gold text-background border-0 px-3 py-1 text-sm font-bold">
              {t("new")}
            </Badge>
          )}
        </div>

        {/* Like Button */}
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="absolute top-3 left-3 p-2 rounded-full bg-background/80 backdrop-blur-sm transition-all duration-300 hover:scale-110"
        >
          <Heart
            className={`w-5 h-5 transition-colors duration-300 ${
              isLiked ? "fill-rose text-rose" : "text-muted-foreground"
            }`}
          />
        </button>

        {/* Video Play Button */}
        {product.video && (
          <button
            onClick={() => setShowVideo(!showVideo)}
            className="absolute bottom-3 left-3 p-3 rounded-full bg-primary/90 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-primary"
          >
            <Play className="w-5 h-5 text-primary-foreground fill-current" />
          </button>
        )}

        {/* View Details Button */}
        <Link
          to={`/product/${product.id}`}
          className="absolute bottom-3 right-3 p-3 rounded-full bg-gold/90 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-gold opacity-0 group-hover:opacity-100"
        >
          <Eye className="w-5 h-5 text-background" />
        </Link>
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        <Link to={`/product/${product.id}`}>
          <h3 className="text-lg font-bold text-foreground line-clamp-2 group-hover:text-gold transition-colors duration-300">
            {displayName}
          </h3>
        </Link>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold gradient-text">
              {product.price} {t("currency")}
            </span>
            {product.originalPrice && (
              <span className="text-muted-foreground line-through text-sm">
                {product.originalPrice} {t("currency")}
              </span>
            )}
          </div>
        </div>

        <Button
          variant="whatsapp"
          className="w-full"
          onClick={handleWhatsAppClick}
        >
          <MessageCircle className="w-5 h-5" />
          {t("orderViaWhatsapp")}
        </Button>
      </div>

      {/* Shine Effect */}
      <div className="shine absolute inset-0 pointer-events-none" />
    </div>
  );
};

export default ProductCard;
