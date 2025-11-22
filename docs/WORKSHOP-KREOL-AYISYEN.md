# Liv Atelye: Kreye Sit Wèb Konplè ak Lovable, Supabase & n8n

## Entwodiksyon

Byenveni nan atelye sa a! Nan liv sa a, nou pral aprann kijan pou kreye yon sit wèb e-commerce konplè pou vann pwodui cheve. Nou pral itilize twa zouti modèn:

- **Lovable** - Pou kreye entèfas itilizatè a (frontend)
- **Supabase** - Pou jere baz done ak otantifikasyon
- **n8n** - Pou otomatize pwosesis biznis yo

---

## Pati 1: Konprann Zouti Yo

### 1.1 Kisa Lovable ye?

Lovable se yon platfòm ki pèmèt ou kreye aplikasyon wèb san bezwen ekri anpil kòd. Li itilize entèlijans atifisyèl (AI) pou jenere kòd pou ou.

**Avantaj Lovable:**
- Kreye sit wèb rapid
- Pa bezwen konn pwogramasyon avanse
- Jenere kòd React/TypeScript pwofesyonèl
- Entegrasyon fasil ak lòt sèvis

### 1.2 Kisa Supabase ye?

Supabase se yon altènatif open-source pou Firebase. Li bay ou:

- **Baz done PostgreSQL** - Pou estoke done ou yo
- **Otantifikasyon** - Pou jere itilizatè yo
- **Storage** - Pou estoke fichye ak imaj
- **API Oto-jenere** - Pou konekte frontend ou ak baz done a

### 1.3 Kisa n8n ye?

n8n se yon zouti otomatizasyon workflow. Li pèmèt ou:

- Konekte diferan aplikasyon ansanm
- Otomatize tach repetitif yo
- Kreye workflow san kòd
- Reyaji ak evènman (triggers)

---

## Pati 2: Planifikasyon Pwojè a

### 2.1 Objektif Pwojè

Nou pral kreye **BèlChevè** - yon boutik anliy pou vann pwodui cheve natirèl. Sit la pral genyen:

1. **Paj Akèy** - Prezante boutik la
2. **Katalòg Pwodui** - Montre tout pwodui yo
3. **Paj Detay Pwodui** - Enfòmasyon detaye sou chak pwodui
4. **Panye** - Pou kliyan ajoute pwodui
5. **Checkout** - Pou finalize kòmand
6. **Paj Kontak** - Pou kliyan kontakte nou

### 2.2 Estrikti Baz Done

```
categories (Kategori)
├── id
├── name (Non an Angle)
├── name_ht (Non an Kreyòl)
├── description
└── image

products (Pwodui)
├── id
├── name / name_ht
├── description / description_ht
├── price
├── category_id
├── image
├── in_stock
└── benefits_ht

orders (Kòmand)
├── id
├── customer_name
├── customer_email
├── shipping_address
├── status
└── total_amount

order_items (Atik nan Kòmand)
├── id
├── order_id
├── product_id
├── quantity
└── unit_price
```

---

## Pati 3: Konfigire Supabase

### 3.1 Kreye Kont Supabase

1. Ale sou **supabase.com**
2. Klike sou **"Start your project"**
3. Konekte ak GitHub oswa kreye yon kont
4. Kreye yon nouvo pwojè:
   - Non: `belcheve-store`
   - Rejyon: Chwazi pi pre ou
   - Modpas: Kreye yon modpas solid

### 3.2 Kreye Tab yo nan Baz Done

Ale nan **SQL Editor** nan Supabase epi kole kòd sa a:

