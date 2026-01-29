import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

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

// Simple health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "Backend is running" });
});

// Get all products
app.get("/api/products", (_req, res) => {
  res.json(products);
});

// Get single product
app.get("/api/products/:id", (req, res) => {
  const product = products.find((p) => p.id === req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});

// Create product
app.post("/api/products", (req, res) => {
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
  res.status(201).json(newProduct);
});

// Update product
app.put("/api/products/:id", (req, res) => {
  const index = products.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Product not found" });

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
  res.json(updated);
});

// Delete product
app.delete("/api/products/:id", (req, res) => {
  const index = products.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Product not found" });

  products.splice(index, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Backend server listening on http://localhost:${PORT}`);
});

