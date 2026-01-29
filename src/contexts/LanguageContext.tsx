import { createContext, useContext, useState, ReactNode } from "react";

type Language = "ar" | "en";

interface Translations {
  [key: string]: {
    ar: string;
    en: string;
  };
}

const translations: Translations = {
  // Header
  home: { ar: "الرئيسية", en: "Home" },
  products: { ar: "المنتجات", en: "Products" },
  offers: { ar: "العروض", en: "Offers" },
  contactUs: { ar: "تواصل معنا", en: "Contact Us" },
  adminPanel: { ar: "لوحة التحكم", en: "Admin Panel" },
  
  // Hero
  storeName: { ar: "التوأم ستور", en: "Twin Store" },
  favoriteStore: { ar: "متجرك المفضل للتسوق", en: "Your Favorite Shopping Store" },
  discover: { ar: "اكتشف", en: "Discover" },
  exceptionalProducts: { ar: "منتجات استثنائية", en: "Exceptional Products" },
  specialPrices: { ar: "بأسعار مميزة", en: "At Special Prices" },
  heroDesc: { ar: "تسوق من مجموعة متنوعة من المنتجات عالية الجودة واستمتع بتجربة تسوق فريدة وممتعة", en: "Shop from a variety of high-quality products and enjoy a unique shopping experience" },
  browseProducts: { ar: "تصفح المنتجات", en: "Browse Products" },
  exclusiveOffers: { ar: "العروض الحصرية", en: "Exclusive Offers" },
  availableProducts: { ar: "منتج متوفر", en: "Products Available" },
  happyCustomers: { ar: "عميل سعيد", en: "Happy Customers" },
  continuousSupport: { ar: "دعم متواصل", en: "Continuous Support" },
  
  // Products
  ourProducts: { ar: "منتجاتنا", en: "Our Products" },
  featured: { ar: "المميزة", en: "Featured" },
  discoverProducts: { ar: "اكتشف مجموعة واسعة من المنتجات عالية الجودة", en: "Discover a wide range of high-quality products" },
  all: { ar: "الكل", en: "All" },
  watches: { ar: "ساعات", en: "Watches" },
  accessories: { ar: "إكسسوارات", en: "Accessories" },
  electronics: { ar: "إلكترونيات", en: "Electronics" },
  perfumes: { ar: "عطور", en: "Perfumes" },
  showMore: { ar: "عرض المزيد من المنتجات", en: "Show More Products" },
  searchProducts: { ar: "ابحث عن منتج...", en: "Search for a product..." },
  priceFrom: { ar: "السعر من", en: "Price From" },
  priceTo: { ar: "السعر إلى", en: "Price To" },
  currency: { ar: "ج.م", en: "EGP" },
  discount: { ar: "خصم", en: "Off" },
  new: { ar: "جديد", en: "New" },
  orderViaWhatsapp: { ar: "اطلب عبر واتساب", en: "Order via WhatsApp" },
  viewDetails: { ar: "عرض التفاصيل", en: "View Details" },
  
  // Offers
  specialOffers: { ar: "العروض", en: "Special" },
  exclusive: { ar: "الحصرية", en: "Offers" },
  limitedOffers: { ar: "عروض محدودة الوقت - لا تفوت الفرصة!", en: "Limited time offers - Don't miss out!" },
  
  // Footer
  footerDesc: { ar: "متجرك المفضل للتسوق عبر الإنترنت. نقدم لك أفضل المنتجات بأسعار تنافسية مع خدمة عملاء متميزة.", en: "Your favorite online shopping store. We offer you the best products at competitive prices with excellent customer service." },
  quickLinks: { ar: "روابط سريعة", en: "Quick Links" },
  privacyPolicy: { ar: "سياسة الخصوصية", en: "Privacy Policy" },
  email: { ar: "البريد الإلكتروني", en: "Email" },
  phone: { ar: "الهاتف", en: "Phone" },
  whatsapp: { ar: "واتساب", en: "WhatsApp" },
  allRightsReserved: { ar: "جميع الحقوق محفوظة", en: "All Rights Reserved" },
  
  // Product Details
  productDetails: { ar: "تفاصيل المنتج", en: "Product Details" },
  backToProducts: { ar: "العودة للمنتجات", en: "Back to Products" },
  orderNow: { ar: "اطلب الآن", en: "Order Now" },
  
  // Admin
  adminDashboard: { ar: "لوحة التحكم", en: "Admin Dashboard" },
  addProduct: { ar: "إضافة منتج", en: "Add Product" },
  editProduct: { ar: "تعديل المنتج", en: "Edit Product" },
  deleteProduct: { ar: "حذف المنتج", en: "Delete Product" },
  productName: { ar: "اسم المنتج", en: "Product Name" },
  price: { ar: "السعر", en: "Price" },
  originalPrice: { ar: "السعر الأصلي", en: "Original Price" },
  imageUrl: { ar: "رابط الصورة", en: "Image URL" },
  videoUrl: { ar: "رابط الفيديو", en: "Video URL" },
  category: { ar: "الفئة", en: "Category" },
  isNew: { ar: "منتج جديد", en: "New Product" },
  save: { ar: "حفظ", en: "Save" },
  cancel: { ar: "إلغاء", en: "Cancel" },
  actions: { ar: "الإجراءات", en: "Actions" },
  manageOffers: { ar: "إدارة العروض", en: "Manage Offers" },
  manageProducts: { ar: "إدارة المنتجات", en: "Manage Products" },
  offerTitle: { ar: "عنوان العرض", en: "Offer Title" },
  offerDescription: { ar: "وصف العرض", en: "Offer Description" },
  addOffer: { ar: "إضافة عرض", en: "Add Offer" },
  noProducts: { ar: "لا توجد منتجات", en: "No products found" },
  description: { ar: "الوصف", en: "Description" },
  localStorageNote: { ar: "ملاحظة: البيانات محفوظة محلياً في المتصفح", en: "Note: Data is stored locally in the browser" },
  login: { ar: "تسجيل الدخول", en: "Login" },
  logout: { ar: "تسجيل الخروج", en: "Logout" },
  loginRequired: { ar: "مطلوب تسجيل الدخول", en: "Login Required" },
  invalidCredentials: { ar: "البريد الإلكتروني أو كلمة المرور غير صحيحة", en: "Invalid email or password" },
  backToHome: { ar: "العودة للرئيسية", en: "Back to Home" },
  noCategory: { ar: "بدون فئة", en: "No category" },
  customCategory: { ar: "فئة مخصصة", en: "Custom Category" },
  filters: { ar: "الفلاتر", en: "Filters" },
  clear: { ar: "مسح", en: "Clear" },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: "rtl" | "ltr";
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("language");
    return (saved as Language) || "ar";
  });

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem("language", lang);
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage: handleSetLanguage,
        t,
        dir: language === "ar" ? "rtl" : "ltr",
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
