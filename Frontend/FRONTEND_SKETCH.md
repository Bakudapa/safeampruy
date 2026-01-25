# Safea Frontend - Detailed Sketch & Component Structure

## 📁 Recommended Frontend Structure

```
Frontend/
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   ├── vite-env.d.ts
│   │
│   ├── components/
│   │   ├── Common/
│   │   │   ├── Navbar.tsx          // Header dengan menu & cart
│   │   │   ├── Footer.tsx          // Footer dengan social links
│   │   │   ├── Button.tsx          // Reusable button (CTA, secondary)
│   │   │   ├── Card.tsx            // Generic card wrapper
│   │   │   ├── Modal.tsx           // Popup modal
│   │   │   ├── LoadingSpinner.tsx  // Loading indicator
│   │   │   └── Toast.tsx           // Alert/notification
│   │   │
│   │   ├── Layout/
│   │   │   ├── SectionWrapper.tsx  // Section container dengan padding
│   │   │   └── Container.tsx       // Max-width container
│   │   │
│   │   ├── Product/
│   │   │   ├── ProductCard.tsx         // Product card dengan add to cart
│   │   │   ├── ProductGrid.tsx         // Grid layout untuk products
│   │   │   ├── ProductDetail.tsx       // Detail page - besar
│   │   │   ├── SizeSelector.tsx        // Full/Mix size picker
│   │   │   └── QuantitySelector.tsx    // +/- quantity
│   │   │
│   │   ├── Cart/
│   │   │   ├── CartSidebar.tsx         // Side cart drawer
│   │   │   ├── CartItem.tsx            // Item dalam cart
│   │   │   └── CartSummary.tsx         // Total & checkout btn
│   │   │
│   │   ├── Order/
│   │   │   ├── OrderForm.tsx           // Customer info form
│   │   │   ├── OrderList.tsx           // List semua orders
│   │   │   ├── OrderCard.tsx           // Order item dalam list
│   │   │   └── OrderStatus.tsx         // Status badge + timeline
│   │   │
│   │   └── Hero/
│   │       ├── HeroSection.tsx         // Landing hero
│   │       └── Testimonial.tsx         // Review cards
│   │
│   ├── pages/
│   │   ├── Home.tsx              // Landing page
│   │   ├── Menu.tsx              // Products listing page
│   │   ├── ProductDetail.tsx     // Single product detail
│   │   ├── Checkout.tsx          // Cart review + order form
│   │   ├── Orders.tsx            // Order history
│   │   ├── Contact.tsx           // Contact form page
│   │   ├── About.tsx             // About company
│   │   └── NotFound.tsx          // 404 page
│   │
│   ├── services/
│   │   ├── api.ts                // API client (axios/fetch)
│   │   ├── productService.ts     // Product API calls
│   │   ├── orderService.ts       // Order API calls
│   │   └── contactService.ts     // Contact API calls
│   │
│   ├── hooks/
│   │   ├── useCart.ts            // Cart state management
│   │   ├── useProducts.ts        // Fetch products
│   │   ├── useOrders.ts          // Fetch orders
│   │   └── useFetch.ts           // Generic fetch hook
│   │
│   ├── context/
│   │   ├── CartContext.tsx       // Cart global state
│   │   └── AuthContext.tsx       // User auth (future)
│   │
│   ├── types/
│   │   ├── index.ts              // All TypeScript interfaces
│   │   └── api.ts                // API response types
│   │
│   ├── data/
│   │   └── mockData.ts           // Mock data untuk testing
│   │
│   ├── assets/
│   │   ├── images/
│   │   │   ├── products/         // Product images
│   │   │   ├── hero/             // Hero images
│   │   │   └── icons/            // SVG icons
│   │   └── images.ts             // Image imports
│   │
│   └── styles/
│       ├── globals.css           // Global styles
│       ├── components.css        // Component styles
│       └── tailwind.config.js    // Tailwind config
│
├── public/
│   ├── favicon.ico
│   └── manifest.json
│
└── package.json
```