```sql
-- Kreye tab kategori yo
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  name_ht VARCHAR(100) NOT NULL,
  description TEXT,
  description_ht TEXT,
  image VARCHAR(500),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Kreye tab pwodui yo
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(200) NOT NULL,
  name_ht VARCHAR(200) NOT NULL,
  description TEXT,
  description_ht TEXT,
  price DECIMAL(10, 2) NOT NULL,
  original_price DECIMAL(10, 2),
  image VARCHAR(500),
  category_id UUID REFERENCES categories(id),
  rating DECIMAL(2, 1) DEFAULT 0,
  in_stock BOOLEAN DEFAULT true,
  benefits_ht TEXT[],
  how_to_use_ht TEXT,
  size VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Kreye tab kòmand yo
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_name VARCHAR(200) NOT NULL,
  customer_email VARCHAR(255) NOT NULL,
  customer_phone VARCHAR(50),
  shipping_address TEXT NOT NULL,
  shipping_city VARCHAR(100),
  shipping_country VARCHAR(100) DEFAULT 'Ayiti',
  status VARCHAR(20) DEFAULT 'pending',
  total_amount DECIMAL(10, 2) NOT NULL,
  shipping_cost DECIMAL(10, 2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Kreye tab atik kòmand yo
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES orders(id),
  product_id UUID REFERENCES products(id),
  quantity INTEGER NOT NULL,
  unit_price DECIMAL(10, 2) NOT NULL
);
```

### 3.3 Jwenn Kle API Ou

1. Ale nan **Settings > API**
2. Kopye **Project URL** ak **anon public key**
3. Sere yo nan yon fichye `.env`:

```
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGci...
```

### 3.4 Konfigire Sekirite (RLS)

Row Level Security pwoteje done ou yo. Ajoute règ sa yo:

```sql
-- Pèmèt tout moun wè pwodui yo
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Pwodui yo piblik" ON products
  FOR SELECT USING (true);

-- Pèmèt tout moun kreye kòmand
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Nenpòt moun ka kreye kòmand" ON orders
  FOR INSERT WITH CHECK (true);
```

---

## Pati 4: Kreye Frontend ak Lovable

### 4.1 Kòmanse ak Lovable

1. Ale sou **lovable.dev**
2. Kreye yon nouvo pwojè
3. Dekri sa ou vle kreye:

**Egzanp prompt:**
```
Kreye yon boutik anliy pou vann pwodui cheve natirèl.
Sit la dwe genyen:
- Paj akèy ak hero section
- Lis pwodui ak filtraj
- Paj detay pwodui
- Panye achte
- Fòmilè checkout
Itilize koulè wouj ak lò. Non boutik la se "BèlChevè".
```

### 4.2 Estrikti Dosye Pwojè a

```
belcheve/
├── src/
│   ├── components/        # Konpozan reyitilizab
│   │   ├── Header.tsx     # Navigasyon
│   │   ├── Footer.tsx     # Pye paj
│   │   ├── ProductCard.tsx # Kat pwodui
│   │   └── Layout.tsx     # Mise en page
│   │
│   ├── pages/             # Paj yo
│   │   ├── HomePage.tsx
│   │   ├── ProductsPage.tsx
│   │   ├── ProductDetailPage.tsx
│   │   ├── CartPage.tsx
│   │   ├── CheckoutPage.tsx
│   │   └── ContactPage.tsx
│   │
│   ├── context/           # State global
│   │   └── CartContext.tsx
│   │
│   ├── lib/               # Konfigirasyon
│   │   └── supabase.ts
│   │
│   ├── data/              # Done estatik
│   │   └── products.ts
│   │
│   └── types/             # Definisyon tip
│       └── index.ts
│
├── public/                # Fichye estatik
├── package.json
└── tailwind.config.js
```

### 4.3 Konekte ak Supabase

Kreye fichye `src/lib/supabase.ts`:

```typescript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)

// Fonksyon pou jwenn pwodui yo
export async function getProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

// Fonksyon pou kreye yon kòmand
export async function createOrder(orderData, items) {
  const { data: order, error } = await supabase
    .from('orders')
    .insert(orderData)
    .select()
    .single()

  if (error) throw error

  // Ajoute atik yo
  const orderItems = items.map(item => ({
    order_id: order.id,
    product_id: item.product_id,
    quantity: item.quantity,
    unit_price: item.price
  }))

  await supabase.from('order_items').insert(orderItems)

  return order
}
```

