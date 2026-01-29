import ProductCard from "./ProductCard";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { getProducts, getCategories, Product, saveProducts } from "@/lib/store";
import { apiGetProducts } from "@/lib/api";

const ProductsSection = () => {
  const { t, language, dir } = useLanguage();
  const [activeCategory, setActiveCategory] = useState(language === "ar" ? "الكل" : "All");
  const [searchQuery, setSearchQuery] = useState("");
  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [displayCount, setDisplayCount] = useState(6);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        // أولاً جرّب تجيب من الـ API (مشترك لكل الناس)
        const apiProducts = await apiGetProducts();
        setProducts(apiProducts);
        saveProducts(apiProducts); // كاش للمتصفح
        setCategories(getCategories(language, apiProducts));
      } catch {
        // لو حصل أي مشكلة، استخدم البيانات المحلية القديمة (للأمان بس)
        const local = getProducts();
        setProducts(local);
        setCategories(getCategories(language, local));
      }
      setActiveCategory(language === "ar" ? "الكل" : "All");
    };

    loadProducts();
  }, [language]);

  // Filter products
  const filteredProducts = products.filter((product) => {
    // Category filter
    const allLabel = language === "ar" ? "الكل" : "All";
    if (activeCategory !== allLabel) {
      const productCategory = language === "ar" ? product.category : (product.categoryEn || product.category);
      if (productCategory !== activeCategory) return false;
    }

    // Search filter
    if (searchQuery) {
      const name = language === "ar" ? product.name : (product.nameEn || product.name);
      if (!name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    }

    // Price filter
    if (priceFrom && product.price < Number(priceFrom)) return false;
    if (priceTo && product.price > Number(priceTo)) return false;

    return true;
  });

  const displayedProducts = filteredProducts.slice(0, displayCount);
  const hasMore = displayCount < filteredProducts.length;

  return (
    <section id="products" dir={dir} className="py-20 relative">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="gradient-text">{t("ourProducts")}</span> {t("featured")}
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            {t("discoverProducts")}
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder={t("searchProducts")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="ps-10"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="sm:w-auto"
            >
              <SlidersHorizontal className="w-5 h-5 me-2" />
              {t("filters")}
            </Button>
          </div>

          {/* Price Filters */}
          {showFilters && (
            <div className="flex flex-col sm:flex-row gap-4 p-4 bg-card rounded-lg border border-border/50 animate-fade-in">
              <div className="flex-1">
                <label className="text-sm text-muted-foreground mb-1 block">{t("priceFrom")}</label>
                <Input
                  type="number"
                  placeholder="0"
                  value={priceFrom}
                  onChange={(e) => setPriceFrom(e.target.value)}
                />
              </div>
              <div className="flex-1">
                <label className="text-sm text-muted-foreground mb-1 block">{t("priceTo")}</label>
                <Input
                  type="number"
                  placeholder="10000"
                  value={priceTo}
                  onChange={(e) => setPriceTo(e.target.value)}
                />
              </div>
              <Button
                variant="ghost"
                onClick={() => {
                  setPriceFrom("");
                  setPriceTo("");
                }}
                className="self-end"
              >
                {t("clear")}
              </Button>
            </div>
          )}
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "gold" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(category)}
              className="rounded-full"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        {displayedProducts.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {displayedProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">{t("noProducts")}</p>
          </div>
        )}

        {/* Load More */}
        {hasMore && (
          <div className="text-center mt-12">
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => setDisplayCount(prev => prev + 6)}
            >
              {t("showMore")}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductsSection;
