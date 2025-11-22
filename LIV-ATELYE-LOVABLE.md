# 📘 LIV ATELYE LOVABLE

## Kijan Pou Kreye Sit Wèb Konplè ak Lovable, Supabase & n8n

**Otè:** Atelye Teknoloji Ayisyen
**Vèsyon:** 1.0
**Dat:** 2024

---

# 📑 TAB MATYÈ

1. [Entwodiksyon](#chapit-1-entwodiksyon)
2. [Konprann Zouti Yo](#chapit-2-konprann-zouti-yo)
3. [Kòmanse ak Lovable](#chapit-3-komanse-ak-lovable)
4. [Kreye Baz Done ak Supabase](#chapit-4-kreye-baz-done-ak-supabase)
5. [Konekte Lovable ak Supabase](#chapit-5-konekte-lovable-ak-supabase)
6. [Otomatizasyon ak n8n](#chapit-6-otomatizasyon-ak-n8n)
7. [Pwojè Pratik: Boutik Anliy](#chapit-7-pwoje-pratik-boutik-anliy)
8. [Deploye Sit Wèb Ou](#chapit-8-deploye-sit-web-ou)
9. [Konsèy ak Meyè Pratik](#chapit-9-konsey-ak-meye-pratik)
10. [Kesyon Yo Poze Souvan](#chapit-10-kesyon-yo-poze-souvan)

---

# CHAPIT 1: ENTWODIKSYON

## 1.1 Poukisa Liv Sa a?

Nan mond jodi a, tout biznis bezwen yon sit wèb. Men, kreye yon sit wèb te konn difisil anpil. Ou te bezwen:
- Aprann pwogramasyon pandan plizyè ane
- Peye devlopè chè anpil
- Tann plizyè mwa pou wè rezilta

**Jodi a, tout bagay chanje!**

Ak zouti modèn tankou **Lovable**, **Supabase**, ak **n8n**, nenpòt moun ka kreye yon sit wèb pwofesyonèl nan kèk jou sèlman.

## 1.2 Kisa Ou Pral Aprann?

Nan liv sa a, ou pral aprann:

✅ Kijan pou kreye yon sit wèb san ekri kòd konplike
✅ Kijan pou estoke done nan yon baz done
✅ Kijan pou otomatize travay ou yo
✅ Kijan pou mete sit wèb ou anliy

## 1.3 Kiyès Liv Sa a Fèt Pou Li?

Liv sa a fèt pou:
- Antreprenè ki vle kreye biznis anliy
- Ti biznis ki bezwen prezans sou entènèt
- Etidyan ki vle aprann teknoloji modèn
- Nenpòt moun ki kirye aprann

**Ou pa bezwen konnen pwogramasyon pou swiv liv sa a!**

## 1.4 Materyèl Ou Bezwen

Anvan nou kòmanse, asire w ou genyen:

1. **Yon òdinatè** - Windows, Mac, oswa Linux
2. **Koneksyon entènèt** - Pou aksede zouti yo anliy
3. **Yon adrès imèl** - Pou kreye kont yo
4. **2-3 èdtan tan lib** - Pou aprann ak pratike

---

# CHAPIT 2: KONPRANN ZOUTI YO

## 2.1 LOVABLE - Konstriktè Sit Wèb Entèlijan

### Kisa Lovable Ye?

**Lovable** se yon platfòm ki itilize entèlijans atifisyèl (AI) pou kreye sit wèb. Ou jis bezwen dekri sa ou vle, epi Lovable kreye l pou ou.

### Kijan Lovable Fonksyone?

```
OU EKRI: "Kreye yon paj akèy pou yon boutik flè"
     ↓
LOVABLE KREYE: Yon paj konplè ak imaj, tèks, bouton
```

### Avantaj Lovable

| Avantaj | Deskripsyon |
|---------|-------------|
| Rapid | Kreye sit nan kèk minit |
| Fasil | Pa bezwen konn kòd |
| Pwofesyonèl | Rezilta ki bèl anpil |
| Modèn | Itilize teknoloji dènye kri |

### Pri Lovable

- **Plan Gratis** - Pou eseye platfòm nan
- **Plan Peyan** - Pou plis fonksyonalite ($20/mwa)

---

## 2.2 SUPABASE - Baz Done Nan Nyaj

### Kisa Supabase Ye?

**Supabase** se yon sèvis ki pèmèt ou estoke tout done sit wèb ou nan nyaj la (cloud). Panse ak li tankou yon gwo klasè kote ou ka mete tout enfòmasyon ou.

### Poukisa Nou Bezwen Supabase?

Imajine ou gen yon boutik anliy. Ou bezwen estoke:
- Lis pwodui yo
- Enfòmasyon kliyan yo
- Kòmand yo
- Mesaj kontak yo

**Supabase fè tout sa pou ou!**

### Kisa Supabase Bay Ou?

```
SUPABASE
    │
    ├── 📊 Baz Done (Database)
    │   └── Estoke tout done ou yo
    │
    ├── 🔐 Otantifikasyon (Auth)
    │   └── Jere kont itilizatè yo
    │
    ├── 📁 Estokaj Fichye (Storage)
    │   └── Estoke imaj ak dokiman
    │
    └── 🔌 API Otomatik
        └── Konekte ak sit wèb ou
```

### Pri Supabase

- **Plan Gratis** - 500MB done, 1GB fichye
- **Plan Pro** - $25/mwa pou plis espas

---

## 2.3 N8N - Otomatizasyon San Limit

### Kisa n8n Ye?

**n8n** se yon zouti ki pèmèt ou konekte diferan aplikasyon ansanm epi otomatize tach repetitif yo.

### Egzanp Otomatizasyon

```
SENARYO 1: Notifikasyon Kòmand
─────────────────────────────
Kliyan pase kòmand → n8n resevwa → Voye imèl konfirmasyon
                                 → Notifye pwopriyetè
                                 → Mete ajou envantè

SENARYO 2: Rapò Chak Jou
────────────────────────
Chak swa 6pm → n8n kalkile vant jounen an → Voye rapò pa imèl

SENARYO 3: Nouvo Kliyan
───────────────────────
Nouvo enskripsyon → Ajoute nan lis imèl → Voye mesaj byenvini
```

### Kijan n8n Fonksyone?

n8n itilize **workflow** (sekans etap). Chak etap se yon **node** (pwen):

```
[TRIGGER] → [AKSYON 1] → [AKSYON 2] → [AKSYON 3]
    │            │            │            │
    │            │            │            └── Voye imèl
    │            │            └── Fòmate done
    │            └── Jwenn done nan Supabase
    └── Nouvo kòmand rive
```

### Pri n8n

- **n8n Cloud** - Gratis pou 5 workflow
- **Self-hosted** - Gratis san limit (ou enstale l ou menm)

---

# CHAPIT 3: KOMANSE AK LOVABLE

## 3.1 Kreye Kont Lovable

### Etap 1: Ale sou Sit Lovable

1. Ouvri navigatè ou (Chrome, Firefox, Safari)
2. Tape nan ba adrès: **lovable.dev**
3. Peze Enter

### Etap 2: Enskri

1. Klike sou bouton **"Get Started"** oswa **"Sign Up"**
2. Chwazi kijan ou vle enskri:
   - Ak kont Google
   - Ak kont GitHub
   - Ak adrès imèl

### Etap 3: Verifye Kont Ou

Si ou te itilize imèl:
1. Tcheke bwat imèl ou
2. Klike sou lyen verifikasyon an
3. Ou pare!

---

## 3.2 Kreye Premye Pwojè Ou

### Etap 1: Nouvo Pwojè

1. Nan dashboard Lovable la, klike **"New Project"**
2. Bay pwojè a yon non (egzanp: "boutik-mwen")

### Etap 2: Dekri Sa Ou Vle

Lovable pral mande ou dekri sit wèb ou vle a. Men kèk egzanp:

**Egzanp 1 - Boutik Anliy:**
```
Kreye yon boutik anliy pou vann pwodui cheve natirèl.
Sit la dwe genyen:
- Yon paj akèy ak bèl imaj
- Yon lis pwodui ak pri
- Yon panye achte
- Yon fòmilè kontak
Koulè prensipal: wouj ak lò
```

**Egzanp 2 - Sit Restoran:**
```
Kreye yon sit wèb pou yon restoran Ayisyen.
Li dwe genyen:
- Paj akèy ak foto manje
- Meni konplè ak pri
- Seksyon "Konsènan Nou"
- Fòmilè rezèvasyon
- Kat Google Maps
Koulè: vèt ak jòn
```

**Egzanp 3 - Pòtfolyo Pèsonèl:**
```
Kreye yon sit pòtfolyo pou yon grafis.
Li dwe genyen:
- Paj akèy ak non mwen
- Galri travay mwen yo
- Seksyon sèvis mwen ofri
- Paj kontak
Style: modèn ak minimalis
```

### Etap 3: Kite Lovable Travay

Apre ou fin ekri deskripsyon an:
1. Klike **"Generate"** oswa **"Create"**
2. Tann 1-2 minit
3. Gade sit wèb ou parèt devan je ou!

---

## 3.3 Modifye Sit Wèb Ou

### Chanje Tèks

1. Klike sou tèks ou vle chanje a
2. Tape nouvo tèks la
3. Chanjman an fèt otomatikman

### Chanje Koulè

Mande Lovable:
```
Chanje koulè prensipal la pou ble fonse
```

### Ajoute Nouvo Seksyon

Mande Lovable:
```
Ajoute yon seksyon temwanyaj kliyan anba paj akèy la
```

### Retire Yon Bagay

Mande Lovable:
```
Retire seksyon newsletter la
```

---

## 3.4 Konprann Estrikti Sit Wèb La

Lovable kreye sit wèb ak teknoloji modèn:

```
ESTRIKTI PWOJÈ LOVABLE
│
├── 📁 src/                    ← Kòd sous
│   ├── 📁 components/         ← Moso ki reyitilizab
│   │   ├── Header.tsx         ← Antèt paj la
│   │   ├── Footer.tsx         ← Pye paj la
│   │   └── Button.tsx         ← Bouton yo
│   │
│   ├── 📁 pages/              ← Paj sit la
│   │   ├── Home.tsx           ← Paj akèy
│   │   ├── About.tsx          ← Paj "Konsènan"
│   │   └── Contact.tsx        ← Paj kontak
│   │
│   └── 📁 styles/             ← Aparans (CSS)
│
├── 📁 public/                 ← Fichye piblik (imaj)
└── 📄 package.json            ← Konfigirasyon
```

---

# CHAPIT 4: KREYE BAZ DONE AK SUPABASE

## 4.1 Kreye Kont Supabase

### Etap 1: Ale sou Supabase

1. Ouvri navigatè ou
2. Ale sou **supabase.com**
3. Klike **"Start your project"**

### Etap 2: Enskri

1. Klike **"Sign Up"**
2. Chwazi **"Continue with GitHub"** (pi fasil)
   - Oswa itilize adrès imèl
3. Otorize Supabase aksede kont GitHub ou

### Etap 3: Kreye Yon Òganizasyon

1. Bay òganizasyon an yon non (egzanp: "biznis-mwen")
2. Klike **"Create organization"**

---

## 4.2 Kreye Premye Pwojè Supabase

### Etap 1: Nouvo Pwojè

1. Klike **"New Project"**
2. Ranpli enfòmasyon yo:

```
Non Pwojè: boutik-belcheve
Modpas Baz Done: [Kreye yon modpas solid]
Rejyon: East US (oswa pi pre ou)
```

3. Klike **"Create new project"**
4. Tann 2-3 minit pou pwojè a pare

### Etap 2: Eksplore Dashboard La

Apre pwojè a pare, ou pral wè dashboard la:

```
DASHBOARD SUPABASE
│
├── 🏠 Home          ← Rezime pwojè a
├── 📊 Table Editor  ← Kreye/wè tab yo
├── 🔐 Authentication← Jere itilizatè
├── 📁 Storage       ← Fichye ak imaj
├── 🔌 API           ← Kle koneksyon
└── ⚙️ Settings      ← Konfigirasyon
```

---

## 4.3 Kreye Tab nan Baz Done

### Kisa Yon Tab Ye?

Yon **tab** (table) se tankou yon gwo tablo Excel kote ou estoke done. Chak **kolòn** se yon tip enfòmasyon, chak **ranje** se yon eleman.

### Egzanp: Tab Pwodui

| id | non_pwodui | pri | an_stòk |
|----|------------|-----|---------|
| 1  | Lwil Kokoye | 15.00 | true |
| 2  | Chanpou Aloe | 12.50 | true |
| 3  | Mask Cheve | 25.00 | false |

### Kreye Tab ak Interface Grafik

1. Klike **"Table Editor"** nan menu gòch la
2. Klike **"Create a new table"**
3. Bay tab la yon non: `products`
4. Ajoute kolòn yo:

```
Kolòn 1:
  Non: id
  Tip: uuid
  Default: gen_random_uuid()
  Primary Key: ✓

Kolòn 2:
  Non: name
  Tip: text
  Nullable: ✗

Kolòn 3:
  Non: name_ht
  Tip: text
  Nullable: ✗

Kolòn 4:
  Non: price
  Tip: numeric
  Nullable: ✗

Kolòn 5:
  Non: description_ht
  Tip: text

Kolòn 6:
  Non: image
  Tip: text

Kolòn 7:
  Non: in_stock
  Tip: boolean
  Default: true

Kolòn 8:
  Non: created_at
  Tip: timestamptz
  Default: now()
```

5. Klike **"Save"**

### Kreye Tab ak SQL

Si ou prefere, ou ka itilize SQL Editor:

1. Klike **"SQL Editor"** nan menu a
2. Klike **"New query"**
3. Kole kòd sa a:

```sql
-- Kreye tab kategori yo
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  name_ht TEXT NOT NULL,
  description_ht TEXT,
  image TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Kreye tab pwodui yo
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  name_ht TEXT NOT NULL,
  description_ht TEXT,
  price NUMERIC(10,2) NOT NULL,
  original_price NUMERIC(10,2),
  image TEXT,
  category_id UUID REFERENCES categories(id),
  in_stock BOOLEAN DEFAULT true,
  benefits_ht TEXT[],
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Kreye tab kòmand yo
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT,
  shipping_address TEXT NOT NULL,
  shipping_city TEXT,
  total_amount NUMERIC(10,2) NOT NULL,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Kreye tab atik kòmand yo
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  quantity INTEGER NOT NULL,
  unit_price NUMERIC(10,2) NOT NULL
);

-- Kreye tab mesaj kontak yo
CREATE TABLE contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);
```

4. Klike **"Run"** pou egzekite kòd la

---

## 4.4 Ajoute Done nan Tab Yo

### Metòd 1: Ak Interface Grafik

1. Ale nan **Table Editor**
2. Klike sou tab `categories`
3. Klike **"Insert row"**
4. Ranpli enfòmasyon yo:

```
name: Natural Oils
name_ht: Lwil Natirèl
description_ht: Lwil natirèl pou fè cheve grandi
image: https://example.com/oil.jpg
```

5. Klike **"Save"**

### Metòd 2: Ak SQL

```sql
-- Ajoute kategori yo
INSERT INTO categories (name, name_ht, description_ht) VALUES
('Natural Oils', 'Lwil Natirèl', 'Lwil natirèl pou cheve'),
('Shampoos', 'Chanpou', 'Chanpou dous pou tout kalite cheve'),
('Conditioners', 'Kondisyonè', 'Kondisyonè pou cheve mou'),
('Hair Masks', 'Mask Cheve', 'Mask pou repare cheve domaje');

-- Ajoute pwodui yo
INSERT INTO products (name, name_ht, description_ht, price, image, category_id)
SELECT
  'Haitian Castor Oil',
  'Lwil Maskreti Ayisyen',
  'Lwil maskreti pou fè cheve grandi vit',
  24.99,
  'https://example.com/castor.jpg',
  id
FROM categories WHERE name_ht = 'Lwil Natirèl';
```

---

## 4.5 Konfigire Sekirite (RLS)

### Kisa RLS Ye?

**Row Level Security (RLS)** se yon sistèm ki kontwole kiyès ki ka wè oswa modifye done yo.

### Konfigire RLS pou Pwodui

```sql
-- Aktive RLS sou tab products
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Pèmèt tout moun wè pwodui yo (SELECT)
CREATE POLICY "Tout moun ka wè pwodui" ON products
  FOR SELECT
  USING (true);

-- Sèlman admin ka ajoute/modifye pwodui
CREATE POLICY "Admin sèlman ka modifye" ON products
  FOR ALL
  USING (auth.role() = 'authenticated');
```

### Konfigire RLS pou Kòmand

```sql
-- Aktive RLS sou tab orders
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Tout moun ka kreye kòmand (INSERT)
CREATE POLICY "Tout moun ka pase kòmand" ON orders
  FOR INSERT
  WITH CHECK (true);

-- Sèlman admin ka wè tout kòmand
CREATE POLICY "Admin wè tout kòmand" ON orders
  FOR SELECT
  USING (auth.role() = 'authenticated');
```

---

## 4.6 Jwenn Kle API Ou

### Etap pou Jwenn Kle Yo

1. Nan Supabase, ale nan **Settings** (ikòn angrenaj)
2. Klike **"API"** nan menu a
3. Ou pral wè:

```
Project URL: https://xxxxx.supabase.co
API Key (anon): eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
API Key (service_role): eyJhbGciOiJIUzI1NiIsInR5cCI6...
```

### Kle Ki Pou Itilize?

| Kle | Itilizasyon |
|-----|-------------|
| `anon` | Pou sit wèb piblik (frontend) |
| `service_role` | Pou sèvè sèlman (backend) - PA JANM PATAJE! |

### Estoke Kle Yo

Kreye yon fichye `.env` nan pwojè ou:

```
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**ENPÒTAN:** Pa janm mete kle `service_role` nan kòd frontend!

---

# CHAPIT 5: KONEKTE LOVABLE AK SUPABASE

## 5.1 Enstale Supabase nan Lovable

### Etap 1: Ajoute Libreri Supabase

Nan Lovable, mande:
```
Enstale @supabase/supabase-js nan pwojè a
```

Oswa manyèlman nan terminal:
```bash
npm install @supabase/supabase-js
```

### Etap 2: Kreye Fichye Konfigirasyon

Kreye fichye `src/lib/supabase.ts`:

```typescript
import { createClient } from '@supabase/supabase-js'

// Kle Supabase ou yo
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Kreye kliyan Supabase
export const supabase = createClient(supabaseUrl, supabaseKey)
```

---

## 5.2 Fonksyon pou Jwenn Done

### Jwenn Tout Pwodui

```typescript
// src/lib/supabase.ts

export async function jwennPwodui() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Erè:', error.message)
    return []
  }

  return data
}
```

### Jwenn Yon Sèl Pwodui

```typescript
export async function jwennPwoduiPaId(id: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    console.error('Erè:', error.message)
    return null
  }

  return data
}
```

### Jwenn Pwodui pa Kategori

```typescript
export async function jwennPwoduiPaKategori(categoryId: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('category_id', categoryId)

  if (error) {
    console.error('Erè:', error.message)
    return []
  }

  return data
}
```

---

## 5.3 Fonksyon pou Kreye Done

### Kreye Yon Kòmand

```typescript
export async function kreyeKomand(orderData: {
  customer_name: string
  customer_email: string
  customer_phone: string
  shipping_address: string
  shipping_city: string
  total_amount: number
}) {
  const { data, error } = await supabase
    .from('orders')
    .insert(orderData)
    .select()
    .single()

  if (error) {
    console.error('Erè nan kreye kòmand:', error.message)
    throw error
  }

  return data
}
```

### Ajoute Atik nan Kòmand

```typescript
export async function ajouteAtikKomand(items: {
  order_id: string
  product_id: string
  quantity: number
  unit_price: number
}[]) {
  const { data, error } = await supabase
    .from('order_items')
    .insert(items)

  if (error) {
    console.error('Erè:', error.message)
    throw error
  }

  return data
}
```

### Voye Mesaj Kontak

```typescript
export async function voyeMesajKontak(message: {
  name: string
  email: string
  subject: string
  message: string
}) {
  const { error } = await supabase
    .from('contact_messages')
    .insert(message)

  if (error) {
    console.error('Erè:', error.message)
    throw error
  }

  return true
}
```

---

## 5.4 Itilize Done nan Konpozan React

### Egzanp: Lis Pwodui

```typescript
// src/pages/ProductsPage.tsx
import { useEffect, useState } from 'react'
import { jwennPwodui } from '../lib/supabase'

export default function ProductsPage() {
  const [pwodui, setPwodui] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function chajePwodui() {
      const data = await jwennPwodui()
      setPwodui(data)
      setLoading(false)
    }
    chajePwodui()
  }, [])

  if (loading) {
    return <div>Ap chaje pwodui yo...</div>
  }

  return (
    <div className="grid grid-cols-3 gap-4">
      {pwodui.map((p) => (
        <div key={p.id} className="border p-4 rounded">
          <img src={p.image} alt={p.name_ht} />
          <h3>{p.name_ht}</h3>
          <p>${p.price}</p>
        </div>
      ))}
    </div>
  )
}
```

### Egzanp: Fòmilè Kòmand

```typescript
// src/pages/CheckoutPage.tsx
import { useState } from 'react'
import { kreyeKomand, ajouteAtikKomand } from '../lib/supabase'

export default function CheckoutPage({ cartItems, total }) {
  const [formData, setFormData] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    shipping_address: '',
    shipping_city: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      // Kreye kòmand lan
      const order = await kreyeKomand({
        ...formData,
        total_amount: total
      })

      // Ajoute atik yo
      const items = cartItems.map(item => ({
        order_id: order.id,
        product_id: item.product.id,
        quantity: item.quantity,
        unit_price: item.product.price
      }))

      await ajouteAtikKomand(items)

      alert('Kòmand ou pase ak siksè!')
    } catch (error) {
      alert('Te gen yon erè. Tanpri eseye ankò.')
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Non konplè ou"
        value={formData.customer_name}
        onChange={(e) => setFormData({
          ...formData,
          customer_name: e.target.value
        })}
      />
      {/* ... lòt chan yo ... */}
      <button type="submit">Konfime Kòmand</button>
    </form>
  )
}
```

---

# CHAPIT 6: OTOMATIZASYON AK N8N

## 6.1 Kòmanse ak n8n

### Opsyon 1: n8n Cloud (Pi Fasil)

1. Ale sou **n8n.io**
2. Klike **"Get Started Free"**
3. Kreye yon kont
4. Ou pare pou kòmanse!

### Opsyon 2: Enstale Lokalman

```bash
# Ak npm
npm install -g n8n
n8n start

# Ak Docker
docker run -it --rm \
  -p 5678:5678 \
  n8nio/n8n
```

Apre sa, ouvri **http://localhost:5678**

---

## 6.2 Konprann Interface n8n

```
┌─────────────────────────────────────────────────┐
│                    N8N                          │
├─────────────────────────────────────────────────┤
│  ┌─────────┐                                    │
│  │ TRIGGER │ ← Sa ki deklanché workflow la      │
│  └────┬────┘                                    │
│       │                                         │
│       ▼                                         │
│  ┌─────────┐                                    │
│  │ NODE 1  │ ← Premye aksyon                    │
│  └────┬────┘                                    │
│       │                                         │
│       ▼                                         │
│  ┌─────────┐                                    │
│  │ NODE 2  │ ← Dezyèm aksyon                    │
│  └────┬────┘                                    │
│       │                                         │
│       ▼                                         │
│  ┌─────────┐                                    │
│  │ NODE 3  │ ← Twazyèm aksyon                   │
│  └─────────┘                                    │
└─────────────────────────────────────────────────┘
```

---

## 6.3 Workflow 1: Notifikasyon Nouvo Kòmand

### Objektif
Lè yon kliyan pase yon kòmand, voye yon imèl bay pwopriyetè boutik la.

### Etap 1: Kreye Webhook Trigger

1. Nan n8n, klike **"Add first step"**
2. Chèche **"Webhook"**
3. Konfigire:
```
HTTP Method: POST
Path: new-order
```
4. Kopye **Webhook URL** la

### Etap 2: Ajoute Node Gmail

1. Klike **"+"** apre Webhook la
2. Chèche **"Gmail"**
3. Konekte kont Gmail ou
4. Konfigire:
```
To: admin@belcheve.com
Subject: Nouvo Kòmand - {{ $json.customer_name }}
Body:
  Nouvo kòmand resevwa!

  Kliyan: {{ $json.customer_name }}
  Imèl: {{ $json.customer_email }}
  Telefòn: {{ $json.customer_phone }}
  Adrès: {{ $json.shipping_address }}

  Total: ${{ $json.total_amount }}
```

### Etap 3: Konekte ak Supabase

Nan Supabase, kreye yon **Database Webhook**:

1. Ale nan **Database > Webhooks**
2. Klike **"Create a new hook"**
3. Konfigire:
```
Name: notify-new-order
Table: orders
Events: INSERT
URL: [Webhook URL ou te kopye nan n8n]
```

### Workflow Konplè

```
[Webhook: Nouvo Kòmand] → [Gmail: Notifye Admin]
```

---

## 6.4 Workflow 2: Imèl Konfirmasyon pou Kliyan

### Objektif
Voye yon imèl konfirmasyon bay kliyan lè yo pase kòmand.

### Konfigirasyon

```
[Webhook: Nouvo Kòmand]
         │
         ▼
[Gmail: Imèl Kliyan]
    │
    │  To: {{ $json.customer_email }}
    │  Subject: Konfirmasyon Kòmand - BèlChevè
    │  Body:
    │    Bonjou {{ $json.customer_name }},
    │
    │    Mèsi paske ou te achte nan BèlChevè!
    │
    │    Nimewo kòmand ou: {{ $json.id }}
    │    Total: ${{ $json.total_amount }}
    │
    │    Nou pral voye pwodui yo nan 3-5 jou ouvrab.
    │
    │    Mèsi!
    │    Ekip BèlChevè
    │
         │
         ▼
[Gmail: Notifye Admin]
```

---

## 6.5 Workflow 3: Rapò Vant Chak Jou

### Objektif
Chak swa a 6pm, jenere yon rapò vant jounen an.

### Etap 1: Cron Trigger

1. Ajoute **"Schedule Trigger"**
2. Konfigire:
```
Trigger Times:
  Mode: Every Day
  Hour: 18
  Minute: 0
  Timezone: America/Port-au-Prince
```

### Etap 2: Query Supabase

1. Ajoute **"Supabase"** node
2. Konekte ak kont ou
3. Konfigire:
```
Operation: Get Many
Table: orders
Filters:
  created_at >= {{ $today }}
```

### Etap 3: Kalkile Total

1. Ajoute **"Code"** node
2. Mete kòd sa a:
```javascript
const orders = $input.all()
const totalSales = orders.reduce((sum, order) =>
  sum + parseFloat(order.json.total_amount), 0
)
const orderCount = orders.length

return [{
  json: {
    date: new Date().toLocaleDateString('fr-HT'),
    total_sales: totalSales.toFixed(2),
    order_count: orderCount
  }
}]
```

### Etap 4: Voye Rapò

```
To: admin@belcheve.com
Subject: Rapò Vant - {{ $json.date }}
Body:
  RAPÒ VANT JOUNAL
  ================

  Dat: {{ $json.date }}

  Kantite Kòmand: {{ $json.order_count }}
  Total Vant: ${{ $json.total_sales }}

  --
  Jenere otomatikman pa sistèm BèlChevè
```

---

## 6.6 Workflow 4: Alèt Envantè Ba

### Objektif
Lè yon pwodui prèske fini, voye alèt.

```
[Schedule: Chak jou 9am]
         │
         ▼
[Supabase: Jwenn pwodui ki gen stock < 10]
         │
         ▼
[IF: Gen pwodui?]
    │
    ├── Wi ──→ [Gmail: Voye alèt]
    │
    └── Non ──→ [Stop]
```

---

# CHAPIT 7: PWOJE PRATIK - BOUTIK ANLIY

## 7.1 Prezantasyon Pwojè BèlChevè

Nou pral kreye yon boutik anliy konplè pou vann pwodui cheve natirèl.

### Fonksyonalite Yo

```
BELCHEVÈ - BOUTIK PWODUI CHEVE
│
├── 🏠 Paj Akèy
│   ├── Hero section ak slogan
│   ├── Pwodui popilè
│   ├── Kategori yo
│   └── Temwanyaj kliyan
│
├── 🛍️ Katalòg Pwodui
│   ├── Lis tout pwodui
│   ├── Filtre pa kategori
│   ├── Rechèch
│   └── Triye pa pri/nòt
│
├── 📦 Paj Detay Pwodui
│   ├── Imaj pwodui
│   ├── Deskripsyon
│   ├── Pri ak pwomosyon
│   ├── Ajoute nan panye
│   └── Pwodui simile
│
├── 🛒 Panye
│   ├── Lis atik yo
│   ├── Chanje kantite
│   ├── Retire atik
│   └── Kalkil total
│
├── 💳 Checkout
│   ├── Enfòmasyon kliyan
│   ├── Adrès livrezon
│   ├── Metòd peman
│   └── Konfirmasyon
│
├── 📖 Konsènan Nou
│   ├── Istwa biznis la
│   ├── Valè nou yo
│   └── Ekip nou
│
└── 📧 Kontak
    ├── Fòmilè mesaj
    ├── Enfòmasyon kontak
    └── Kat lokalizasyon
```

---

## 7.2 Dosye Pwojè Konplè

```
belcheve/
│
├── 📁 src/
│   │
│   ├── 📁 components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── ProductCard.tsx
│   │   ├── CartItem.tsx
│   │   └── Layout.tsx
│   │
│   ├── 📁 pages/
│   │   ├── HomePage.tsx
│   │   ├── ProductsPage.tsx
│   │   ├── ProductDetailPage.tsx
│   │   ├── CartPage.tsx
│   │   ├── CheckoutPage.tsx
│   │   ├── AboutPage.tsx
│   │   └── ContactPage.tsx
│   │
│   ├── 📁 context/
│   │   └── CartContext.tsx
│   │
│   ├── 📁 lib/
│   │   └── supabase.ts
│   │
│   ├── 📁 types/
│   │   └── index.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── 📁 supabase/
│   └── schema.sql
│
├── 📁 public/
│   └── favicon.svg
│
├── .env.example
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

---

## 7.3 Kòd Prensipal Yo

### Tip Done (Types)

```typescript
// src/types/index.ts

export interface Pwodui {
  id: string
  name: string
  name_ht: string
  description_ht: string
  price: number
  original_price?: number
  image: string
  category_id: string
  in_stock: boolean
  benefits_ht: string[]
  rating: number
  reviews_count: number
}

export interface Kategori {
  id: string
  name: string
  name_ht: string
  description_ht: string
  image: string
}

export interface AtikPanye {
  pwodui: Pwodui
  kantite: number
}

export interface Komand {
  id: string
  customer_name: string
  customer_email: string
  customer_phone: string
  shipping_address: string
  shipping_city: string
  total_amount: number
  status: string
  created_at: string
}
```

### Panye Context

```typescript
// src/context/CartContext.tsx

import { createContext, useContext, useState, ReactNode } from 'react'
import { AtikPanye, Pwodui } from '../types'

interface CartContextType {
  atik: AtikPanye[]
  ajouteNanPanye: (pwodui: Pwodui, kantite?: number) => void
  retireNanPanye: (pwodui_id: string) => void
  chanjekantite: (pwodui_id: string, kantite: number) => void
  videPanye: () => void
  totalAtik: number
  totalPri: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [atik, setAtik] = useState<AtikPanye[]>([])

  const ajouteNanPanye = (pwodui: Pwodui, kantite = 1) => {
    setAtik(current => {
      const egzistan = current.find(a => a.pwodui.id === pwodui.id)

      if (egzistan) {
        return current.map(a =>
          a.pwodui.id === pwodui.id
            ? { ...a, kantite: a.kantite + kantite }
            : a
        )
      }

      return [...current, { pwodui, kantite }]
    })
  }

  const retireNanPanye = (pwodui_id: string) => {
    setAtik(current => current.filter(a => a.pwodui.id !== pwodui_id))
  }

  const chanjekantite = (pwodui_id: string, kantite: number) => {
    if (kantite < 1) {
      retireNanPanye(pwodui_id)
      return
    }

    setAtik(current =>
      current.map(a =>
        a.pwodui.id === pwodui_id ? { ...a, kantite } : a
      )
    )
  }

  const videPanye = () => setAtik([])

  const totalAtik = atik.reduce((sum, a) => sum + a.kantite, 0)

  const totalPri = atik.reduce(
    (sum, a) => sum + a.pwodui.price * a.kantite,
    0
  )

  return (
    <CartContext.Provider value={{
      atik,
      ajouteNanPanye,
      retireNanPanye,
      chanjekantite,
      videPanye,
      totalAtik,
      totalPri
    }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart dwe itilize anndan CartProvider')
  }
  return context
}
```

---

# CHAPIT 8: DEPLOYE SIT WEB OU

## 8.1 Prepare pou Deployman

### Tcheke Tout Bagay Fonksyone

```bash
# Kouri pwojè a lokalman
npm run dev

# Verifye pa gen erè nan konsòl
# Teste tout fonksyonalite yo
```

### Build Pwojè a

```bash
# Kreye vèsyon pwodiksyon
npm run build

# Sa kreye dosye 'dist/' ak fichye optimize
```

---

## 8.2 Deploye ak Vercel (Rekòmande)

### Etap 1: Kreye Kont Vercel

1. Ale sou **vercel.com**
2. Klike **"Sign Up"**
3. Konekte ak GitHub

### Etap 2: Enpòte Pwojè

1. Klike **"Add New Project"**
2. Chwazi repozitwa GitHub pwojè ou
3. Vercel ap detekte se yon pwojè Vite

### Etap 3: Konfigire Variab Anviwònman

Nan Vercel dashboard:
1. Ale nan **Settings > Environment Variables**
2. Ajoute:
```
VITE_SUPABASE_URL = https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY = eyJhbGci...
```

### Etap 4: Deploy

1. Klike **"Deploy"**
2. Tann 1-2 minit
3. Ou pral jwenn yon URL tankou: `belcheve.vercel.app`

---

## 8.3 Deploye ak Netlify

### Metòd 1: Drag and Drop

1. Ale sou **netlify.com**
2. Kreye yon kont
3. Trennen dosye `dist/` la sou dashboard la
4. Sit ou anliy!

### Metòd 2: Konekte ak GitHub

1. Klike **"Add new site" > "Import an existing project"**
2. Chwazi GitHub
3. Chwazi repozitwa ou
4. Konfigire:
```
Build command: npm run build
Publish directory: dist
```
5. Ajoute variab anviwònman yo
6. Klike **"Deploy"**

---

## 8.4 Konfigire Domèn Pèsonalize

### Achte Yon Domèn

Ou ka achte domèn nan:
- Namecheap
- GoDaddy
- Google Domains
- Hostinger

### Konekte Domèn nan Vercel

1. Nan Vercel, ale nan **Settings > Domains**
2. Ajoute domèn ou: `belcheve.com`
3. Swiv enstriksyon pou konfigire DNS

### Konfigirasyon DNS

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

---

# CHAPIT 9: KONSÈY AK MEYE PRATIK

## 9.1 Sekirite

### Pwoteje Kle API Ou

```
✅ BON:
- Estoke kle nan variab anviwònman
- Itilize .env files
- Pa janm commit kle nan Git

❌ PA BON:
- Mete kle dirèkteman nan kòd
- Pataje kle service_role piblikman
- Commit fichye .env nan GitHub
```

### Valide Done

```typescript
// Toujou valide done itilizatè anvan voye nan baz done

function valideEmail(email: string): boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

function validePhone(phone: string): boolean {
  // Aksepte fòma Ayisyen: +509 3XXX XXXX
  const regex = /^\+509\s?\d{4}\s?\d{4}$/
  return regex.test(phone)
}
```

---

## 9.2 Pèfòmans

### Optimize Imaj

```typescript
// Itilize imaj optimize

// Pa bon
<img src="big-image-5mb.jpg" />

// Bon - itilize URL ak paramèt gwosè
<img src="https://images.com/photo.jpg?w=400&q=80" />
```

### Lazy Loading

```typescript
// Chaje imaj sèlman lè yo vizib

<img
  src={product.image}
  loading="lazy"
  alt={product.name_ht}
/>
```

### Cache Done

```typescript
// Itilize React Query oswa SWR pou cache

import useSWR from 'swr'

function ProductsPage() {
  const { data, error, isLoading } = useSWR(
    'products',
    jwennPwodui
  )

  // Done yo cache otomatikman
}
```

---

## 9.3 SEO (Optimize pou Motè Rechèch)

### Meta Tags

```html
<!-- nan index.html -->
<head>
  <title>BèlChevè - Pwodui Cheve Natirèl Ayisyen</title>
  <meta name="description" content="Achte pwodui cheve natirèl ki fèt an Ayiti. Lwil maskreti, chanpou, kondisyonè ak plis ankò." />
  <meta name="keywords" content="pwodui cheve, natirèl, Ayiti, lwil maskreti, kokoye" />

  <!-- Open Graph pou rezo sosyal -->
  <meta property="og:title" content="BèlChevè" />
  <meta property="og:description" content="Pwodui cheve natirèl Ayisyen" />
  <meta property="og:image" content="https://belcheve.com/og-image.jpg" />
</head>
```

### URL Klè

```
✅ BON:
/pwodui/lwil-maskreti-ayisyen
/kategori/lwil-natirel

❌ PA BON:
/product/12345-abc
/cat?id=3
```

---

## 9.4 Aksesibilite

### Tèks Altènatif pou Imaj

```html
<!-- Toujou mete alt text -->
<img
  src={product.image}
  alt={`${product.name_ht} - ${product.price} dola`}
/>
```

### Kontra Koulè

```css
/* Asire tèks lizib sou background */

/* Bon */
.button {
  background: #cc4538;
  color: white; /* Bon kontra */
}

/* Pa bon */
.button {
  background: #ffeeee;
  color: #ffcccc; /* Difisil pou li */
}
```

---

# CHAPIT 10: KESYON YO POZE SOUVAN

## K: Konbyen sa koute pou kreye yon sit wèb ak zouti sa yo?

**R:** Ou ka kòmanse gratis!

| Sèvis | Plan Gratis | Plan Peyan |
|-------|-------------|------------|
| Lovable | Wi (limite) | $20/mwa |
| Supabase | Wi (500MB) | $25/mwa |
| n8n | Wi (5 workflow) | $20/mwa |
| Vercel | Wi | $20/mwa |
| **TOTAL** | **$0** | **~$85/mwa** |

---

## K: Èske mwen bezwen konn pwograme?

**R:** Non! Lovable jenere kòd pou ou. Men, konnen kèk baz ka ede ou fè modifikasyon.

---

## K: Konbyen tan sa pran pou kreye yon sit wèb?

**R:**
- Sit senp: 1-2 jou
- Boutik anliy: 3-5 jou
- Aplikasyon konplè: 1-2 semèn

---

## K: Kijan pou m aksepte peman sou sit mwen?

**R:** Ou ka itilize:
- **Stripe** - Kat kredi entènasyonal
- **MonCash** - Peman mobil Ayisyen
- **PayPal** - Peman entènasyonal

---

## K: Kisa k pase si sit mwen gen erè?

**R:**
1. Gade mesaj erè a nan konsòl navigatè (F12)
2. Tcheke done ou nan Supabase
3. Verifye kle API yo kòrèk
4. Mande èd nan kominote Lovable/Supabase

---

## K: Kijan pou m ajoute plis fonksyonalite?

**R:** Mande Lovable! Egzanp:
```
Ajoute yon sistèm revizyon pwodui ak 5 zetwal
```

---

## K: Èske sit mwen an sekirite?

**R:** Wi, si ou:
- Itilize RLS nan Supabase
- Pa pataje kle service_role
- Valide done itilizatè
- Itilize HTTPS (Vercel/Netlify fè sa otomatikman)

---

# KONKLIZYON

Felisitasyon! Ou fini liv atelye sa a! 🎉

Kounye a ou konnen:

✅ Kijan pou itilize **Lovable** pou kreye sit wèb
✅ Kijan pou estoke done ak **Supabase**
✅ Kijan pou otomatize ak **n8n**
✅ Kijan pou deploye sit ou anliy

## Pwochen Etap Ou

1. **Pratike** - Kreye pwòp pwojè pa ou
2. **Eksperimante** - Eseye nouvo fonksyonalite
3. **Aprann Plis** - Li dokimantasyon ofisyèl yo
4. **Pataje** - Ede lòt moun aprann

## Resous Siplemantè

- **Lovable:** docs.lovable.dev
- **Supabase:** supabase.com/docs
- **n8n:** docs.n8n.io
- **Tailwind CSS:** tailwindcss.com

---

**Kreye ak lanmou pou kominote Ayisyen an** 🇭🇹

*Si liv sa a te ede ou, pataje l ak lòt moun!*

---

© 2024 Atelye Teknoloji Ayisyen
