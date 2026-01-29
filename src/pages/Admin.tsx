import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Plus, Pencil, Trash2, ArrowLeft, ArrowRight, Package, Tag, AlertCircle, LogIn, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  getProducts,
  saveProducts,
  getOffers,
  saveOffers,
  generateId,
  Product,
  Offer,
  STORE_CONFIG,
} from "@/lib/store";
import {
  apiGetProducts,
  apiCreateProduct,
  apiUpdateProduct,
  apiDeleteProduct,
} from "@/lib/api";

// Admin credentials
const ADMIN_USERS = [
  { email: "Ahmed@twins.com", password: "Twins@135$#&" },
  { email: "Mahmoud@twins.com", password: "Twins@135$#&" },
];

const AUTH_KEY = "twin_store_admin_auth";

const defaultCategories = [
  { ar: "ساعات", en: "Watches" },
  { ar: "إكسسوارات", en: "Accessories" },
  { ar: "إلكترونيات", en: "Electronics" },
  { ar: "عطور", en: "Perfumes" },
  { ar: "شيتات اكسيل", en: "Excel Sheets" },
  { ar: "مواقع ويب", en: "Websites" },
  { ar: "أخرى", en: "Other" },
];

const offerIcons = ["Watch", "Gift", "Truck", "Percent", "Tag", "Zap"];