---

## 🎨 Detailed Component Specs

### **1. NAVBAR Component**
```tsx
// Props
interface NavbarProps {
  cartCount?: number;
  onCartClick?: () => void;
}

// Render
┌─────────────────────────────────────┐
│ 🥤 SAFEA | HOME MENU ABOUT | 🛒 (2) │ ← Fixed top
└─────────────────────────────────────┘

// Features
✓ Logo clickable (home)
✓ Links: Home, Menu, About, Contact
✓ Cart icon with badge count
✓ Mobile hamburger menu
✓ Sticky on scroll
```

---

### **2. PRODUCT CARD Component**
```tsx
interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price_full: number;
  price_mix: number;
  image_url: string;
  category: string;
  is_available: boolean;
  onAddClick?: (size: 'full' | 'mix') => void;
}

// Render
┌──────────────┐
│   [IMAGE]    │
├──────────────┤
│ Green Detox  │
│ Detoxify..   │ ← Truncated desc
├──────────────┤
│ Full: Rp 60k │
│ Mix:  Rp 50k │
├──────────────┤
│ [+ ADD CART] │ ← Click opens size picker
└──────────────┘

// Features
✓ Hover effect (scale up)
✓ Click shows size selector modal
✓ Show badge if out of stock
```

---

### **3. PRODUCT GRID Component**
```tsx
interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
  onProductClick?: (id: string) => void;
}

// Render
┌─────────────────────────────────────┐
│  [Card1]  [Card2]  [Card3]          │
│  [Card4]  [Card5]  [Card6]          │
│  [Card7]  [Card8]  [Card9]          │
└─────────────────────────────────────┘

// Responsive
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 3-4 columns
```

---

### **4. SIZE SELECTOR Modal**
```tsx
interface SizeSelectorProps {
  productName: string;
  fullPrice: number;
  mixPrice: number;
  onSelect: (size: 'full' | 'mix') => void;
  onClose: () => void;
}

// Render
┌────────────────────────┐
│  Select Size           │
├────────────────────────┤
│                        │
│  [Full Size]           │
│  ┌──────────────────┐ │
│  │ Rp 60.000        │ │
│  │ Standard 250ml   │ │
│  │ [SELECT THIS]    │ │
│  └──────────────────┘ │
│                        │
│  [Mix Size]            │
│  ┌──────────────────┐ │
│  │ Rp 50.000        │ │
│  │ Mix 200ml        │ │
│  │ [SELECT THIS]    │ │
│  └──────────────────┘ │
│                        │
│  [CANCEL]              │
└────────────────────────┘
```

---

### **5. QUANTITY SELECTOR Component**
```tsx
interface QuantitySelectorProps {
  initialQty?: number;
  min?: number;
  max?: number;
  onChange: (qty: number) => void;
}

// Render
┌────────────────┐
│ Qty: [−] 1 [+] │
└────────────────┘

// Features
✓ Min: 1, Max: 99 (atau custom)
✓ Increment/decrement buttons
✓ Direct input field
```

---

### **6. CART SIDEBAR Component**
```tsx
interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  total: number;
  onCheckout: () => void;
}

// Render (Side drawer)
┌──────────────────────┐
│ ✕ YOUR CART          │
├──────────────────────┤
│ Green Detox (Full) ✕ │
│ Qty: 2 × Rp 60k      │
│ Subtotal: Rp 120k    │
├──────────────────────┤
│ Berry Boost (Mix) ✕  │
│ Qty: 1 × Rp 50k      │
│ Subtotal: Rp 50k     │
├──────────────────────┤
│ TOTAL: Rp 170k       │
│ [CHECKOUT]           │
│ [CONTINUE SHOPPING]  │
└──────────────────────┘

// Features
✓ Slide in from right
✓ Remove item button
✓ Update qty on hover
✓ Checkout button
```

---