### 4.4 Kreye Panye Achte (Cart Context)

```typescript
// src/context/CartContext.tsx
import { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [items, setItems] = useState([])

  const addToCart = (product, quantity = 1) => {
    setItems(current => {
      const existing = current.find(i => i.product.id === product.id)
      if (existing) {
        return current.map(i =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + quantity }
            : i
        )
      }
      return [...current, { product, quantity }]
    })
  }

  const removeFromCart = (productId) => {
    setItems(current => current.filter(i => i.product.id !== productId))
  }

  const totalPrice = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )

  return (
    <CartContext.Provider value={{
      items,
      addToCart,
      removeFromCart,
      totalPrice
    }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
```

---

## Pati 5: Otomatizasyon ak n8n

### 5.1 Enstale n8n

Ou ka itilize n8n nan cloud oswa enstale l lokalman:

**Opsyon 1: n8n Cloud**
- Ale sou **n8n.io**
- Kreye yon kont gratis

**Opsyon 2: Enstale Lokalman**
```bash
npm install -g n8n
n8n start
```

### 5.2 Workflow 1: Notifikasyon Nouvo Kòmand

Lè yon kliyan pase yon kòmand, voye yon imèl notifikasyon.

**Etap yo:**

1. **Trigger: Webhook**
   - Kreye yon webhook URL
   - Konfigire Supabase pou voye done lè gen nouvo kòmand

2. **Node: Fòmate Done**
   - Prepare enfòmasyon kòmand la

3. **Node: Voye Imèl**
   - Itilize Gmail oswa SMTP
   - Voye imèl bay administratè a

```
[Webhook] → [Fòmate Done] → [Voye Imèl]
```

### 5.3 Workflow 2: Konfirmasyon Kliyan

Voye yon imèl konfirmasyon bay kliyan lè yo pase kòmand:

```javascript
// Nan n8n, konfigire sa yo:

// 1. Webhook Trigger
{
  "httpMethod": "POST",
  "path": "new-order"
}

// 2. Imèl Template
{
  "to": "{{ $json.customer_email }}",
  "subject": "Konfirmasyon Kòmand - BèlChevè",
  "html": `
    <h1>Mèsi pou kòmand ou!</h1>
    <p>Bonjou {{ $json.customer_name }},</p>
    <p>Nou resevwa kòmand ou. Nimewo kòmand: {{ $json.order_id }}</p>
    <p>Total: ${{ $json.total_amount }}</p>
    <p>Nou pral voye pwodui yo nan 3-5 jou ouvrab.</p>
  `
}
```

### 5.4 Workflow 3: Rapò Jounal

Chak jou, jenere yon rapò vant:

```
[Cron Trigger: 6pm] → [Query Supabase] → [Kalkile Total] → [Voye Rapò]
```

**Konfigirasyon Cron:**
```json
{
  "rule": "0 18 * * *",
  "timezone": "America/Port-au-Prince"
}
```

### 5.5 Konekte n8n ak Supabase

Nan n8n, kreye yon **Supabase node**:

1. Ale nan **Credentials**
2. Ajoute **Supabase API**
3. Mete URL ak API Key ou

**Egzanp Query:**
```javascript
// Jwenn kòmand jodi a
{
  "operation": "select",
  "table": "orders",
  "filters": {
    "created_at": {
      "gte": "{{ $today }}"
    }
  }
}
```

---

## Pati 6: Deploye Sit Wèb La

### 6.1 Prepare pou Pwodiksyon

