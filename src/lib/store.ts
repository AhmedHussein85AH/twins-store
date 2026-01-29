// Store configuration
export const STORE_CONFIG = {
  name: "التوأم ستور",
  nameEn: "Twin Store",
  whatsappNumber: "201552119251",
  email: "AhmedHusseinElsayed@outlook.com",
  currency: "EGP",
  currencySymbol: "ج.م",
};

// Product interface
export interface Product {
  id: string;
  name: string;
  nameEn?: string;
  price: number;
  originalPrice?: number;
  image: string;
  video?: string;
  discount?: number;
  isNew?: boolean;
  category: string;
  categoryEn?: string;
  description?: string;
  descriptionEn?: string;
  images?: string[];
}

// Offer interface
export interface Offer {
  id: string;
  title: string;
  titleEn?: string;
  description: string;
  descriptionEn?: string;
  discount: number;
  bgColor: string;
  icon: string;
}

// Default products
const defaultProducts: Product[] = [
  {
    id: "1",
    name: "ساعة فاخرة ذهبية كلاسيكية",
    nameEn: "Classic Golden Luxury Watch",
    price: 899,
    originalPrice: 1299,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
    discount: 30,
    isNew: true,
    category: "ساعات",
    categoryEn: "Watches",
    description: "ساعة فاخرة بتصميم كلاسيكي أنيق مع إطار ذهبي",
    descriptionEn: "Luxury watch with elegant classic design and gold frame",
  },
  {
    id: "2",
    name: "سماعات بلوتوث لاسلكية",
    nameEn: "Wireless Bluetooth Headphones",
    price: 349,
    originalPrice: 499,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
    discount: 30,
    category: "إلكترونيات",
    categoryEn: "Electronics",
    description: "سماعات لاسلكية بجودة صوت عالية وعمر بطارية طويل",
    descriptionEn: "Wireless headphones with high sound quality and long battery life",
  },
  {
    id: "3",
    name: "نظارات شمسية أنيقة",
    nameEn: "Stylish Sunglasses",
    price: 199,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop",
    isNew: true,
    category: "إكسسوارات",
    categoryEn: "Accessories",
    description: "نظارات شمسية عصرية بتصميم أنيق وحماية من الأشعة فوق البنفسجية",
    descriptionEn: "Modern sunglasses with stylish design and UV protection",
  },
  {
    id: "4",
    name: "حقيبة جلدية فاخرة",
    nameEn: "Luxury Leather Bag",
    price: 649,
    originalPrice: 899,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop",
    discount: 28,
    category: "إكسسوارات",
    categoryEn: "Accessories",
    description: "حقيبة جلد طبيعي بتصميم عصري ومساحة داخلية واسعة",
    descriptionEn: "Genuine leather bag with modern design and spacious interior",
  },
  {
    id: "5",
    name: "عطر فاخر للرجال",
    nameEn: "Luxury Men's Perfume",
    price: 459,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500&h=500&fit=crop",
    isNew: true,
    category: "عطور",
    categoryEn: "Perfumes",
    description: "عطر رجالي فاخر برائحة عصرية تدوم طويلاً",
    descriptionEn: "Luxury men's perfume with modern long-lasting scent",
  },
  {
    id: "6",
    name: "ساعة ذكية رياضية",
    nameEn: "Smart Sports Watch",
    price: 799,
    originalPrice: 999,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&h=500&fit=crop",
    discount: 20,
    category: "ساعات",
    categoryEn: "Watches",
    description: "ساعة ذكية مع تتبع اللياقة البدنية ومقاومة للماء",
    descriptionEn: "Smart watch with fitness tracking and water resistance",
  },
];

// Default offers
const defaultOffers: Offer[] = [
  {
    id: "1",
    title: "خصم 50%",
    titleEn: "50% Off",
    description: "على جميع الساعات الفاخرة",
    descriptionEn: "On all luxury watches",
    discount: 50,
    bgColor: "from-gold/20 to-gold/5",
    icon: "Watch",
  },
  {
    id: "2",
    title: "اشترِ 2 واحصل على 1 مجاناً",
    titleEn: "Buy 2 Get 1 Free",
    description: "على الإكسسوارات المختارة",
    descriptionEn: "On selected accessories",
    discount: 33,
    bgColor: "from-rose/20 to-rose/5",
    icon: "Gift",
  },
  {
    id: "3",
    title: "شحن مجاني",
    titleEn: "Free Shipping",
    description: "للطلبات فوق 500 ج.م",
    descriptionEn: "For orders above 500 EGP",
    discount: 0,
    bgColor: "from-emerald-500/20 to-emerald-500/5",
    icon: "Truck",
  },
];

// Local storage keys
const PRODUCTS_KEY = "twin_store_products";
const OFFERS_KEY = "twin_store_offers";

// Get products from localStorage
export const getProducts = (): Product[] => {
  const stored = localStorage.getItem(PRODUCTS_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(defaultProducts));
  return defaultProducts;
};

// Save products to localStorage
export const saveProducts = (products: Product[]) => {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
};

// Get offers from localStorage
export const getOffers = (): Offer[] => {
  const stored = localStorage.getItem(OFFERS_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  localStorage.setItem(OFFERS_KEY, JSON.stringify(defaultOffers));
  return defaultOffers;
};

// Save offers to localStorage
export const saveOffers = (offers: Offer[]) => {
  localStorage.setItem(OFFERS_KEY, JSON.stringify(offers));
};

// Generate unique ID
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Get categories
export const getCategories = (
  language: "ar" | "en" = "ar",
  productsInput?: Product[]
): string[] => {
  const products = productsInput ?? getProducts();
  const categories = new Set<string>();
  products.forEach((p) => {
    categories.add(language === "ar" ? p.category : (p.categoryEn || p.category));
  });
  return [language === "ar" ? "الكل" : "All", ...Array.from(categories)];
};
