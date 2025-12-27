
import { Product, Category, Order, User, AdminRole, HomeContent, PaymentMethod, CustomPage } from './types';

const INITIAL_CATEGORIES: Category[] = [
  { id: '1', name: 'Superfoods & Nutrition', parentId: null, isActive: true, imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=400&auto=format&fit=crop' },
  { id: '2', name: 'Vitamins & Supplements', parentId: null, isActive: true, imageUrl: 'https://images.unsplash.com/photo-1584017945516-30751f77a81b?q=80&w=400&auto=format&fit=crop' },
  { id: '3', name: 'Natural Skincare', parentId: null, isActive: true, imageUrl: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=400&auto=format&fit=crop' },
  { id: '4', name: 'Fitness & Recovery', parentId: null, isActive: true, imageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=400&auto=format&fit=crop' },
];

const DEFAULT_SITE_CONTENT: HomeContent = {
  logoText: "Kevin&Care",
  logoUrl: "",
  heroTitle: "Pure Living.\nRedefined.",
  heroSubtitle: "Experience the synergy of ancient wisdom and modern clinical wellness through our handpicked collection.",
  heroImageUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2000&auto=format&fit=crop",
  ctaText: "Explore Essentials",
  bestSellerIds: ['p1', 'p2'],
  newArrivalIds: ['p3', 'p4'],
  
  exploreTitle: "Explore Collections",
  exploreSubtitle: "Curated by health experts for every facet of your life.",
  
  bestSellersTitle: "Community Favorites",
  bestSellersSubtitle: "Highly effective wellness essentials, tested and loved by thousands.",

  shopTitle: "Wellness Library",
  shopSubtitle: "Discover our full catalog of clinical-grade holistic solutions.",
  storyTitle: "Our Wellness Philosophy",
  storyBody: "Founded in 2025, Kevin&Care was born from a simple realization: the path to longevity shouldn't be complicated by synthetic shortcuts. We bridge the gap between ancient botanical wisdom and modern laboratory precision.\n\nEvery item in our collection undergoes a rigorous 5-step purity verification process before it reaches your hands.",
  storyImageUrl: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1200&auto=format&fit=crop",
  connectTitle: "Digital Wellness Concierge",
  connectBody: "Our certified health coaches and product specialists are standing by to guide your journey to optimal living.",
  connectPhone: "1-800-WELL-PRO",
  connectEmail: "care@kevinandcare.com",
  upiQrUrl: "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=pay?pa=rishujikr@okaxis&pn=KevinAndCare",
  customPages: [
    { id: 'p-1', title: 'Terms of Service', slug: 'terms', content: 'Detailed terms and conditions for using our platform...', isActive: true },
    { id: 'p-2', title: 'Privacy Policy', slug: 'privacy', content: 'We value your privacy. This policy explains how we handle your data...', isActive: true }
  ]
};

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Ceremonial Grade Matcha',
    shortDescription: 'Stone-ground 100% Organic Matcha from Uji, Japan.',
    description: 'Our Ceremonial Grade Matcha is meticulously stone-ground from the finest tencha leaves in Uji, Japan. High in L-theanine and antioxidants, it provides a sustained energy boost without the jitters. Perfect for traditional tea preparation or modern wellness rituals.',
    price: 2499.00,
    sku: 'KC-MAT-01',
    categoryId: '1',
    prescriptionRequired: false,
    imageUrls: [
      'https://images.unsplash.com/photo-1582733315328-8441992128a1?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1531317505105-0453965b38f8?q=80&w=600&auto=format&fit=crop'
    ],
    isActive: true,
    stock: 45,
    lowStockThreshold: 10,
    sizes: ['50g', '100g', '250g']
  },
  {
    id: 'p2',
    name: 'Daily Probiotic Complex',
    shortDescription: 'Advanced 50 Billion CFU gut health solution.',
    description: 'A comprehensive blend of 12 scientifically-backed probiotic strains designed to support digestive health and immune function. Each capsule is shelf-stable and delayed-release to ensure maximum absorption in the gut where it matters most.',
    price: 1850.00,
    sku: 'KC-PRO-BI',
    categoryId: '2',
    prescriptionRequired: false,
    imageUrls: [
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=600&auto=format&fit=crop'
    ],
    isActive: true,
    stock: 120,
    lowStockThreshold: 20,
    sizes: ['30 Caps', '60 Caps']
  },
  {
    id: 'p3',
    name: 'Ashwagandha Extract',
    shortDescription: 'Premium KSM-66 Adaptogen for stress support.',
    description: 'KSM-66 Ashwagandha is the highest concentration full-spectrum root extract on the market today. It helps reduce stress, anxiety, and cortisol levels while improving memory and cognitive function. Pure, organic, and highly bioavailable.',
    price: 999.00,
    sku: 'KC-ASH-K66',
    categoryId: '2',
    prescriptionRequired: true,
    imageUrls: [
      'https://images.unsplash.com/photo-1611073113063-2615467362a1?q=80&w=600&auto=format&fit=crop'
    ],
    isActive: true,
    stock: 8,
    lowStockThreshold: 15,
    sizes: ['30 Tabs']
  },
  {
    id: 'p4',
    name: 'Eco-Grip Yoga Mat',
    shortDescription: 'Non-toxic natural rubber mat with superior traction.',
    description: 'Engineered for performance and sustainability, our Eco-Grip Yoga Mat is made from biodegradable natural rubber. The open-cell surface provides unmatched traction even during the sweatiest sessions, while the 5mm thickness protects your joints.',
    price: 4500.00,
    sku: 'KC-YOG-MAT',
    categoryId: '4',
    prescriptionRequired: false,
    imageUrls: [
      'https://images.unsplash.com/photo-1592432678886-f3455510884d?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600&auto=format&fit=crop'
    ],
    isActive: true,
    stock: 60,
    lowStockThreshold: 10,
    sizes: ['Standard', 'XL']
  }
];

class MockDatabase {
  private products: Product[] = JSON.parse(localStorage.getItem('kc_products') || JSON.stringify(INITIAL_PRODUCTS));
  private categories: Category[] = JSON.parse(localStorage.getItem('kc_categories') || JSON.stringify(INITIAL_CATEGORIES));
  private orders: Order[] = JSON.parse(localStorage.getItem('kc_orders') || '[]');
  private homeContent: HomeContent = JSON.parse(localStorage.getItem('kc_home') || JSON.stringify(DEFAULT_SITE_CONTENT));

  private save() {
    localStorage.setItem('kc_products', JSON.stringify(this.products));
    localStorage.setItem('kc_categories', JSON.stringify(this.categories));
    localStorage.setItem('kc_orders', JSON.stringify(this.orders));
    localStorage.setItem('kc_home', JSON.stringify(this.homeContent));
  }

  getHomeContent() { return this.homeContent; }
  updateHomeContent(content: HomeContent) {
    this.homeContent = content;
    this.save();
  }

  getCategories() { return this.categories.filter(c => c.isActive); }
  getAllCategories() { return this.categories; }
  addCategory(name: string, imageUrl?: string) {
    const newCat: Category = { 
      id: Math.random().toString(36).substr(2, 9), 
      name, 
      parentId: null, 
      isActive: true,
      imageUrl
    };
    this.categories.push(newCat);
    this.save();
    return newCat;
  }
  deleteCategory(id: string) {
    this.categories = this.categories.filter(c => c.id !== id);
    this.save();
  }
  updateCategory(id: string, updates: Partial<Category>) {
    this.categories = this.categories.map(c => c.id === id ? { ...c, ...updates } : c);
    this.save();
  }

  getProducts(filters?: { categoryId?: string; search?: string; onlyActive?: boolean }) {
    let list = this.products;
    if (filters?.onlyActive) list = list.filter(p => p.isActive);
    if (filters?.categoryId) list = list.filter(p => p.categoryId === filters.categoryId || p.subCategoryId === filters.categoryId);
    if (filters?.search) {
      const s = filters.search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(s) || p.sku.toLowerCase().includes(s));
    }
    return list;
  }
  getProductById(id: string) { return this.products.find(p => p.id === id); }
  upsertProduct(product: Partial<Product>) {
    if (product.id) {
      this.products = this.products.map(p => p.id === product.id ? { ...p, ...product } as Product : p);
    } else {
      const newProd = { 
        ...product, 
        id: Math.random().toString(36).substr(2, 9), 
        isActive: true,
        stock: product.stock || 0,
        lowStockThreshold: product.lowStockThreshold || 5,
        sizes: product.sizes || [],
        imageUrls: product.imageUrls || []
      } as Product;
      this.products.push(newProd);
    }
    this.save();
  }

  updateStock(productId: string, quantity: number) {
    this.products = this.products.map(p => p.id === productId ? { ...p, stock: quantity } : p);
    this.save();
  }

  getOrders() { return this.orders; }
  createOrder(order: Omit<Order, 'id' | 'createdAt'>) {
    const newOrder = {
      ...order,
      id: 'KC-ORD-' + Math.random().toString(36).toUpperCase().substr(2, 6),
      createdAt: new Date().toISOString()
    };
    
    order.items.forEach(item => {
      const p = this.products.find(prod => prod.id === item.id);
      if (p) {
        if (p.stock < item.quantity) throw new Error(`Insufficient stock for ${p.name}`);
        p.stock -= item.quantity;
      }
    });

    this.orders.push(newOrder);
    this.save();
    
    // Simulate Confirmation Email
    console.log(`[EMAIL SIMULATION] Sending confirmation to rishujikr@gmail.com for Order ${newOrder.id}`);
    
    return newOrder;
  }

  login(id: string, pass: string): User | null {
    if (id === 'rishu' && pass === '3909') {
      return { id: 'admin-01', email: 'rishu@kevinandcare.com', name: 'Rishu Admin', role: AdminRole.SUPER_ADMIN };
    }
    return null;
  }
}

export const db = new MockDatabase();
