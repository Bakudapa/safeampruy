# Safea Cold-Pressed Juice - UI Sketch & Design

## 📊 Data Structure (from API)

### Product Schema
```json
{
  "id": "uuid",
  "name": "Green Detox",
  "description": "Cold-pressed kale, spinach...",
  "price_full": 65000,      // Harga size penuh
  "price_mix": 50000,       // Harga mix size
  "ingredients": ["kale", "spinach", ...],
  "benefits": "Detox, rich in vitamins...",
  "image_url": "https://...",
  "category": "Detox",
  "is_available": true,
  "created_at": "2026-01-25T14:11:10.689Z",
  "updated_at": "2026-01-25T14:11:10.689Z"
}
```

### Order Schema
```json
{
  "id": "uuid",
  "customer_name": "John Doe",
  "customer_email": "john@example.com",
  "customer_phone": "08123456789",
  "total_price": 150000,
  "items": [
    {
      "product_id": "uuid",
      "quantity": 2,
      "size": "full",  // atau "mix"
      "price": 65000
    }
  ],
  "status": "pending",  // pending, confirmed, shipped, delivered
  "created_at": "2026-01-25T14:11:10.689Z"
}
```

---

## 🎨 UI Pages & Wireframes

### **1. HOME PAGE**
```
┌─────────────────────────────────────┐
│  NAVBAR: Logo | Menu | About | Contact │
├─────────────────────────────────────┤
│                                     │
│    HERO SECTION                     │
│  "Fresh Cold-Pressed Juice"         │
│   [Shop Now Button]                 │
│                                     │
├─────────────────────────────────────┤
│  FEATURED PRODUCTS (3 cards)        │
│  ┌─────┐  ┌─────┐  ┌─────┐        │
│  │[IMG]│  │[IMG]│  │[IMG]│        │
│  │Green│  │Berry│  │Citrus         │
│  │60k  │  │68k  │  │60k            │
│  │[+]  │  │[+]  │  │[+]            │
│  └─────┘  └─────┘  └─────┘        │
├─────────────────────────────────────┤
│  TESTIMONIALS SECTION               │
│  [Testimonial cards slider]         │
├─────────────────────────────────────┤
│  FOOTER                             │
└─────────────────────────────────────┘
```

---

### **2. MENU / PRODUCTS PAGE**
```
┌─────────────────────────────────────┐
│  NAVBAR                             │
├─────────────────────────────────────┤
│  FILTER SIDEBAR       PRODUCTS GRID │
│  ┌──────────┐ ┌─────┬─────┬─────┐ │
│  │ Category │ │[IMG]│[IMG]│[IMG]│ │
│  │ ○ All   │ │Juic1│Juic2│Juic3│ │
│  │ ○ Detox │ │ 60k │ 68k │ 60k │ │
│  │ ○ Berry │ │[+]  │[+]  │[+]  │ │
│  │ ○ Citrus│ └─────┴─────┴─────┘ │
│  │          │ ┌─────┬─────┬─────┐ │
│  │ Price   │ │[IMG]│[IMG]│[IMG]│ │
│  │ [$][$]$│ │Juic4│Juic5│Juic6│ │
│  └──────────┘ │ 50k │ 52k │ 47k │ │
│               │[+]  │[+]  │[+]  │ │
│               └─────┴─────┴─────┘ │
└─────────────────────────────────────┘
```

---

### **3. PRODUCT DETAIL PAGE**
```
┌─────────────────────────────────────┐
│  NAVBAR                             │
├─────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐│
│  │              │  │ Green Detox  ││
│  │              │  │              ││
│  │   [LARGE     │  │ Rp 60.000    ││
│  │    IMAGE]    │  │ (Full Size)  ││
│  │              │  │ Rp 50.000    ││
│  │              │  │ (Mix Size)   ││
│  └──────────────┘  │              ││
│                    │ Ingredients: ││
│                    │ • Kale       ││
│                    │ • Spinach    ││
│                    │ • Green Apple││
│                    │ • Cucumber   ││
│                    │ • Lemon      ││
│                    │              ││
│                    │ Benefits:    ││
│                    │ Detox, rich  ││
│                    │ in vitamins  ││
│                    │              ││
│                    │ Size: [Full] [Mix]
│                    │ Qty: [- 1 +]  ││
│                    │ [ADD TO CART] ││
│                    └──────────────┘│
└─────────────────────────────────────┘
```

---

