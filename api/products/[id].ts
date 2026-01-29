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

// In-memory products store (same as main products endpoint)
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
  res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { method, query } = req;
  const id = query.id as string;

  switch (method) {
    case 'GET':
      const product = products.find((p) => p.id === id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      return res.status(200).json(product);

    case 'PUT':
      const index = products.findIndex((p) => p.id === id);
      if (index === -1) {
        return res.status(404).json({ message: "Product not found" });
      }

      const data = req.body as Partial<Product>;
      const existing = products[index];

      const updated: Product = {
        ...existing,
        ...data,
        id: existing.id, // never change id
        price: data.price !== undefined ? Number(data.price) : existing.price,
        originalPrice:
          data.originalPrice !== undefined
            ? Number(data.originalPrice)
            : existing.originalPrice
      };

      products[index] = updated;
      return res.status(200).json(updated);

    case 'DELETE':
      const deleteIndex = products.findIndex((p) => p.id === id);
      if (deleteIndex === -1) {
        return res.status(404).json({ message: "Product not found" });
      }

      products.splice(deleteIndex, 1);
      return res.status(204).end();

    default:
      res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
      return res.status(405).end(`Method ${method} Not Allowed`);
  }
}