### **7. PRODUCT DETAIL Page**
```tsx
// URL: /product/:id
// State: Fetch product detail

┌─────────────────────────────────────┐
│ NAVBAR                              │
├─────────────────────────────────────┤
│                                     │
│  ┌──────────────┐  ┌──────────────┐│
│  │              │  │ Green Detox  ││
│  │ [LARGE IMG]  │  │ ⭐ 4.8/5     ││
│  │ Gallery▼     │  │              ││
│  │              │  │ Rp 60.000    ││
│  └──────────────┘  │ (Full Size)  ││
│                    │ Rp 50.000    ││
│                    │ (Mix Size)   ││
│                    │              ││
│                    │ INGREDIENTS  ││
│                    │ • Kale       ││
│                    │ • Spinach    ││
│                    │ • Green Appl ││
│                    │ • Cucumber   ││
│                    │ • Lemon      ││
│                    │              ││
│                    │ BENEFITS     ││
│                    │ Detoxify,    ││
│                    │ Rich in vit. ││
│                    │              ││
│                    │ Size: [Full] [Mix]
│                    │ Qty: [− 1 +] ││
│                    │ [ADD TO CART]││
│                    │ [WISHLIST ♡] ││
│                    └──────────────┘│
│                                     │
├─────────────────────────────────────┤
│ SIMILAR PRODUCTS                    │
│ [Card1] [Card2] [Card3]             │
└─────────────────────────────────────┘
```

---

### **8. CHECKOUT Page**
```tsx
// URL: /checkout

┌─────────────────────────────────────┐
│ NAVBAR                              │
├─────────────────────────────────────┤
│                                     │
│  YOUR ORDER (65%)        SUMMARY(35%)
│  ┌─────────────────┐  ┌───────────┐│
│  │ Green × 2       │  │ Subtotal  ││
│  │ Full - Rp 120k  │  │ Rp 170k   ││
│  │ [Edit] [×]      │  │ Shipping  ││
│  ├─────────────────┤  │ Rp 15k    ││
│  │ Berry × 1       │  │ Discount  ││
│  │ Mix - Rp 50k    │  │ Rp 0      ││
│  │ [Edit] [×]      │  ├───────────┤│
│  └─────────────────┘  │ TOTAL     ││
│                        │ Rp 185k   ││
│  CUSTOMER INFO         │ [PAY NOW] ││
│  Name: [___________]   └───────────┘│
│  Email: [__________]                │
│  Phone: [__________]                │
│  Addr: [____________]               │
│                                     │
│  PAYMENT METHOD                     │
│  ◉ Bank Transfer                    │
│  ○ Credit Card                      │
│  ○ E-wallet (GCash/Alipay)          │
│                                     │
│  [PLACE ORDER]  [BACK TO MENU]      │
│                                     │
└─────────────────────────────────────┘
```

---

### **9. ORDERS PAGE**
```tsx
// URL: /orders

┌─────────────────────────────────────┐
│ NAVBAR                              │
├─────────────────────────────────────┤
│ MY ORDERS (7)                       │
│                                     │
│ FILTER: [All] [Pending] [Shipped]   │
│         [Delivered] [Cancelled]     │
│                                     │
│ ┌───────────────────────────────┐  │
│ │ ORDER #ORD-202601-001        ◎  │
│ │ Date: 25 Jan 2026 14:11       │  │
│ │ Status: [🚚 SHIPPED]          │  │
│ │ Items: 2x Green, 1x Berry     │  │
│ │ Total: Rp 170k                │  │
│ │ [VIEW DETAIL] [TRACK]         │  │
│ └───────────────────────────────┘  │
│                                     │
│ ┌───────────────────────────────┐  │
│ │ ORDER #ORD-202601-002        ◎  │
│ │ Date: 20 Jan 2026 10:45       │  │
│ │ Status: [✓ DELIVERED]         │  │
│ │ Items: 3x Citrus              │  │
│ │ Total: Rp 180k                │  │
│ │ [VIEW DETAIL] [RE-ORDER]      │  │
│ └───────────────────────────────┘  │
│                                     │
│ [LOAD MORE]                         │
│                                     │
└─────────────────────────────────────┘
```