### **4. CART / CHECKOUT PAGE**
```
┌─────────────────────────────────────┐
│  NAVBAR                             │
├─────────────────────────────────────┤
│                                     │
│  YOUR ORDER                         │
│  ┌────────────────────────────────┐│
│  │ Product    │ Size │ Qty │ Price││
│  ├────────────────────────────────┤│
│  │ Green Detox│ Full │ 2   │120k  ││
│  │ Berry Boost│ Mix  │ 1   │ 52k  ││
│  │ Citrus     │ Full │ 1   │ 60k  ││
│  ├────────────────────────────────┤│
│  │ SUBTOTAL:              Rp 232k ││
│  │ SHIPPING:              Rp 15k  ││
│  │ TOTAL:                 Rp 247k ││
│  └────────────────────────────────┘│
│                                     │
│  CUSTOMER INFO                      │
│  Name:   [________________]         │
│  Email:  [________________]         │
│  Phone:  [________________]         │
│  Address:[________________]         │
│                                     │
│  [PLACE ORDER]  [CONTINUE SHOPPING]│
│                                     │
└─────────────────────────────────────┘
```

---

### **5. ORDER TRACKING PAGE**
```
┌─────────────────────────────────────┐
│  NAVBAR                             │
├─────────────────────────────────────┤
│  MY ORDERS                          │
│  ┌────────────────────────────────┐│
│  │ Order #1 (UUID)                ││
│  │ Date: 25 Jan 2026              ││
│  │ Status: [Shipped] ▶            ││
│  │ Items: 2x Green, 1x Berry      ││
│  │ Total: Rp 247k                 ││
│  │ [View Details]                 ││
│  └────────────────────────────────┘│
│  ┌────────────────────────────────┐│
│  │ Order #2 (UUID)                ││
│  │ Date: 20 Jan 2026              ││
│  │ Status: [Delivered] ✓          ││
│  │ Items: 3x Citrus               ││
│  │ Total: Rp 180k                 ││
│  │ [View Details]                 ││
│  └────────────────────────────────┘│
└─────────────────────────────────────┘
```

---

### **6. CONTACT PAGE**
```
┌─────────────────────────────────────┐
│  NAVBAR                             │
├─────────────────────────────────────┤
│  CONTACT US                         │
│                                     │
│  Message:                           │
│  ┌────────────────────────────────┐│
│  │                                ││
│  │ [Text area - multi-line]       ││
│  │                                ││
│  └────────────────────────────────┘│
│                                     │
│  Name:  [_____________]             │
│  Email: [_____________]             │
│  Phone: [_____________]             │
│                                     │
│  [SEND MESSAGE]                     │
│                                     │
│  Socials: [Instagram] [Facebook]   │
│                                     │
└─────────────────────────────────────┘
```

---

## 🎯 Key UI Components

### **Product Card**
```
┌──────────────┐
│   [IMAGE]    │
├──────────────┤
│ Green Detox  │
│ Cold-pressed │
│ kale, spin.. │
├──────────────┤
│ Full: 60k    │
│ Mix:  50k    │
├──────────────┤
│  [ADD TO +]  │
└──────────────┘
```

### **Navbar**
```
┌────────────────────────────────────┐
│ 🥤 SAFEA | HOME | MENU | ABOUT | CONTACT | 🛒(2) │
└────────────────────────────────────┘
```

### **Size Selector**
```
Size: [Full] [Mix]
```

### **Quantity Selector**
```
Qty: [−] 1 [+]
```

---

## 🎨 Color Palette (Suggested)

| Element | Color | Usage |
|---------|-------|-------|
| Primary | #22c55e (Green) | CTA buttons, active states |
| Secondary | #f59e0b (Amber) | Highlights, badges |
| Accent | #ef4444 (Red) | Sale, limited items |
| Background | #f8fafc (Light Gray) | Page background |
| Text | #1e293b (Dark) | Body text |
| Border | #e2e8f0 (Gray) | Dividers |

---

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (1 column)
- **Tablet**: 640px - 1024px (2 columns)
- **Desktop**: > 1024px (3-4 columns)

---

## 🔄 API Integration Points

| Page | Endpoint | Method | Purpose |
|------|----------|--------|---------|
| Menu | `/api/products` | GET | Load all products |
| Detail | `/api/products/:id` | GET | Load single product |
| Checkout | `/api/order` | POST | Create order |
| Orders | `/api/order` | GET | List user orders |
| Contact | `/api/contact` | POST | Send message |

