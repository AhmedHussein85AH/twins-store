import type { VercelRequest, VercelResponse } from '@vercel/node';

// Types (keep in sync with frontend Product where possible)
interface Product {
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

// In-memory products store (reset on server restart)
let products: Product[] = [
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
    descriptionEn: "Luxury watch with elegant classic design and gold frame"
  }
];

export default function handler(req: VercelRequest, res: VercelResponse) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { method } = req;

  switch (method) {
    case 'GET':
      return res.status(200).json(products);

    case 'POST':
      const data = req.body as Partial<Product>;

      if (!data.name || !data.price || !data.image) {
        return res.status(400).json({ message: "name, price and image are required" });
      }

      const id = data.id || Date.now().toString(36);

      const newProduct: Product = {
        id,
        name: data.name,
        nameEn: data.nameEn,
        price: Number(data.price),
        originalPrice: data.originalPrice ? Number(data.originalPrice) : undefined,
        image: data.image,
        video: data.video,
        discount: data.discount,
        isNew: data.isNew,
        category: data.category || "",
        categoryEn: data.categoryEn,
        description: data.description,
        descriptionEn: data.descriptionEn,
        images: data.images
      };

      products.push(newProduct);
      return res.status(201).json(newProduct);

    default:
      res.setHeader('Allow', ['GET', 'POST']);
      return res.status(405).end(`Method ${method} Not Allowed`);
  }
}