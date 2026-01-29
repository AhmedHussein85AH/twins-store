import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, MessageCircle, Heart, Share2, Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { getProducts, Product, STORE_CONFIG } from "@/lib/store";
import { apiGetProduct } from "@/lib/api";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const ProductDetail = () => {
  const { id } = useParams();
  const { t, language, dir } = useLanguage();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLiked, setIsLiked] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const loadProduct = async () => {
      if (!id) return;
      try {
        const fromApi = await apiGetProduct(id);
        if (fromApi) {
          setProduct(fromApi);
          return;
        }
      } catch {
        // ignore and fall back to local
      }
      const products = getProducts();
      const found = products.find((p) => p.id === id);
      setProduct(found || null);
    };

    loadProduct();
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">{t("noProducts")}</h1>
          <Link to="/">
            <Button variant="gold">{t("backToProducts")}</Button>
          </Link>
        </div>
      </div>
    );
  }

  const displayName = language === "ar" ? product.name : (product.nameEn || product.name);
  const displayDescription = language === "ar" ? product.description : (product.descriptionEn || product.description);
  const displayCategory = language === "ar" ? product.category : (product.categoryEn || product.category);

  const images = product.images?.length ? product.images : [product.image];

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      language === "ar"
        ? `مرحباً! أرغب في طلب المنتج: ${displayName}\nالسعر: ${product.price} ${t("currency")}`
        : `Hello! I want to order: ${displayName}\nPrice: ${product.price} ${STORE_CONFIG.currency}`
    );
    window.open(`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${message}`, "_blank");
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: displayName,
          text: displayDescription,
          url: window.location.href,
        });
      } catch (err) {
        console.log("Share cancelled");
      }
    }
  };

  const BackArrow = dir === "rtl" ? ArrowRight : ArrowLeft;

  return (
    <div className="min-h-screen bg-background" dir={dir}>
      <Header />

      <main className="pt-24 pb-16">
        <div className="container">
          {/* Back Button */}
          <Link to="/#products" className="inline-flex items-center gap-2 text-muted-foreground hover:text-gold transition-colors mb-8">
            <BackArrow className="w-5 h-5" />
            {t("backToProducts")}
          </Link>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Images Section */}
            <div className="space-y-4">
              {/* Main Image/Video */}
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-card border border-border/50">
                {isVideoPlaying && product.video ? (
                  <video
                    src={product.video}
                    autoPlay
                    loop
                    controls
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={images[currentImage]}
                    alt={displayName}
                    className="w-full h-full object-cover"
                  />
                )}

                {/* Badges */}
                <div className="absolute top-4 end-4 flex flex-col gap-2">
                  {product.discount && (
                    <Badge className="bg-rose text-white border-0 px-4 py-2 text-lg font-bold">
                      {t("discount")} {product.discount}%
                    </Badge>
                  )}
                  {product.isNew && (
                    <Badge className="bg-gold text-background border-0 px-4 py-2 text-lg font-bold">
                      {t("new")}
                    </Badge>
                  )}
                </div>

                {/* Video Toggle */}
                {product.video && (
                  <button
                    onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                    className="absolute bottom-4 start-4 p-4 rounded-full bg-gold/90 backdrop-blur-sm text-background hover:bg-gold transition-all duration-300"
                  >
                    {isVideoPlaying ? (
                      <Pause className="w-6 h-6" />
                    ) : (
                      <Play className="w-6 h-6 fill-current" />
                    )}
                  </button>
                )}
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setCurrentImage(idx);
                        setIsVideoPlaying(false);
                      }}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        currentImage === idx ? "border-gold" : "border-border/50"
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details Section */}
            <div className="space-y-6">
              {/* Category */}
              <Badge variant="outline" className="text-gold border-gold">
                {displayCategory}
              </Badge>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                {displayName}
              </h1>

              {/* Price */}
              <div className="flex items-center gap-4">
                <span className="text-4xl font-bold gradient-text">
                  {product.price} {t("currency")}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through">
                    {product.originalPrice} {t("currency")}
                  </span>
                )}
                {product.discount && (
                  <Badge className="bg-rose/20 text-rose border-0">
                    -{product.discount}%
                  </Badge>
                )}
              </div>

              {/* Description */}
              {displayDescription && (
                <div className="py-6 border-y border-border/50">
                  <h3 className="font-semibold text-foreground mb-2">{t("description")}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {displayDescription}
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  variant="whatsapp"
                  size="xl"
                  className="flex-1"
                  onClick={handleWhatsAppClick}
                >
                  <MessageCircle className="w-6 h-6" />
                  {t("orderNow")}
                </Button>

                <Button
                  variant="outline"
                  size="xl"
                  onClick={() => setIsLiked(!isLiked)}
                  className={isLiked ? "text-rose border-rose" : ""}
                >
                  <Heart className={`w-6 h-6 ${isLiked ? "fill-current" : ""}`} />
                </Button>

                <Button variant="outline" size="xl" onClick={handleShare}>
                  <Share2 className="w-6 h-6" />
                </Button>
              </div>

              {/* Store Info */}
              <div className="p-4 bg-card rounded-xl border border-border/50">
                <p className="text-sm text-muted-foreground">
                  {language === "ar" 
                    ? "للطلب والاستفسار، تواصل معنا عبر الواتساب وسنرد عليك في أقرب وقت."
                    : "For orders and inquiries, contact us via WhatsApp and we'll respond shortly."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default ProductDetail;
