
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import { 
  ShoppingCart, 
  Search, 
  Menu, 
  X, 
  User as UserIcon, 
  LayoutDashboard, 
  Package, 
  Layers, 
  ClipboardList,
  LogOut,
  ChevronRight,
  ChevronLeft,
  Plus,
  ShieldCheck,
  Leaf,
  Trash2,
  Edit3,
  CreditCard,
  QrCode,
  FilePlus,
  Layout,
  Store,
  BookOpen,
  MessageSquare,
  Settings2,
  Phone,
  Mail,
  HeartPulse,
  Sparkles,
  Star,
  CheckCircle2
} from 'lucide-react';
import { Product, Category, CartItem, AdminRole, User, OrderStatus, HomeContent, PaymentMethod, CustomPage } from './types';
import { db } from './db';

const CURRENCY = "₹";

// --- Components ---

const Navbar = ({ cartCount, user, home }: { cartCount: number, user: User | null, home: HomeContent }) => {
  const [search, setSearch] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/shop?q=${search}`);
    setSearch('');
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white/95 backdrop-blur-xl border-b sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              {home.logoUrl ? (
                <img src={home.logoUrl} alt="Logo" className="h-8 w-auto object-contain" />
              ) : (
                <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">
                  <Leaf className="w-5 h-5" />
                </div>
              )}
              <span className="text-xl font-black text-slate-800 tracking-tight">
                {home.logoText}
              </span>
            </Link>
          </div>

          <div className="hidden lg:flex md:ml-10 space-x-6">
            <Link to="/shop" className="text-slate-500 hover:text-emerald-600 font-bold text-xs uppercase tracking-widest transition-colors">Shop</Link>
            <Link to="/about" className="text-slate-500 hover:text-emerald-600 font-bold text-xs uppercase tracking-widest transition-colors">Story</Link>
            <Link to="/contact" className="text-slate-500 hover:text-emerald-600 font-bold text-xs uppercase tracking-widest transition-colors">Connect</Link>
            {home.customPages.filter(p => p.isActive).map(page => (
              <Link key={page.id} to={`/page/${page.slug}`} className="text-slate-500 hover:text-emerald-600 font-bold text-xs uppercase tracking-widest transition-colors">{page.title}</Link>
            ))}
          </div>

          <div className="hidden md:flex flex-1 max-w-xs mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <input
                type="text"
                placeholder="Search..."
                className="w-full bg-slate-100 border-none rounded-full py-2 pl-10 pr-4 focus:ring-2 focus:ring-emerald-500 transition-all text-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            </form>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-4">
              {user?.role && Object.values(AdminRole).includes(user.role as any) ? (
                <Link to="/admin" className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full hover:bg-emerald-100 transition-all font-bold text-[10px] uppercase tracking-widest">
                  <ShieldCheck className="h-4 w-4" /> Manager
                </Link>
              ) : (
                <Link to="/admin/login" className="text-slate-400 hover:text-emerald-600 transition-colors">
                  <UserIcon className="h-5 w-5" />
                </Link>
              )}
            </div>
            
            <Link to="/cart" className="relative p-2 text-slate-600 hover:text-emerald-600">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 h-4 w-4 bg-emerald-600 text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-white">
                  {cartCount}
                </span>
              )}
            </Link>

            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden p-2 text-slate-600">
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t p-4 space-y-4 animate-in slide-in-from-top duration-300">
          <form onSubmit={handleSearch} className="relative w-full">
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-slate-100 border-none rounded-xl py-2 pl-10 pr-4 text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          </form>
          <div className="flex flex-col space-y-3 font-black text-xs uppercase tracking-widest">
            <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)} className="py-2 border-b">Shop</Link>
            <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="py-2 border-b">Story</Link>
            <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="py-2 border-b">Connect</Link>
            {home.customPages.filter(p => p.isActive).map(page => (
              <Link key={page.id} to={`/page/${page.slug}`} onClick={() => setIsMobileMenuOpen(false)} className="py-2 border-b">{page.title}</Link>
            ))}
            {!user && <Link to="/admin/login" onClick={() => setIsMobileMenuOpen(false)} className="py-2 border-b">Admin Login</Link>}
            {user && <Link to="/admin" onClick={() => setIsMobileMenuOpen(false)} className="py-2 border-b text-emerald-600">Dashboard</Link>}
          </div>
        </div>
      )}
    </nav>
  );
};

// --- Pages ---

const DynamicPage = ({ home }: { home: HomeContent }) => {
  const { slug } = useParams<{ slug: string }>();
  const page = home.customPages.find(p => p.slug === slug);

  if (!page || !page.isActive) return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center">
       <h1 className="text-4xl font-black mb-4 tracking-tighter">404</h1>
       <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">Page Not Found</p>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 space-y-8 animate-in fade-in duration-700">
      <h1 className="text-5xl font-black tracking-tighter leading-none">{page.title}</h1>
      <div className="prose prose-slate prose-lg max-w-none">
        <p className="text-lg text-slate-600 leading-relaxed whitespace-pre-line">
          {page.content}
        </p>
      </div>
    </div>
  );
};

const HomePage = ({ home }: { home: HomeContent }) => {
  const categories = db.getCategories();
  const allProducts = db.getProducts({ onlyActive: true });
  const bestSellers = allProducts.filter(p => home.bestSellerIds.includes(p.id));

  return (
    <div className="space-y-16 pb-16">
      <section className="relative h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={home.heroImageUrl} className="w-full h-full object-cover grayscale-[20%] brightness-[0.7]" alt="Hero" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 w-full text-white">
          <div className="max-w-xl space-y-6">
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[1] animate-in slide-in-from-left duration-700">
              {home.heroTitle}
            </h1>
            <p className="text-lg text-slate-200 font-medium leading-relaxed max-w-lg">
              {home.heroSubtitle}
            </p>
            <div className="pt-4">
              <Link to="/shop" className="px-8 py-4 bg-white text-slate-900 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-emerald-600 hover:text-white transition-all shadow-lg">
                {home.ctaText}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-black tracking-tighter mb-2">{home.exploreTitle}</h2>
        <p className="text-slate-400 font-medium mb-8">{home.exploreSubtitle}</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {categories.map(cat => (
            <Link key={cat.id} to={`/shop?cat=${cat.id}`} className="group block space-y-3">
              <div className="aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 shadow-md">
                <img src={cat.imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={cat.name} />
              </div>
              <h3 className="text-xl font-black text-slate-800 tracking-tight">{cat.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-slate-900 py-20 text-white rounded-2xl mx-4">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-black tracking-tighter mb-2">{home.bestSellersTitle}</h2>
          <p className="text-slate-400 font-medium mb-12">{home.bestSellersSubtitle}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestSellers.map(p => (
              <ProductCard key={p.id} product={p} light={true} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const ProductCard = ({ product, light = false }: { product: Product, light?: boolean }) => {
  return (
    <Link to={`/product/${product.id}`} className={`group block ${light ? 'text-white' : 'text-slate-800'}`}>
      <div className="relative aspect-square rounded-xl overflow-hidden mb-4 bg-white shadow-md">
        <img src={product.imageUrls[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      </div>
      <h3 className="font-black text-lg mb-0.5 uppercase tracking-tight truncate">{product.name}</h3>
      <p className="text-xl font-black text-emerald-500">{CURRENCY}{product.price.toLocaleString()}</p>
    </Link>
  );
};

const ShopPage = ({ home }: { home: HomeContent }) => {
  const [params] = useState(new URLSearchParams(window.location.hash.split('?')[1]));
  const [categoryId, setCategoryId] = useState(params.get('cat') || '');
  const [search] = useState(params.get('q') || '');
  
  const categories = db.getCategories();
  const products = db.getProducts({ categoryId: categoryId || undefined, search: search || undefined, onlyActive: true });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col lg:flex-row gap-12 animate-in fade-in duration-500">
      <div className="lg:w-60 space-y-8">
        <div>
          <h3 className="text-[10px] font-black uppercase tracking-widest mb-4 text-slate-400">Collections</h3>
          <div className="flex lg:flex-col overflow-x-auto gap-2 pb-2">
            <button onClick={() => setCategoryId('')} className={`whitespace-nowrap text-left px-4 py-2 rounded-lg text-xs font-black uppercase transition-all ${!categoryId ? 'bg-emerald-600 text-white' : 'hover:bg-slate-100'}`}>All Items</button>
            {categories.map(cat => (
              <button key={cat.id} onClick={() => setCategoryId(cat.id)} className={`whitespace-nowrap text-left px-4 py-2 rounded-lg text-xs font-black uppercase transition-all ${categoryId === cat.id ? 'bg-emerald-600 text-white' : 'hover:bg-slate-100'}`}>{cat.name}</button>
            ))}
          </div>
        </div>
      </div>
      <div className="flex-1">
        <h1 className="text-4xl font-black tracking-tighter mb-2">{home.shopTitle}</h1>
        <p className="text-slate-400 text-base mb-8">{home.shopSubtitle}</p>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </div>
  );
};

const ProductDetailPage = ({ onAddToCart }: { onAddToCart: (p: Product & { selectedSize?: string }) => void }) => {
  const { id } = useParams<{ id: string }>();
  const product = db.getProductById(id || '');
  const [qty, setQty] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  useEffect(() => { 
    if (product && product.sizes.length > 0) setSelectedSize(product.sizes[0]); 
  }, [product]);

  if (!product) return <div className="p-20 text-center font-black uppercase">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-16 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-4">
          <div className="aspect-square rounded-2xl overflow-hidden shadow-xl bg-white relative">
            <img src={product.imageUrls[activeImgIdx]} className="w-full h-full object-cover" alt={product.name} />
            {product.imageUrls.length > 1 && (
              <>
                <button onClick={() => setActiveImgIdx(prev => (prev - 1 + product.imageUrls.length) % product.imageUrls.length)} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/80 rounded-full shadow-lg">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button onClick={() => setActiveImgIdx(prev => (prev + 1) % product.imageUrls.length)} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/80 rounded-full shadow-lg">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>
          {product.imageUrls.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {product.imageUrls.map((url, idx) => (
                <button key={idx} onClick={() => setActiveImgIdx(idx)} className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${activeImgIdx === idx ? 'border-emerald-600' : 'border-transparent opacity-60'}`}>
                  <img src={url} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center space-y-8">
          <div className="space-y-3">
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter leading-none">{product.name}</h1>
            <p className="text-2xl md:text-3xl font-black text-emerald-600">{CURRENCY}{product.price.toLocaleString()}</p>
          </div>
          
          <div className="space-y-2">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Overview</p>
            <p className="text-base text-slate-500 leading-relaxed font-medium">{product.shortDescription}</p>
          </div>
          
          {product.sizes.length > 0 && (
            <div className="space-y-3">
              <p className="text-[10px] font-black uppercase text-slate-400">Specification</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(s => (
                  <button key={s} onClick={() => setSelectedSize(s)} className={`px-4 py-2 rounded-lg font-black text-[10px] uppercase border transition-all ${selectedSize === s ? 'bg-slate-900 text-white border-slate-900' : 'bg-white hover:border-emerald-500'}`}>{s}</button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-4 pt-4 border-t">
            <div className="flex items-center border rounded-xl px-2">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3 font-black text-lg">-</button>
              <span className="px-4 font-black">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="p-3 font-black text-lg">+</button>
            </div>
            <button onClick={() => onAddToCart({...product, selectedSize, quantity: qty} as any)} className="flex-1 bg-slate-900 text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-emerald-600 transition-all shadow-lg">
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white border rounded-2xl p-8 md:p-12 space-y-6">
        <h2 className="text-2xl font-black tracking-tighter uppercase">Comprehensive Details</h2>
        <div className="prose prose-slate max-none text-slate-600 leading-relaxed font-medium whitespace-pre-line">
          {product.description}
        </div>
      </div>
    </div>
  );
};

const CartPage = ({ cart, updateQty, remove }: { cart: CartItem[], updateQty: (id: string, q: number) => void, remove: (id: string) => void }) => {
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  if (cart.length === 0) return <div className="p-24 text-center space-y-6 animate-in zoom-in duration-500"><ShoppingCart className="w-16 h-16 mx-auto text-slate-200"/><h2 className="text-3xl font-black uppercase tracking-tighter">Your bag is empty</h2><Link to="/shop" className="inline-block bg-emerald-600 text-white px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest">Shop Wellness</Link></div>;
  
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-10 animate-in slide-in-from-bottom-8 duration-500">
      <h1 className="text-4xl font-black tracking-tighter">Shopping Bag</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-4">
          {cart.map(item => (
            <div key={`${item.id}-${item.selectedSize}`} className="bg-white border p-4 rounded-xl flex items-center gap-6 shadow-sm">
              <img src={item.imageUrls[0]} className="w-16 h-16 object-cover rounded-lg" />
              <div className="flex-1">
                <h3 className="font-black text-sm uppercase truncate max-w-[150px] md:max-w-none">{item.name}</h3>
                {item.selectedSize && <p className="text-[9px] font-black uppercase text-emerald-600">{item.selectedSize}</p>}
                <div className="flex items-center gap-3 mt-1">
                  <button onClick={() => updateQty(item.id, item.quantity - 1)} className="text-lg font-black">-</button>
                  <span className="text-xs font-black">{item.quantity}</span>
                  <button onClick={() => updateQty(item.id, item.quantity + 1)} className="text-lg font-black">+</button>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="font-black text-base">{CURRENCY}{(item.price * item.quantity).toLocaleString()}</span>
                <button onClick={() => remove(item.id)} className="text-slate-300 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4"/></button>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-slate-900 text-white p-8 rounded-2xl h-fit">
          <h3 className="text-lg font-black uppercase tracking-widest mb-6 border-b border-white/10 pb-4">Summary</h3>
          <div className="flex justify-between text-2xl font-black mb-8"><span>Total</span><span className="text-emerald-400">{CURRENCY}{subtotal.toLocaleString()}</span></div>
          <Link to="/checkout" className="w-full block text-center bg-emerald-600 text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-emerald-500 transition-all">Checkout</Link>
        </div>
      </div>
    </div>
  );
};

const CheckoutPage = ({ cart, onOrderPlaced, home }: { cart: CartItem[], onOrderPlaced: () => void, home: HomeContent }) => {
  const [details, setDetails] = useState({ name: '', email: '', address: '' });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.COD);
  const [upiId, setUpiId] = useState('');
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const navigate = useNavigate();

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    db.createOrder({ 
      userId: 'u1', 
      items: cart, 
      total: subtotal, 
      status: OrderStatus.PENDING, 
      paymentMethod,
      upiTransactionId: upiId,
      customerDetails: details
    });
    onOrderPlaced();
    alert("Order Confirmed.");
    navigate('/');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 space-y-12 animate-in fade-in duration-500">
      <h1 className="text-5xl font-black tracking-tighter text-center">Checkout</h1>
      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
           <div className="bg-white border p-8 rounded-2xl space-y-6 shadow-sm">
              <h3 className="text-lg font-black uppercase tracking-widest border-b pb-4">Contact & Delivery</h3>
              <div className="space-y-4">
                 <input placeholder="Full Name" required value={details.name} onChange={e => setDetails({...details, name: e.target.value})} className="w-full bg-slate-50 border-none rounded-xl p-3 font-black text-xs uppercase" />
                 <input placeholder="Email Address" type="email" required value={details.email} onChange={e => setDetails({...details, email: e.target.value})} className="w-full bg-slate-50 border-none rounded-xl p-3 font-black text-xs uppercase" />
                 <textarea placeholder="Shipping Address" required value={details.address} onChange={e => setDetails({...details, address: e.target.value})} className="w-full bg-slate-50 border-none rounded-xl p-3 font-black text-xs uppercase h-24" />
              </div>
           </div>

           <div className="bg-white border p-8 rounded-2xl space-y-6 shadow-sm">
              <h3 className="text-lg font-black uppercase tracking-widest border-b pb-4">Payment Method</h3>
              <div className="grid grid-cols-2 gap-4">
                 <button type="button" onClick={() => setPaymentMethod(PaymentMethod.COD)} className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${paymentMethod === PaymentMethod.COD ? 'border-emerald-600 bg-emerald-50 text-emerald-900' : 'border-slate-100 hover:border-slate-200'}`}>
                    <CreditCard className="w-6 h-6" />
                    <span className="font-black text-[10px] uppercase">COD</span>
                 </button>
                 <button type="button" onClick={() => setPaymentMethod(PaymentMethod.UPI)} className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${paymentMethod === PaymentMethod.UPI ? 'border-emerald-600 bg-emerald-50 text-emerald-900' : 'border-slate-100 hover:border-slate-200'}`}>
                    <QrCode className="w-6 h-6" />
                    <span className="font-black text-[10px] uppercase">UPI</span>
                 </button>
              </div>
              {paymentMethod === PaymentMethod.UPI && (
                <div className="p-6 bg-slate-50 rounded-xl space-y-4 text-center border-dashed border-2">
                   <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Scan to Pay</p>
                   <img src={home.upiQrUrl} className="w-32 h-32 mx-auto bg-white p-2 rounded-lg" alt="QR" />
                   <input placeholder="Transaction ID" required value={upiId} onChange={e => setUpiId(e.target.value)} className="w-full bg-white border border-slate-200 rounded-lg p-3 text-xs font-mono text-center" />
                </div>
              )}
           </div>
        </div>
        <div className="bg-slate-900 text-white p-8 rounded-2xl h-fit">
          <h3 className="text-lg font-black uppercase mb-8 border-b border-white/10 pb-4">Order Summary</h3>
          <div className="space-y-4 mb-8">
            {cart.map(item => (
              <div key={`${item.id}-${item.selectedSize}`} className="flex justify-between text-xs text-slate-400 uppercase font-black">
                <span>{item.name} x {item.quantity}</span>
                <span>{CURRENCY}{(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-4xl font-black mb-10"><span>Total</span><span className="text-emerald-400">{CURRENCY}{subtotal.toLocaleString()}</span></div>
          <button type="submit" className="w-full bg-emerald-600 text-white py-5 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-emerald-500 transition-all">Confirm Order</button>
        </div>
      </form>
    </div>
  );
};

// --- Admin Section ---

const AdminLogin = ({ onLogin }: { onLogin: (u: User) => void }) => {
  const [id, setId] = useState('');
  const [pass, setPass] = useState('');
  const navigate = useNavigate();
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = db.login(id, pass);
    if (user) { onLogin(user); navigate('/admin'); }
    else { alert('Invalid Access'); }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-6">
      <div className="w-full max-w-md bg-white rounded-2xl p-10 shadow-2xl animate-in zoom-in duration-500">
        <div className="text-center mb-10"><Leaf className="w-12 h-12 text-emerald-600 mx-auto mb-4"/><h1 className="text-3xl font-black tracking-tighter">Terminal</h1></div>
        <form onSubmit={handleLogin} className="space-y-4">
          <input placeholder="Admin ID" type="text" value={id} onChange={e => setId(e.target.value)} className="w-full bg-slate-50 border-none rounded-xl p-4 font-bold outline-none" required />
          <input placeholder="Pass" type="password" value={pass} onChange={e => setPass(e.target.value)} className="w-full bg-slate-50 border-none rounded-xl p-4 font-bold outline-none" required />
          <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest">Connect</button>
        </form>
      </div>
    </div>
  );
};

const AdminLayout = ({ user, children, onLogout, home }: { user: User | null, children: React.ReactNode, onLogout: () => void, home: HomeContent }) => {
  const navigate = useNavigate();
  if (!user) return <div className="p-20 text-center">Unauthorized. <Link to="/admin/login">Login</Link></div>;
  const links = [
    { name: 'Insights', icon: <LayoutDashboard className="h-4 w-4" />, path: '/admin' },
    { name: 'Site Editor', icon: <Settings2 className="h-4 w-4" />, path: '/admin/homepage' },
    { name: 'Catalog', icon: <Package className="h-4 w-4" />, path: '/admin/products' },
    { name: 'Collections', icon: <Layers className="h-4 w-4" />, path: '/admin/categories' },
    { name: 'Orders', icon: <ClipboardList className="h-4 w-4" />, path: '/admin/orders' },
  ];
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50">
      <aside className="w-full lg:w-64 bg-slate-900 text-slate-400 flex lg:flex-col lg:fixed lg:inset-y-0 z-50">
        <div className="p-6 lg:p-10"><h2 className="text-xl font-black text-white">{home.logoText}</h2></div>
        <nav className="flex lg:flex-col lg:flex-1 px-4 lg:px-6 gap-2 overflow-x-auto lg:overflow-visible">
          {links.map(link => (
            <Link key={link.path} to={link.path} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all whitespace-nowrap ${window.location.hash.endsWith(link.path) ? 'bg-emerald-600 text-white shadow-xl' : 'hover:bg-slate-800'}`}>
              {link.icon} {link.name}
            </Link>
          ))}
          <button onClick={() => { onLogout(); navigate('/admin/login'); }} className="lg:hidden flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 font-black text-[10px] uppercase tracking-widest"><LogOut className="h-4 w-4" /></button>
        </nav>
        <div className="hidden lg:block p-8"><button onClick={() => { onLogout(); navigate('/admin/login'); }} className="w-full flex items-center gap-4 px-6 py-4 rounded-xl text-red-400 font-black text-[10px] uppercase tracking-widest transition-all hover:bg-red-500/10"><LogOut className="h-4 w-4" /> Logout</button></div>
      </aside>
      <main className="flex-1 lg:ml-64 p-6 lg:p-12 animate-in fade-in duration-500">{children}</main>
    </div>
  );
};

const AdminHomePage = ({ onUpdate, home }: { onUpdate: (c: HomeContent) => void, home: HomeContent }) => {
  const [activeTab, setActiveTab] = useState<'branding' | 'home' | 'shop' | 'story' | 'connect' | 'pages' | 'payment'>('branding');
  const [editingPage, setEditingPage] = useState<CustomPage | null>(null);
  const products = db.getProducts();

  const updateHome = (updates: Partial<HomeContent>) => {
    const updated = { ...home, ...updates };
    onUpdate(updated);
  };

  const toggleFeaturedProduct = (field: 'bestSellerIds' | 'newArrivalIds', id: string) => {
    const current = home[field];
    const updated = current.includes(id) ? current.filter(x => x !== id) : [...current, id];
    updateHome({ [field]: updated });
  };

  const deleteCustomPage = (id: string) => {
    if (confirm("Permanently remove this page?")) {
      const updatedPages = home.customPages.filter(p => p.id !== id);
      updateHome({ customPages: updatedPages });
    }
  };

  const addCustomPage = () => {
    const newPage: CustomPage = {
      id: Math.random().toString(36).substr(2, 9),
      title: 'New Page',
      slug: 'new-page-' + Math.random().toString(36).substr(2, 4),
      content: 'Start writing...',
      isActive: true
    };
    updateHome({ customPages: [...home.customPages, newPage] });
  };

  const updateCustomPage = (id: string, updates: Partial<CustomPage>) => {
    const updatedPages = home.customPages.map(p => p.id === id ? { ...p, ...updates } : p);
    updateHome({ customPages: updatedPages });
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-black tracking-tight">Site Engine</h1>
      <div className="flex gap-2 border-b pb-1 overflow-x-auto">
         {['branding', 'home', 'shop', 'story', 'connect', 'pages', 'payment'].map(t => (
           <button key={t} onClick={() => setActiveTab(t as any)} className={`whitespace-nowrap px-4 py-2 text-[10px] font-black uppercase tracking-widest border-b-2 transition-all ${activeTab === t ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-slate-400'}`}>{t}</button>
         ))}
      </div>

      <div className="bg-white border rounded-xl p-6 md:p-8 space-y-8 shadow-sm">
        {activeTab === 'branding' && (
          <div className="space-y-6">
            <div className="space-y-2"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Identity Label</label><input value={home.logoText} onChange={e => updateHome({ logoText: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl p-4 font-black uppercase" /></div>
            <div className="space-y-2"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Logo URL</label><input value={home.logoUrl} onChange={e => updateHome({ logoUrl: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl p-4 font-mono text-xs" /></div>
          </div>
        )}

        {activeTab === 'home' && (
          <div className="space-y-10">
            <div className="space-y-6">
              <h3 className="text-lg font-black uppercase tracking-widest border-b pb-2">Hero Section</h3>
              <div className="space-y-2"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Headline</label><textarea value={home.heroTitle} onChange={e => updateHome({ heroTitle: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl p-4 font-black text-xl h-24" /></div>
              <div className="space-y-2"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Subtitle</label><textarea value={home.heroSubtitle} onChange={e => updateHome({ heroSubtitle: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl p-4 h-24" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Hero Image</label><input value={home.heroImageUrl} onChange={e => updateHome({ heroImageUrl: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl p-4 font-mono text-xs" /></div>
                <div className="space-y-2"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400">CTA Button Text</label><input value={home.ctaText} onChange={e => updateHome({ ctaText: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl p-4 font-black uppercase" /></div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-lg font-black uppercase tracking-widest border-b pb-2">Explore Section</h3>
              <div className="space-y-2"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Explore Title</label><input value={home.exploreTitle} onChange={e => updateHome({ exploreTitle: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl p-4 font-black" /></div>
              <div className="space-y-2"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Explore Subtitle</label><textarea value={home.exploreSubtitle} onChange={e => updateHome({ exploreSubtitle: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl p-4" /></div>
            </div>

            <div className="space-y-6">
              <h3 className="text-lg font-black uppercase tracking-widest border-b pb-2">Best Sellers Display</h3>
              <div className="space-y-2"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Section Title</label><input value={home.bestSellersTitle} onChange={e => updateHome({ bestSellersTitle: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl p-4 font-black" /></div>
              <div className="space-y-2"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Section Subtitle</label><textarea value={home.bestSellersSubtitle} onChange={e => updateHome({ bestSellersSubtitle: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl p-4" /></div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Featured Product Listing</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-60 overflow-y-auto p-4 bg-slate-50 rounded-xl">
                   {products.map(p => (
                     <button key={p.id} onClick={() => toggleFeaturedProduct('bestSellerIds', p.id)} className={`flex items-center gap-3 p-3 rounded-lg border-2 text-left transition-all ${home.bestSellerIds.includes(p.id) ? 'border-emerald-600 bg-white shadow-sm' : 'border-transparent opacity-60'}`}>
                        <img src={p.imageUrls[0]} className="w-8 h-8 rounded-md object-cover" />
                        <span className="text-[10px] font-black uppercase truncate">{p.name}</span>
                     </button>
                   ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'shop' && (
          <div className="space-y-6">
            <div className="space-y-2"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Library Headline</label><input value={home.shopTitle} onChange={e => updateHome({ shopTitle: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl p-4 font-black uppercase" /></div>
            <div className="space-y-2"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Library Subtitle</label><textarea value={home.shopSubtitle} onChange={e => updateHome({ shopSubtitle: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl p-4 h-24" /></div>
          </div>
        )}

        {activeTab === 'story' && (
          <div className="space-y-6">
            <div className="space-y-2"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Story Headline</label><input value={home.storyTitle} onChange={e => updateHome({ storyTitle: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl p-4 font-black uppercase" /></div>
            <div className="space-y-2"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Story Image URL</label><input value={home.storyImageUrl} onChange={e => updateHome({ storyImageUrl: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl p-4 font-mono text-xs" /></div>
            <div className="space-y-2"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Story Body</label><textarea rows={8} value={home.storyBody} onChange={e => updateHome({ storyBody: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl p-4 leading-relaxed text-sm" /></div>
          </div>
        )}

        {activeTab === 'connect' && (
          <div className="space-y-6">
            <div className="space-y-2"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Connect Headline</label><input value={home.connectTitle} onChange={e => updateHome({ connectTitle: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl p-4 font-black uppercase" /></div>
            <div className="space-y-2"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Connect Body</label><textarea rows={4} value={home.connectBody} onChange={e => updateHome({ connectBody: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl p-4 leading-relaxed text-sm" /></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Hotline Phone</label><input value={home.connectPhone} onChange={e => updateHome({ connectPhone: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl p-4 font-black" /></div>
              <div className="space-y-2"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Support Email</label><input value={home.connectEmail} onChange={e => updateHome({ connectEmail: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl p-4 font-black" /></div>
            </div>
          </div>
        )}

        {activeTab === 'payment' && (
          <div className="space-y-6">
            <div className="space-y-2"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400">UPI QR Code URL</label><input value={home.upiQrUrl} onChange={e => updateHome({ upiQrUrl: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl p-4 font-mono text-xs" /></div>
            <div className="p-4 bg-slate-50 rounded-xl inline-block border">
              <img src={home.upiQrUrl} className="w-32 h-32 mx-auto bg-white p-2" alt="QR Preview" />
            </div>
          </div>
        )}

        {activeTab === 'pages' && (
          <div className="space-y-6">
             <div className="flex justify-between items-center"><h3 className="text-lg font-black uppercase tracking-widest">Global Documents</h3><button onClick={addCustomPage} className="bg-emerald-600 text-white px-4 py-2 rounded-xl font-black text-[10px] uppercase shadow-lg">Add Page</button></div>
             <div className="grid grid-cols-1 gap-2">
               {home.customPages.map(page => (
                 <div key={page.id} className="bg-slate-50 p-4 rounded-xl flex items-center justify-between">
                    <div><p className="font-black text-xs uppercase">{page.title}</p><p className="text-[9px] font-mono text-slate-400">/{page.slug}</p></div>
                    <div className="flex gap-2">
                       <button onClick={() => setEditingPage(page)} className="p-2 bg-white rounded-lg text-slate-400 hover:text-emerald-600 shadow-sm"><Edit3 className="w-4 h-4"/></button>
                       <button onClick={() => deleteCustomPage(page.id)} className="p-2 bg-white rounded-lg text-slate-400 hover:text-red-500 shadow-sm"><Trash2 className="w-4 h-4"/></button>
                    </div>
                 </div>
               ))}
             </div>
          </div>
        )}
      </div>

      {editingPage && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xl z-[100] flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl w-full max-w-3xl p-8 space-y-6 shadow-2xl relative">
            <button onClick={() => setEditingPage(null)} className="absolute top-6 right-6 p-2 bg-slate-900 text-white rounded-full"><X className="w-5 h-5"/></button>
            <h3 className="text-2xl font-black uppercase tracking-tighter">Edit Document</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Label</label><input value={editingPage.title} onChange={e => { updateCustomPage(editingPage.id, { title: e.target.value }); setEditingPage({...editingPage, title: e.target.value}); }} className="w-full bg-slate-50 border-none rounded-xl p-3 font-black uppercase text-xs" /></div>
              <div className="space-y-1"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Slug</label><input value={editingPage.slug} onChange={e => { updateCustomPage(editingPage.id, { slug: e.target.value.toLowerCase().replace(/ /g, '-') }); setEditingPage({...editingPage, slug: e.target.value.toLowerCase().replace(/ /g, '-')}); }} className="w-full bg-slate-50 border-none rounded-xl p-3 font-mono text-[10px]" /></div>
            </div>
            <div className="space-y-1"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Body</label><textarea rows={10} value={editingPage.content} onChange={e => { updateCustomPage(editingPage.id, { content: e.target.value }); setEditingPage({...editingPage, content: e.target.value}); }} className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm" /></div>
          </div>
        </div>
      )}
    </div>
  );
};

const AdminProducts = () => {
  const [products, setProducts] = useState(db.getProducts());
  const [editing, setEditing] = useState<Partial<Product> | null>(null);
  const categories = db.getCategories();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) { 
      db.upsertProduct(editing as Product); 
      setProducts(db.getProducts()); 
      setEditing(null); 
    }
  };

  const addImage = () => { const i = editing?.imageUrls || []; setEditing({...editing, imageUrls: [...i, '']}); };
  const updateImage = (idx: number, val: string) => { const i = [...(editing?.imageUrls || [])]; i[idx] = val; setEditing({...editing, imageUrls: i}); };
  const removeImage = (idx: number) => { const i = (editing?.imageUrls || []).filter((_, j) => j !== idx); setEditing({...editing, imageUrls: i}); };

  const addSize = () => { const s = editing?.sizes || []; setEditing({...editing, sizes: [...s, '']}); };
  const updateSize = (idx: number, val: string) => { const s = [...(editing?.sizes || [])]; s[idx] = val; setEditing({...editing, sizes: s}); };
  const removeSize = (idx: number) => { const s = (editing?.sizes || []).filter((_, i) => i !== idx); setEditing({...editing, sizes: s}); };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center"><h1 className="text-3xl font-black tracking-tight">Catalog</h1><button onClick={() => setEditing({ name: '', price: 0, stock: 0, description: '', shortDescription: '', sku: 'KC-', categoryId: categories[0]?.id || '', sizes: [], imageUrls: [''] })} className="bg-slate-900 text-white px-6 py-3 rounded-xl font-black text-[10px] uppercase shadow-lg">New Item</button></header>
      <div className="bg-white border rounded-xl overflow-x-auto shadow-sm">
        <table className="w-full text-left min-w-[600px]">
          <thead className="bg-slate-50 border-b text-[10px] font-black uppercase tracking-widest"><tr><th className="px-6 py-4">Item</th><th className="px-6 py-4">Stock</th><th className="px-6 py-4">Price</th><th className="px-6 py-4 text-right">Edit</th></tr></thead>
          <tbody className="divide-y">
            {products.map(p => (
              <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 flex items-center gap-3"><img src={p.imageUrls?.[0]} className="w-10 h-10 rounded-lg object-cover" /><span className="font-black text-xs uppercase truncate max-w-[150px]">{p.name}</span></td>
                <td className="px-6 py-4 font-black text-xs">{p.stock}</td>
                <td className="px-6 py-4 font-black text-xs">{CURRENCY}{p.price.toLocaleString()}</td>
                <td className="px-6 py-4 text-right"><button onClick={() => setEditing(p)} className="p-2 text-emerald-600"><Edit3 className="w-4 h-4"/></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {editing && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xl z-[100] flex items-center justify-center p-4 animate-in fade-in">
           <div className="bg-white rounded-2xl w-full max-w-4xl p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
              <button onClick={() => setEditing(null)} className="absolute top-6 right-6 p-2 bg-slate-900 text-white rounded-full"><X className="w-5 h-5"/></button>
              <h3 className="text-2xl font-black uppercase">Configuration</h3>
              <form onSubmit={handleSave} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1"><label className="text-[10px] font-black uppercase text-slate-400">Name</label><input value={editing.name} onChange={e => setEditing({...editing, name: e.target.value})} className="w-full bg-slate-50 border-none rounded-xl p-3 text-xs font-black" required /></div>
                  <div className="space-y-1"><label className="text-[10px] font-black uppercase text-slate-400">Collection / Category</label>
                    <select value={editing.categoryId} onChange={e => setEditing({...editing, categoryId: e.target.value})} className="w-full bg-slate-50 border-none rounded-xl p-3 text-xs font-black">
                      {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1"><label className="text-[10px] font-black uppercase text-slate-400">Price</label><input type="number" value={editing.price} onChange={e => setEditing({...editing, price: parseFloat(e.target.value)})} className="w-full bg-slate-50 border-none rounded-xl p-3 text-xs font-black" required /></div>
                  <div className="space-y-1"><label className="text-[10px] font-black uppercase text-slate-400">Stock</label><input type="number" value={editing.stock} onChange={e => setEditing({...editing, stock: parseInt(e.target.value)})} className="w-full bg-slate-50 border-none rounded-xl p-3 text-xs font-black" required /></div>
                </div>
                <div className="space-y-1"><label className="text-[10px] font-black uppercase text-slate-400">Short Description</label><textarea rows={2} value={editing.shortDescription} onChange={e => setEditing({...editing, shortDescription: e.target.value})} className="w-full bg-slate-50 border-none rounded-xl p-3 text-xs font-medium" /></div>
                <div className="space-y-1"><label className="text-[10px] font-black uppercase text-slate-400">Detailed Description (Long)</label><textarea rows={5} value={editing.description} onChange={e => setEditing({...editing, description: e.target.value})} className="w-full bg-slate-50 border-none rounded-xl p-3 text-xs font-medium" /></div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center"><label className="text-[10px] font-black uppercase text-slate-400">Multiple Asset URLs</label><button type="button" onClick={addImage} className="text-[10px] font-black uppercase text-emerald-600">Add Image</button></div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {editing.imageUrls?.map((u, i) => (
                      <div key={i} className="flex gap-2"><input value={u} onChange={e => updateImage(i, e.target.value)} className="flex-1 bg-slate-50 border-none rounded-lg p-2 text-[10px] font-mono" placeholder="URL"/><button type="button" onClick={() => removeImage(i)} className="text-red-400"><X className="w-3 h-3"/></button></div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center"><label className="text-[10px] font-black uppercase text-slate-400">Specifications</label><button type="button" onClick={addSize} className="text-[10px] font-black uppercase text-emerald-600">Add Spec</button></div>
                  <div className="flex flex-wrap gap-2">{editing.sizes?.map((s, i) => (<div key={i} className="flex gap-2 bg-slate-50 rounded-lg px-3 py-1 border"><input value={s} onChange={e => updateSize(i, e.target.value)} className="bg-transparent border-none text-[10px] font-black uppercase w-20 outline-none"/><button type="button" onClick={() => removeSize(i)} className="text-red-400"><X className="w-3 h-3"/></button></div>))}</div>
                </div>
                <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest shadow-lg">Save Asset</button>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

const AdminDashboard = () => {
  const products = db.getProducts();
  const orders = db.getOrders();
  const total = orders.reduce((acc, o) => acc + o.total, 0);
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-black tracking-tight">Insights</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-xl border shadow-sm"><p className="text-slate-400 text-[10px] font-black uppercase mb-1">Total Activation</p><p className="text-3xl font-black">{CURRENCY}{total.toLocaleString()}</p></div>
        <div className="bg-white p-8 rounded-xl border shadow-sm"><p className="text-slate-400 text-[10px] font-black uppercase mb-1">Active SKUs</p><p className="text-3xl font-black">{products.length}</p></div>
        <div className="bg-white p-8 rounded-xl border shadow-sm"><p className="text-slate-400 text-[10px] font-black uppercase mb-1">Orders</p><p className="text-3xl font-black">{orders.length}</p></div>
      </div>
    </div>
  );
};

const AdminCategories = () => {
  const [categories, setCategories] = useState(db.getAllCategories());
  const [editing, setEditing] = useState<Partial<Category> | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      if (editing.id) db.updateCategory(editing.id, editing);
      else db.addCategory(editing.name || '', editing.imageUrl);
      setCategories(db.getAllCategories());
      setEditing(null);
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <h1 className="text-3xl font-black tracking-tight">Collections</h1>
        <button onClick={() => setEditing({ name: '', imageUrl: '', isActive: true })} className="bg-slate-900 text-white px-6 py-3 rounded-xl font-black text-[10px] uppercase shadow-lg">New Collection</button>
      </header>
      <div className="grid grid-cols-1 gap-3">
        {categories.map(cat => (
          <div key={cat.id} className="bg-white border p-4 rounded-xl flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-4">
              <img src={cat.imageUrl} className="w-12 h-12 rounded-lg object-cover" />
              <div>
                <h3 className="font-black text-sm uppercase">{cat.name}</h3>
                <p className={`text-[9px] font-black uppercase ${cat.isActive ? 'text-emerald-600' : 'text-slate-400'}`}>{cat.isActive ? 'Active' : 'Inactive'}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setEditing(cat)} className="p-2 text-emerald-600"><Edit3 className="w-4 h-4"/></button>
              <button onClick={() => { if(confirm('Delete?')) { db.deleteCategory(cat.id); setCategories(db.getAllCategories()); } }} className="p-2 text-red-400"><Trash2 className="w-4 h-4"/></button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xl z-[100] flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl w-full max-w-lg p-8 space-y-6 shadow-2xl relative">
            <button onClick={() => setEditing(null)} className="absolute top-6 right-6 p-2 bg-slate-900 text-white rounded-full"><X className="w-5 h-5"/></button>
            <h3 className="text-2xl font-black uppercase">Collection Config</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-1"><label className="text-[10px] font-black uppercase text-slate-400">Name</label><input value={editing.name} onChange={e => setEditing({...editing, name: e.target.value})} className="w-full bg-slate-50 border-none rounded-xl p-3 text-xs font-black" required /></div>
              <div className="space-y-1"><label className="text-[10px] font-black uppercase text-slate-400">Image URL</label><input value={editing.imageUrl} onChange={e => setEditing({...editing, imageUrl: e.target.value})} className="w-full bg-slate-50 border-none rounded-xl p-3 text-xs font-mono" /></div>
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={editing.isActive} onChange={e => setEditing({...editing, isActive: e.target.checked})} className="w-4 h-4 accent-emerald-600" />
                <label className="text-[10px] font-black uppercase text-slate-400">Active Collection</label>
              </div>
              <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest shadow-lg">Save Collection</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const AdminOrders = () => {
  const orders = db.getOrders();
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-black tracking-tight">Activations</h1>
      <div className="space-y-4">
        {orders.map(order => (
          <div key={order.id} className="bg-white border p-6 rounded-xl shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div><p className="text-[10px] font-black uppercase text-slate-400 mb-1">{order.id}</p><p className="font-black uppercase text-sm">{order.customerDetails?.name}</p></div>
            <div className="text-right">
              <p className="text-2xl font-black text-emerald-600">{CURRENCY}{order.total.toLocaleString()}</p>
              <p className="text-[10px] font-black text-slate-400 uppercase">{order.paymentMethod}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Footer = ({ home }: { home: HomeContent }) => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-12 rounded-t-3xl mt-auto">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2 space-y-6">
           <Link to="/" className="flex items-center gap-2"><span className="text-2xl font-black tracking-tighter">{home.logoText}</span></Link>
           <p className="text-slate-400 text-base max-w-sm font-medium leading-relaxed">Redefining clinical excellence through botanical intelligence.</p>
        </div>
        <div className="space-y-4">
           <h4 className="font-black text-[10px] uppercase tracking-widest text-emerald-500">Links</h4>
           <nav className="flex flex-col gap-3 text-slate-300 font-bold uppercase text-[10px] tracking-widest">
              <Link to="/shop">Shop</Link>
              <Link to="/about">Story</Link>
              {home.customPages.map(p => (<Link key={p.id} to={`/page/${p.slug}`}>{p.title}</Link>))}
           </nav>
        </div>
        <div className="space-y-4">
           <h4 className="font-black text-[10px] uppercase tracking-widest text-emerald-500">Contact</h4>
           <div className="text-slate-300 font-bold uppercase text-[10px] tracking-widest space-y-1"><p>{home.connectPhone}</p><p>{home.connectEmail}</p></div>
        </div>
      </div>
    </footer>
  );
};

// --- App Root ---

const App = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [homeContent, setHomeContent] = useState<HomeContent>(db.getHomeContent());

  const onUpdateHome = (newContent: HomeContent) => {
    db.updateHomeContent(newContent);
    setHomeContent({...newContent});
  };

  const addToCart = (p: Product & { selectedSize?: string, quantity?: number }) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === p.id && item.selectedSize === p.selectedSize);
      if (existing) return prev.map(item => (item.id === p.id && item.selectedSize === p.selectedSize) ? { ...item, quantity: item.quantity + (p.quantity || 1) } : item);
      return [...prev, { ...p, quantity: p.quantity || 1 } as CartItem];
    });
  };

  const updateQty = (id: string, q: number) => {
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity: q } : i).filter(i => i.quantity > 0));
  };

  const remove = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  return (
    <HashRouter>
      <Navbar cartCount={cart.reduce((a, c) => a + c.quantity, 0)} user={user} home={homeContent} />
      <div className="min-h-screen flex flex-col">
        <Routes>
          <Route path="/" element={<HomePage home={homeContent} />} />
          <Route path="/shop" element={<ShopPage home={homeContent} />} />
          <Route path="/product/:id" element={<ProductDetailPage onAddToCart={addToCart} />} />
          <Route path="/cart" element={<CartPage cart={cart} updateQty={updateQty} remove={remove} />} />
          <Route path="/checkout" element={<CheckoutPage cart={cart} onOrderPlaced={() => setCart([])} home={homeContent} />} />
          <Route path="/about" element={<div className="max-w-7xl mx-auto px-4 py-20 animate-in fade-in duration-700"><h1 className="text-6xl font-black tracking-tighter mb-10">{homeContent.storyTitle}</h1><div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"><img src={homeContent.storyImageUrl} className="rounded-2xl shadow-xl"/><p className="text-xl text-slate-600 font-medium leading-relaxed italic">"{homeContent.storyBody}"</p></div></div>} />
          <Route path="/contact" element={<div className="max-w-7xl mx-auto px-4 py-24 text-center animate-in fade-in duration-700"><h1 className="text-6xl font-black tracking-tighter mb-6">{homeContent.connectTitle}</h1><p className="text-xl text-slate-400 mb-16">{homeContent.connectBody}</p><div className="flex flex-col md:flex-row justify-center gap-12"><div className="space-y-2"><Phone className="w-8 h-8 mx-auto text-emerald-600"/><p className="text-xl font-black">{homeContent.connectPhone}</p></div><div className="space-y-2"><Mail className="w-8 h-8 mx-auto text-emerald-600"/><p className="text-xl font-black">{homeContent.connectEmail}</p></div></div></div>} />
          <Route path="/page/:slug" element={<DynamicPage home={homeContent} />} />
          <Route path="/admin/login" element={<AdminLogin onLogin={setUser} />} />
          <Route path="/admin" element={<AdminLayout user={user} onLogout={() => setUser(null)} home={homeContent}><AdminDashboard /></AdminLayout>} />
          <Route path="/admin/homepage" element={<AdminLayout user={user} onLogout={() => setUser(null)} home={homeContent}><AdminHomePage home={homeContent} onUpdate={onUpdateHome} /></AdminLayout>} />
          <Route path="/admin/products" element={<AdminLayout user={user} onLogout={() => setUser(null)} home={homeContent}><AdminProducts /></AdminLayout>} />
          <Route path="/admin/categories" element={<AdminLayout user={user} onLogout={() => setUser(null)} home={homeContent}><AdminCategories /></AdminLayout>} />
          <Route path="/admin/orders" element={<AdminLayout user={user} onLogout={() => setUser(null)} home={homeContent}><AdminOrders /></AdminLayout>} />
        </Routes>
      </div>
      <Footer home={homeContent} />
    </HashRouter>
  );
};

export default App;