const Admin = () => {
  const { t, language, dir } = useLanguage();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  
  const [products, setProducts] = useState<Product[]>([]);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [isProductDialogOpen, setIsProductDialogOpen] = useState(false);
  const [isOfferDialogOpen, setIsOfferDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingOffer, setEditingOffer] = useState<Offer | null>(null);

  // Product form state
  const [productForm, setProductForm] = useState({
    name: "",
    nameEn: "",
    price: "",
    originalPrice: "",
    image: "",
    video: "",
    category: "",
    categoryEn: "",
    customCategory: "",
    customCategoryEn: "",
    description: "",
    descriptionEn: "",
    isNew: false,
  });

  // Offer form state
  const [offerForm, setOfferForm] = useState({
    title: "",
    titleEn: "",
    description: "",
    descriptionEn: "",
    discount: "",
    bgColor: "from-gold/20 to-gold/5",
    icon: "Tag",
  });

  // Check if already authenticated
  useEffect(() => {
    const authData = localStorage.getItem(AUTH_KEY);
    if (authData) {
      const { email, expiry } = JSON.parse(authData);
      if (new Date().getTime() < expiry) {
        setIsAuthenticated(true);
      } else {
        localStorage.removeItem(AUTH_KEY);
      }
    }
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return;

    const loadData = async () => {
      try {
        const apiProducts = await apiGetProducts();
        setProducts(apiProducts);
        saveProducts(apiProducts);
      } catch {
        setProducts(getProducts());
      }
      setOffers(getOffers());
    };

    loadData();
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = ADMIN_USERS.find(
      (u) => u.email.toLowerCase() === loginEmail.toLowerCase() && u.password === loginPassword
    );
    
    if (user) {
      // Set auth with 24 hour expiry
      const authData = {
        email: user.email,
        expiry: new Date().getTime() + 24 * 60 * 60 * 1000,
      };
      localStorage.setItem(AUTH_KEY, JSON.stringify(authData));
      setIsAuthenticated(true);
      setLoginError("");
    } else {
      setLoginError(language === "ar" ? "البريد الإلكتروني أو كلمة المرور غير صحيحة" : "Invalid email or password");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(AUTH_KEY);
    setIsAuthenticated(false);
    setLoginEmail("");
    setLoginPassword("");
  };

  // Product handlers
  const handleProductSubmit = () => {
    const discount = productForm.originalPrice
      ? Math.round(((Number(productForm.originalPrice) - Number(productForm.price)) / Number(productForm.originalPrice)) * 100)
      : undefined;

    // Use custom category if provided, otherwise use selected category
    const finalCategory = productForm.customCategory || productForm.category || "";
    const finalCategoryEn = productForm.customCategoryEn || productForm.categoryEn || "";

    const newProduct: Product = {
      id: editingProduct?.id || generateId(),
      name: productForm.name,
      nameEn: productForm.nameEn,
      price: Number(productForm.price),
      originalPrice: productForm.originalPrice ? Number(productForm.originalPrice) : undefined,
      image: productForm.image,
      video: productForm.video || undefined,
      category: finalCategory,
      categoryEn: finalCategoryEn,
      description: productForm.description,
      descriptionEn: productForm.descriptionEn,
      isNew: productForm.isNew,
      discount,
    };

    const saveToServer = async () => {
      try {
        let saved: Product;
        if (editingProduct) {
          saved = await apiUpdateProduct(editingProduct.id, newProduct);
        } else {
          saved = await apiCreateProduct(newProduct);
        }

        let updatedProducts: Product[];
        if (editingProduct) {
          updatedProducts = products.map((p) => (p.id === editingProduct.id ? saved : p));
        } else {
          updatedProducts = [...products, saved];
        }

        setProducts(updatedProducts);
        saveProducts(updatedProducts);
        resetProductForm();
        setIsProductDialogOpen(false);
      } catch (error) {
        console.error("Failed to save product", error);
      }
    };

    void saveToServer();
  };

  const handleDeleteProduct = (id: string) => {
    const remove = async () => {
      try {
        await apiDeleteProduct(id);
      } catch (error) {
        console.error("Failed to delete product from API", error);
      }
      const updatedProducts = products.filter((p) => p.id !== id);
      setProducts(updatedProducts);
      saveProducts(updatedProducts);
    };

    void remove();
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    // Check if category is from default list
    const isDefaultCategory = defaultCategories.some(c => c.ar === product.category);
    
    setProductForm({
      name: product.name,
      nameEn: product.nameEn || "",
      price: product.price.toString(),
      originalPrice: product.originalPrice?.toString() || "",
      image: product.image,
      video: product.video || "",
      category: isDefaultCategory ? product.category : "",
      categoryEn: isDefaultCategory ? (product.categoryEn || "") : "",
      customCategory: isDefaultCategory ? "" : product.category,
      customCategoryEn: isDefaultCategory ? "" : (product.categoryEn || ""),
      description: product.description || "",
      descriptionEn: product.descriptionEn || "",
      isNew: product.isNew || false,
    });
    setIsProductDialogOpen(true);
  };

  const resetProductForm = () => {
    setEditingProduct(null);
    setProductForm({
      name: "",
      nameEn: "",
      price: "",
      originalPrice: "",
      image: "",
      video: "",
      category: "",
      categoryEn: "",
      customCategory: "",
      customCategoryEn: "",
      description: "",
      descriptionEn: "",
      isNew: false,
    });
  };

  // Offer handlers
  const handleOfferSubmit = () => {
    const newOffer: Offer = {
      id: editingOffer?.id || generateId(),
      title: offerForm.title,
      titleEn: offerForm.titleEn,
      description: offerForm.description,
      descriptionEn: offerForm.descriptionEn,
      discount: Number(offerForm.discount) || 0,
      bgColor: offerForm.bgColor,
      icon: offerForm.icon,
    };

    let updatedOffers: Offer[];
    if (editingOffer) {
      updatedOffers = offers.map((o) => (o.id === editingOffer.id ? newOffer : o));
    } else {
      updatedOffers = [...offers, newOffer];
    }

    setOffers(updatedOffers);
    saveOffers(updatedOffers);
    resetOfferForm();
    setIsOfferDialogOpen(false);
  };

  const handleDeleteOffer = (id: string) => {
    const updatedOffers = offers.filter((o) => o.id !== id);
    setOffers(updatedOffers);
    saveOffers(updatedOffers);
  };

  const handleEditOffer = (offer: Offer) => {
    setEditingOffer(offer);
    setOfferForm({
      title: offer.title,
      titleEn: offer.titleEn || "",
      description: offer.description,
      descriptionEn: offer.descriptionEn || "",
      discount: offer.discount.toString(),
      bgColor: offer.bgColor,
      icon: offer.icon,
    });
    setIsOfferDialogOpen(true);
  };

  const resetOfferForm = () => {
    setEditingOffer(null);
    setOfferForm({
      title: "",
      titleEn: "",
      description: "",
      descriptionEn: "",
      discount: "",
      bgColor: "from-gold/20 to-gold/5",
      icon: "Tag",
    });
  };

  const BackArrow = dir === "rtl" ? ArrowRight : ArrowLeft;

  // Login Page
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4" dir={dir}>
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center mb-4">
              <LogIn className="w-8 h-8 text-background" />
            </div>
            <CardTitle className="text-2xl gradient-text">
              {language === "ar" ? "تسجيل الدخول" : "Login"}
            </CardTitle>
            <CardDescription>
              {language === "ar" ? "أدخل بيانات الدخول للوصول للوحة التحكم" : "Enter your credentials to access the admin panel"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label>{language === "ar" ? "البريد الإلكتروني" : "Email"}</Label>
                <Input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="email@example.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>{language === "ar" ? "كلمة المرور" : "Password"}</Label>
                <Input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
              </div>
              {loginError && (
                <p className="text-sm text-destructive">{loginError}</p>
              )}
              <Button type="submit" variant="gold" className="w-full">
                {language === "ar" ? "تسجيل الدخول" : "Login"}
              </Button>
              <div className="text-center">
                <Link to="/" className="text-sm text-muted-foreground hover:text-gold transition-colors">
                  {language === "ar" ? "العودة للرئيسية" : "Back to Home"}
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" dir={dir}>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/" className="text-muted-foreground hover:text-gold transition-colors">
                <BackArrow className="w-6 h-6" />
              </Link>
              <h1 className="text-2xl font-bold gradient-text">{t("adminDashboard")}</h1>
            </div>
            <div className="flex items-center gap-4">
              <p className="text-sm text-muted-foreground hidden sm:block">{STORE_CONFIG.name}</p>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 me-2" />
                {language === "ar" ? "تسجيل الخروج" : "Logout"}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container py-8">
        {/* Notice */}
        <div className="mb-6 p-4 bg-gold/10 border border-gold/30 rounded-lg flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
          <p className="text-sm text-muted-foreground">{t("localStorageNote")}</p>
        </div>

        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="products" className="gap-2">
              <Package className="w-4 h-4" />
              {t("manageProducts")}
            </TabsTrigger>
            <TabsTrigger value="offers" className="gap-2">
              <Tag className="w-4 h-4" />
              {t("manageOffers")}
            </TabsTrigger>
          </TabsList>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">{t("products")} ({products.length})</h2>
              <Dialog open={isProductDialogOpen} onOpenChange={(open) => {
                setIsProductDialogOpen(open);
                if (!open) resetProductForm();
              }}>
                <DialogTrigger asChild>
                  <Button variant="gold">
                    <Plus className="w-4 h-4 me-2" />
                    {t("addProduct")}
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{editingProduct ? t("editProduct") : t("addProduct")}</DialogTitle>
                    <DialogDescription>
                      {language === "ar" ? "أدخل بيانات المنتج" : "Enter product details"}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>{t("productName")} (عربي)</Label>
                        <Input
                          value={productForm.name}
                          onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                          placeholder="اسم المنتج"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>{t("productName")} (English)</Label>
                        <Input
                          value={productForm.nameEn}
                          onChange={(e) => setProductForm({ ...productForm, nameEn: e.target.value })}
                          placeholder="Product name"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>{t("price")} ({STORE_CONFIG.currency})</Label>
                        <Input
                          type="number"
                          value={productForm.price}
                          onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                          placeholder="0"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>{t("originalPrice")} ({language === "ar" ? "اختياري" : "Optional"})</Label>
                        <Input
                          type="number"
                          value={productForm.originalPrice}
                          onChange={(e) => setProductForm({ ...productForm, originalPrice: e.target.value })}
                          placeholder="0"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>{t("imageUrl")}</Label>
                      <Input
                        value={productForm.image}
                        onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                        placeholder="https://..."
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>{t("videoUrl")} ({language === "ar" ? "اختياري" : "Optional"})</Label>
                      <Input
                        value={productForm.video}
                        onChange={(e) => setProductForm({ ...productForm, video: e.target.value })}
                        placeholder="https://..."
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>{t("category")} ({language === "ar" ? "اختياري" : "Optional"})</Label>
                        <Select
                          value={productForm.category}
                          onValueChange={(value) => {
                            const cat = defaultCategories.find((c) => c.ar === value);
                            setProductForm({
                              ...productForm,
                              category: value,
                              categoryEn: cat?.en || value,
                              customCategory: "",
                              customCategoryEn: "",
                            });
                          }}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder={language === "ar" ? "اختر فئة" : "Select category"} />
                          </SelectTrigger>
                          <SelectContent>
                            {defaultCategories.map((cat) => (
                              <SelectItem key={cat.ar} value={cat.ar}>
                                {language === "ar" ? cat.ar : cat.en}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex items-center gap-2 pt-8">
                        <Checkbox
                          id="isNew"
                          checked={productForm.isNew}
                          onCheckedChange={(checked) =>
                            setProductForm({ ...productForm, isNew: checked as boolean })
                          }
                        />
                        <Label htmlFor="isNew">{t("isNew")}</Label>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>{language === "ar" ? "فئة مخصصة (عربي)" : "Custom Category (Arabic)"}</Label>
                        <Input
                          value={productForm.customCategory}
                          onChange={(e) => setProductForm({ 
                            ...productForm, 
                            customCategory: e.target.value,
                            category: "",
                            categoryEn: ""
                          })}
                          placeholder={language === "ar" ? "أو أدخل فئة جديدة" : "Or enter a new category"}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>{language === "ar" ? "فئة مخصصة (English)" : "Custom Category (English)"}</Label>
                        <Input
                          value={productForm.customCategoryEn}
                          onChange={(e) => setProductForm({ ...productForm, customCategoryEn: e.target.value })}
                          placeholder={language === "ar" ? "الترجمة الإنجليزية" : "English translation"}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>{t("description")} (عربي)</Label>
                        <Textarea
                          value={productForm.description}
                          onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                          placeholder="وصف المنتج"
                          rows={3}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>{t("description")} (English)</Label>
                        <Textarea
                          value={productForm.descriptionEn}
                          onChange={(e) => setProductForm({ ...productForm, descriptionEn: e.target.value })}
                          placeholder="Product description"
                          rows={3}
                        />
                      </div>
                    </div>
                    <Button onClick={handleProductSubmit} variant="gold" className="w-full">
                      {t("save")}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-4">
              {products.map((product) => (
                <Card key={product.id}>
                  <CardContent className="flex items-center gap-4 p-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-20 h-20 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate">
                        {language === "ar" ? product.name : (product.nameEn || product.name)}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {product.category ? (language === "ar" ? product.category : (product.categoryEn || product.category)) : (language === "ar" ? "بدون فئة" : "No category")}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-lg font-bold text-gold">{product.price} {t("currency")}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            {product.originalPrice} {t("currency")}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="icon" onClick={() => handleEditProduct(product)}>
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button variant="destructive" size="icon" onClick={() => handleDeleteProduct(product.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Offers Tab */}
          <TabsContent value="offers" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">{t("offers")} ({offers.length})</h2>
              <Dialog open={isOfferDialogOpen} onOpenChange={(open) => {
                setIsOfferDialogOpen(open);
                if (!open) resetOfferForm();
              }}>
                <DialogTrigger asChild>
                  <Button variant="gold">
                    <Plus className="w-4 h-4 me-2" />
                    {t("addOffer")}
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{editingOffer ? t("manageOffers") : t("addOffer")}</DialogTitle>
                    <DialogDescription>
                      {language === "ar" ? "أدخل بيانات العرض" : "Enter offer details"}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>{t("offerTitle")} (عربي)</Label>
                        <Input
                          value={offerForm.title}
                          onChange={(e) => setOfferForm({ ...offerForm, title: e.target.value })}
                          placeholder="عنوان العرض"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>{t("offerTitle")} (English)</Label>
                        <Input
                          value={offerForm.titleEn}
                          onChange={(e) => setOfferForm({ ...offerForm, titleEn: e.target.value })}
                          placeholder="Offer title"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>{t("offerDescription")} (عربي)</Label>
                        <Textarea
                          value={offerForm.description}
                          onChange={(e) => setOfferForm({ ...offerForm, description: e.target.value })}
                          placeholder="وصف العرض"
                          rows={2}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>{t("offerDescription")} (English)</Label>
                        <Textarea
                          value={offerForm.descriptionEn}
                          onChange={(e) => setOfferForm({ ...offerForm, descriptionEn: e.target.value })}
                          placeholder="Offer description"
                          rows={2}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>{t("discount")} %</Label>
                        <Input
                          type="number"
                          value={offerForm.discount}
                          onChange={(e) => setOfferForm({ ...offerForm, discount: e.target.value })}
                          placeholder="0"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>{language === "ar" ? "الأيقونة" : "Icon"}</Label>
                        <Select
                          value={offerForm.icon}
                          onValueChange={(value) => setOfferForm({ ...offerForm, icon: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {offerIcons.map((icon) => (
                              <SelectItem key={icon} value={icon}>
                                {icon}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>{language === "ar" ? "لون الخلفية" : "Background Color"}</Label>
                      <Select
                        value={offerForm.bgColor}
                        onValueChange={(value) => setOfferForm({ ...offerForm, bgColor: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="from-gold/20 to-gold/5">{language === "ar" ? "ذهبي" : "Gold"}</SelectItem>
                          <SelectItem value="from-rose/20 to-rose/5">{language === "ar" ? "وردي" : "Rose"}</SelectItem>
                          <SelectItem value="from-emerald-500/20 to-emerald-500/5">{language === "ar" ? "أخضر" : "Green"}</SelectItem>
                          <SelectItem value="from-blue-500/20 to-blue-500/5">{language === "ar" ? "أزرق" : "Blue"}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button onClick={handleOfferSubmit} variant="gold" className="w-full">
                      {t("save")}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-4">
              {offers.map((offer) => (
                <Card key={offer.id} className={`bg-gradient-to-r ${offer.bgColor}`}>
                  <CardContent className="flex items-center justify-between p-4">
                    <div>
                      <h3 className="font-bold text-lg">
                        {language === "ar" ? offer.title : (offer.titleEn || offer.title)}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {language === "ar" ? offer.description : (offer.descriptionEn || offer.description)}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="icon" onClick={() => handleEditOffer(offer)}>
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button variant="destructive" size="icon" onClick={() => handleDeleteOffer(offer.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Admin;