1. **Verifye variab anviwònman:**
```bash
# .env.production
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

2. **Build pwojè a:**
```bash
npm run build
```

### 6.2 Deploye ak Vercel

1. Ale sou **vercel.com**
2. Konekte kont GitHub ou
3. Enpòte pwojè a
4. Ajoute variab anviwònman yo
5. Klike **Deploy**

### 6.3 Deploye ak Netlify

1. Ale sou **netlify.com**
2. Trennen dosye `dist/` la
3. Oswa konekte ak GitHub

### 6.4 Konfigire Domèn

Apre deployman:
1. Ale nan settings
2. Ajoute domèn pèsonalize: `belcheve.com`
3. Konfigire DNS

---

## Pati 7: Fonksyonalite Avanse

### 7.1 Ajoute Rechèch Pwodui

```typescript
// Fonksyon rechèch
async function searchProducts(query: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .or(`name_ht.ilike.%${query}%,description_ht.ilike.%${query}%`)

  return data
}
```

### 7.2 Filtre pa Kategori

```typescript
async function getProductsByCategory(categoryId: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('category_id', categoryId)

  return data
}
```

### 7.3 Sistèm Revizyon Pwodui

```sql
-- Tab revizyon
CREATE TABLE product_reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID REFERENCES products(id),
  user_name VARCHAR(100),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 7.4 Peman ak Stripe

```typescript
// Enstale Stripe
npm install @stripe/stripe-js

// Konfigirasyon
import { loadStripe } from '@stripe/stripe-js'

const stripePromise = loadStripe('pk_test_...')

// Kreye sesyon peman
async function createCheckoutSession(items) {
  const response = await fetch('/api/create-checkout', {
    method: 'POST',
    body: JSON.stringify({ items })
  })

  const session = await response.json()
  const stripe = await stripePromise

  await stripe.redirectToCheckout({
    sessionId: session.id
  })
}
```

---

## Pati 8: Konklizyon

### 8.1 Rezime Sa Nou Aprann

Nan atelye sa a, nou aprann:

1. **Lovable** - Kreye entèfas itilizatè modèn
2. **Supabase** - Jere baz done ak sekirite
3. **n8n** - Otomatize pwosesis biznis

### 8.2 Pwochen Etap

Pou amelyore sit wèb ou:

- [ ] Ajoute otantifikasyon itilizatè
- [ ] Kreye panel administrasyon
- [ ] Ajoute analiz (analytics)
- [ ] Optimize pou SEO
- [ ] Ajoute peman mobil (MonCash)

### 8.3 Resous Siplemantè

- **Lovable Docs:** docs.lovable.dev
- **Supabase Docs:** supabase.com/docs
- **n8n Docs:** docs.n8n.io
- **Tailwind CSS:** tailwindcss.com

---

## Apendis A: Glosè Tèm Teknik

| Tèm | Definisyon Kreyòl |
|-----|-------------------|
| API | Entèfas pou pwogram yo kominike |
| Database | Baz done - kote nou estoke enfòmasyon |
| Frontend | Pati sit wèb la itilizatè wè |
| Backend | Pati sit wèb la ki kache dèyè |
| Webhook | URL ki resevwa done otomatikman |
| Workflow | Sekans etap otomatize |
| Deploy | Mete sit wèb la anliy |
| Environment Variables | Variab sekrè pou konfigirasyon |

---

## Apendis B: Kòmand Itil

```bash
# Enstale dependans
npm install

# Kouri pwojè a lokalman
npm run dev

# Build pou pwodiksyon
npm run build

# Wè pwodiksyon lokalman
npm run preview
```

---

## Apendis C: Depanaj (Troubleshooting)

### Pwoblèm: Supabase pa konekte

**Solisyon:**
1. Verifye URL ak API key nan `.env`
2. Asire w RLS rules konfigire kòrèkteman
3. Tcheke konsòl navigatè pou erè

### Pwoblèm: Pwodui pa parèt

**Solisyon:**
1. Verifye gen done nan tab `products`
2. Tcheke policy RLS pou SELECT
3. Gade network tab nan DevTools

### Pwoblèm: Kòmand pa anrejistre

**Solisyon:**
1. Verifye policy INSERT sou tab `orders`
2. Tcheke tout champ obligatwa yo ranpli
3. Gade konsòl pou mesaj erè

---

**Fini! Ou kapab kreye sit wèb pwofesyonèl kounye a.**

*Kreye ak lanmou pou kominote Ayisyen an* 🇭🇹
