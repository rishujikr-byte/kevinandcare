
export enum AdminRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  INVENTORY_MANAGER = 'INVENTORY_MANAGER',
  CONTENT_MANAGER = 'CONTENT_MANAGER'
}

export enum OrderStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED'
}

export enum PaymentMethod {
  COD = 'COD',
  UPI = 'UPI'
}

export interface CustomPage {
  id: string;
  title: string;
  slug: string;
  content: string;
  isActive: boolean;
}

export interface Category {
  id: string;
  name: string;
  parentId: string | null;
  isActive: boolean;
  imageUrl?: string; // Explicit category thumbnail
}

export interface Product {
  id: string;
  name: string;
  shortDescription: string; // Brief summary
  description: string; // Full detailed info
  price: number;
  sku: string;
  categoryId: string;
  subCategoryId?: string;
  prescriptionRequired: boolean;
  imageUrls: string[]; // Support for multiple images
  isActive: boolean;
  stock: number;
  lowStockThreshold: number;
  sizes: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
  paymentMethod: PaymentMethod;
  upiTransactionId?: string;
  prescriptionUrl?: string;
  customerDetails?: {
    name: string;
    email: string;
    address: string;
  };
}

export interface User {
  id: string;
  email: string;
  role: 'customer' | AdminRole;
  name: string;
}

export interface HomeContent {
  // Branding
  logoUrl?: string;
  logoText: string;

  // Home Page
  heroTitle: string;
  heroSubtitle: string;
  heroImageUrl: string;
  ctaText: string;
  bestSellerIds: string[];
  newArrivalIds: string[];
  
  // Explore Collections Text
  exploreTitle: string;
  exploreSubtitle: string;
  
  // Best Sellers Text
  bestSellersTitle: string;
  bestSellersSubtitle: string;

  // Shop Page
  shopTitle: string;
  shopSubtitle: string;
  // Story Page
  storyTitle: string;
  storyBody: string;
  storyImageUrl: string;
  // Connect Page
  connectTitle: string;
  connectBody: string;
  connectPhone: string;
  connectEmail: string;

  // Payment
  upiQrUrl: string; // Editable UPI QR Code

  // Dynamic Pages
  customPages: CustomPage[];
}