---

### **10. CONTACT PAGE**
```tsx
// URL: /contact

┌─────────────────────────────────────┐
│ NAVBAR                              │
├─────────────────────────────────────┤
│                                     │
│  CONTACT US                         │
│                                     │
│  ┌──────────────────────────────┐  │
│  │ Message (required)           │  │
│  │ [                           ]  │
│  │ [                           ]  │
│  │ [________________]           │  │
│  └──────────────────────────────┘  │
│                                     │
│  Name (required): [______________]│
│  Email (required):[______________]│
│  Phone:          [______________]│
│  Subject:        [______________]│
│                                     │
│  [SEND MESSAGE]                     │
│                                     │
│  CONTACT INFO                       │
│  📍 Address: Jl. Sukabumi 123       │
│  📞 Phone: +62 812-3456-7890        │
│  📧 Email: hello@safea.id           │
│                                     │
│  FOLLOW US                          │
│  [f] [ig] [tw] [tiktok]             │
│                                     │
└─────────────────────────────────────┘
```

---

## 🧠 State Management (Context/Hooks)

### **CartContext**
```tsx
interface CartItem {
  product_id: string;
  name: string;
  size: 'full' | 'mix';
  quantity: number;
  price: number;
  image_url: string;
}

interface CartContextType {
  items: CartItem[];
  total: number;
  addItem: (item: CartItem) => void;
  removeItem: (product_id: string, size: 'full' | 'mix') => void;
  updateQuantity: (product_id: string, qty: number) => void;
  clearCart: () => void;
}
```

### **useProducts Hook**
```tsx
const useProducts = (category?: string) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch from /api/products
  }, [category]);

  return { products, isLoading, error };
};
```

### **useCart Hook**
```tsx
const useCart = () => {
  const { items, total, addItem, removeItem, updateQuantity } = 
    useContext(CartContext);
  
  return { items, total, addItem, removeItem, updateQuantity };
};
```

---

## 🔗 Page Routing

```tsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

<Router>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/menu" element={<Menu />} />
    <Route path="/product/:id" element={<ProductDetail />} />
    <Route path="/checkout" element={<Checkout />} />
    <Route path="/orders" element={<Orders />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/about" element={<About />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
</Router>
```

---

## 📡 API Service Calls

```tsx
// services/productService.ts
export const productService = {
  getAllProducts: () => fetch('/api/products'),
  getProduct: (id: string) => fetch(`/api/products/${id}`),
  createProduct: (data) => fetch('/api/products', { method: 'POST', body: JSON.stringify(data) }),
  updateProduct: (id, data) => fetch(`/api/products/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProduct: (id) => fetch(`/api/products/${id}`, { method: 'DELETE' }),
};

// services/orderService.ts
export const orderService = {
  getOrders: () => fetch('/api/order'),
  createOrder: (data) => fetch('/api/order', { method: 'POST', body: JSON.stringify(data) }),
};

// services/contactService.ts
export const contactService = {
  sendMessage: (data) => fetch('/api/contact', { method: 'POST', body: JSON.stringify(data) }),
};
```

---

## 🎯 Priority Implementation Order

1. **Phase 1**: Layout & Navigation
   - Navbar, Footer, Router setup
   - Basic pages (Home, Menu, About, Contact)

2. **Phase 2**: Product Display
   - ProductCard, ProductGrid
   - Menu page with filtering
   - ProductDetail page

3. **Phase 3**: Shopping Cart
   - CartContext setup
   - CartSidebar
   - Add to cart functionality

4. **Phase 4**: Checkout & Orders
   - Checkout page form
   - Order creation API call
   - Orders listing page

5. **Phase 5**: Polish
   - Loading states
   - Error handling
   - Responsive design
   - Animations

