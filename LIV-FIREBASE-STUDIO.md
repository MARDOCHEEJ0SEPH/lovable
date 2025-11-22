# LIV FIREBASE STUDIO AVANSE

## Kreye Aplikasyon Wèb Modèn ak Firebase Studio

**Otè:** Atelye Teknoloji Ayisyen
**Vèsyon:** 1.0
**Dat:** 2024

---

# TAB MATYÈ

1. [Entwodiksyon nan Firebase Studio](#chapit-1-entwodiksyon-nan-firebase-studio)
2. [Konfigirasyon ak Premye Pwojè](#chapit-2-konfigirasyon-ak-premye-pwoje)
3. [Firebase Authentication](#chapit-3-firebase-authentication)
4. [Cloud Firestore Database](#chapit-4-cloud-firestore-database)
5. [Firebase Storage](#chapit-5-firebase-storage)
6. [Firebase Hosting](#chapit-6-firebase-hosting)
7. [Cloud Functions](#chapit-7-cloud-functions)
8. [Firebase Analytics](#chapit-8-firebase-analytics)
9. [Sekirite ak Règ](#chapit-9-sekirite-ak-reg)
10. [Pwojè Pratik Konplè](#chapit-10-pwoje-pratik-konple)
11. [Teknik Avanse](#chapit-11-teknik-avanse)
12. [Deployman ak Pwodiksyon](#chapit-12-deployman-ak-pwodiksyon)

---

# CHAPIT 1: ENTWODIKSYON NAN FIREBASE STUDIO

## 1.1 Kisa Firebase Studio Ye?

**Firebase Studio** se yon platfòm devlopman konplè Google kreye pou ede devlopè kreye aplikasyon wèb ak mobil rapid. Li konbine plizyè sèvis pwisan nan yon sèl platfòm.

### Avantaj Firebase Studio

| Avantaj | Deskripsyon |
|---------|-------------|
| **Rapid** | Kreye aplikasyon nan kèk èdtan |
| **Eskalabl** | Grandi ak aplikasyon ou otomatikman |
| **Sekirize** | Règ sekirite entegre |
| **Gratis pou Kòmanse** | Plan Spark gratis |
| **AI Asistans** | Gemini AI pou ede w kode |

## 1.2 Sèvis Firebase Studio Yo

```
FIREBASE STUDIO
│
├── OTANTIFIKASYON (Authentication)
│   ├── Email/Password
│   ├── Google Sign-In
│   ├── Facebook Login
│   ├── Phone Authentication
│   └── Anonymous Auth
│
├── BAZ DONE (Database)
│   ├── Cloud Firestore (NoSQL)
│   └── Realtime Database
│
├── ESTOKAJ (Storage)
│   └── Cloud Storage pou fichye/imaj
│
├── HOSTING
│   ├── Static Hosting
│   └── Dynamic Hosting ak SSR
│
├── FONKSYON (Functions)
│   └── Cloud Functions (serverless)
│
├── ANALITIK (Analytics)
│   ├── Google Analytics
│   └── Crashlytics
│
└── MESAJRI (Messaging)
    └── Cloud Messaging (Push notifications)
```

## 1.3 Kiyès Ki Ta Dwe Itilize Firebase Studio?

- **Devlopè Endepandan** - Kreye MVP rapid
- **Ti Biznis** - Aplikasyon san bezwen sèvè
- **Startup** - Eskale rapid san enfraskrikti konplike
- **Etidyan** - Aprann devlopman modèn
- **Ekip** - Kolaborasyon fasil

## 1.4 Pri ak Plan Firebase

| Plan | Pri | Limit |
|------|-----|-------|
| **Spark (Gratis)** | $0/mwa | 1GB Firestore, 5GB Storage, 10GB Hosting |
| **Blaze (Pay-as-you-go)** | Peman pa itilizasyon | San limit |

---

# CHAPIT 2: KONFIGIRASYON AK PREMYE PWOJE

## 2.1 Kreye Kont Firebase

### Etap 1: Ale sou Firebase Console

1. Ouvri navigatè ou
2. Ale sou **console.firebase.google.com**
3. Konekte ak kont Google ou

### Etap 2: Kreye Nouvo Pwojè

1. Klike **"Create a project"** oswa **"Add project"**
2. Bay pwojè a yon non: `app-mwen`
3. Chwazi si ou vle Google Analytics (rekòmande)
4. Klike **"Create project"**
5. Tann 30-60 segonn

## 2.2 Ajoute Firebase nan Aplikasyon Wèb

### Etap 1: Anrejistre Aplikasyon

1. Nan Firebase Console, klike sou ikòn **</>** (Web)
2. Bay aplikasyon an yon non: `app-web-mwen`
3. Tcheke **"Also set up Firebase Hosting"** (si ou vle)
4. Klike **"Register app"**

### Etap 2: Kopye Konfigirasyon

Firebase pral ba ou kòd konfigirasyon:

```javascript
// firebaseConfig.js
const firebaseConfig = {
  apiKey: "AIzaSyD...",
  authDomain: "app-mwen.firebaseapp.com",
  projectId: "app-mwen",
  storageBucket: "app-mwen.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123",
  measurementId: "G-XXXXXXXXXX"
};
```

## 2.3 Enstale Firebase nan Pwojè

### Ak npm (Rekòmande)

```bash
# Kreye nouvo pwojè React/Vite
npm create vite@latest app-mwen -- --template react-ts
cd app-mwen

# Enstale Firebase
npm install firebase

# Enstale Firebase CLI
npm install -g firebase-tools

# Konekte ak kont Firebase
firebase login
```

### Konfigirasyon Pwojè

Kreye fichye `src/lib/firebase.ts`:

```typescript
// src/lib/firebase.ts
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
}

// Inisyalize Firebase
const app = initializeApp(firebaseConfig)

// Ekspòte sèvis yo
export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)

export default app
```

### Fichye .env

```bash
# .env
VITE_FIREBASE_API_KEY=AIzaSyD...
VITE_FIREBASE_AUTH_DOMAIN=app-mwen.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=app-mwen
VITE_FIREBASE_STORAGE_BUCKET=app-mwen.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

---

# CHAPIT 3: FIREBASE AUTHENTICATION

## 3.1 Kisa Authentication Ye?

**Authentication** se pwosesis pou verifye idantite itilizatè yo. Firebase Authentication sipòte plizyè metòd:

```
METÒD OTANTIFIKASYON
│
├── Email/Password ← Pi komen
├── Google Sign-In ← Pi fasil
├── Facebook Login
├── Twitter/X Login
├── GitHub Login
├── Phone Number (SMS)
├── Anonymous ← Pou envite
└── Custom Auth ← Pou sistèm pèsonalize
```

## 3.2 Aktive Metòd Otantifikasyon

### Nan Firebase Console

1. Ale nan **Authentication > Sign-in method**
2. Klike sou metòd ou vle aktive
3. Mete **Enable** sou **On**
4. Klike **Save**

## 3.3 Enskripsyon ak Email/Password

### Kreye Nouvo Itilizatè

```typescript
// src/lib/auth.ts
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User
} from 'firebase/auth'
import { auth } from './firebase'

// Enskri nouvo itilizatè
export async function enskri(email: string, modpas: string) {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      modpas
    )
    return userCredential.user
  } catch (error: any) {
    // Jere erè yo
    switch (error.code) {
      case 'auth/email-already-in-use':
        throw new Error('Imèl sa a deja itilize')
      case 'auth/weak-password':
        throw new Error('Modpas la twò fèb (6 karaktè minimòm)')
      case 'auth/invalid-email':
        throw new Error('Imèl la pa valid')
      default:
        throw new Error('Erè nan enskripsyon')
    }
  }
}

// Konekte itilizatè
export async function konekte(email: string, modpas: string) {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      modpas
    )
    return userCredential.user
  } catch (error: any) {
    switch (error.code) {
      case 'auth/user-not-found':
        throw new Error('Itilizatè sa a pa egziste')
      case 'auth/wrong-password':
        throw new Error('Modpas la pa kòrèk')
      default:
        throw new Error('Erè nan koneksyon')
    }
  }
}

// Dekonekte itilizatè
export async function dekonekte() {
  await signOut(auth)
}

// Gade eta otantifikasyon
export function gadeEtaOtantifikasyon(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback)
}
```

## 3.4 Koneksyon ak Google

### Aktive Google Sign-In

1. Nan Firebase Console, ale nan **Authentication > Sign-in method**
2. Klike **Google**
3. Aktive l
4. Ajoute **Support email**
5. Klike **Save**

### Kòd pou Google Sign-In

```typescript
// src/lib/auth.ts
import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect
} from 'firebase/auth'
import { auth } from './firebase'

const googleProvider = new GoogleAuthProvider()

// Konekte ak Google (Popup)
export async function konekteAkGoogle() {
  try {
    const result = await signInWithPopup(auth, googleProvider)
    return result.user
  } catch (error: any) {
    if (error.code === 'auth/popup-closed-by-user') {
      throw new Error('Ou fèmen fenèt la')
    }
    throw new Error('Erè nan koneksyon Google')
  }
}

// Konekte ak Google (Redirect - pi bon pou mobil)
export async function konekteAkGoogleRedirect() {
  await signInWithRedirect(auth, googleProvider)
}
```

## 3.5 Konpozan React pou Otantifikasyon

### Auth Context

```typescript
// src/context/AuthContext.tsx
import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { User } from 'firebase/auth'
import { gadeEtaOtantifikasyon } from '../lib/auth'

interface AuthContextType {
  itilizate: User | null
  loading: boolean
}

const AuthContext = createContext<AuthContextType>({
  itilizate: null,
  loading: true
})

export function AuthProvider({ children }: { children: ReactNode }) {
  const [itilizate, setItilizate] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = gadeEtaOtantifikasyon((user) => {
      setItilizate(user)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  return (
    <AuthContext.Provider value={{ itilizate, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
```

### Fòmilè Enskripsyon

```typescript
// src/components/RegisterForm.tsx
import { useState } from 'react'
import { enskri, konekteAkGoogle } from '../lib/auth'

export function RegisterForm() {
  const [email, setEmail] = useState('')
  const [modpas, setModpas] = useState('')
  const [erè, setErè] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErè('')
    setLoading(true)

    try {
      await enskri(email, modpas)
      // Rediksyon apre siksè
    } catch (error: any) {
      setErè(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleGoogle = async () => {
    try {
      await konekteAkGoogle()
    } catch (error: any) {
      setErè(error.message)
    }
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-6">Kreye Kont</h2>

      {erè && (
        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
          {erè}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1">Adrès Imèl</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1">Modpas</label>
          <input
            type="password"
            value={modpas}
            onChange={(e) => setModpas(e.target.value)}
            className="w-full border p-2 rounded"
            minLength={6}
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          {loading ? 'Ap enskri...' : 'Enskri'}
        </button>
      </form>

      <div className="my-4 text-center text-gray-500">oswa</div>

      <button
        onClick={handleGoogle}
        className="w-full border border-gray-300 py-2 rounded flex items-center justify-center gap-2 hover:bg-gray-50"
      >
        <img src="/google-icon.svg" alt="Google" className="w-5 h-5" />
        Kontinye ak Google
      </button>
    </div>
  )
}
```

## 3.6 Pwoteje Wout yo (Protected Routes)

```typescript
// src/components/ProtectedRoute.tsx
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { itilizate, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!itilizate) {
    return <Navigate to="/login" replace />
  }

  return <>{children}</>
}

// Itilizasyon nan App.tsx
// <Route path="/dashboard" element={
//   <ProtectedRoute>
//     <Dashboard />
//   </ProtectedRoute>
// } />
```

---

# CHAPIT 4: CLOUD FIRESTORE DATABASE

## 4.1 Kisa Firestore Ye?

**Cloud Firestore** se yon baz done NoSQL fleksib ki senkronize done an tan reyèl atravè tout aparèy kliyan yo.

### Estrikti Firestore

```
FIRESTORE
│
├── Collection: "users" (Koleksyon itilizatè)
│   ├── Document: "user1"
│   │   ├── name: "Jean"
│   │   ├── email: "jean@email.com"
│   │   └── createdAt: Timestamp
│   │
│   └── Document: "user2"
│       ├── name: "Marie"
│       └── email: "marie@email.com"
│
├── Collection: "products" (Koleksyon pwodui)
│   ├── Document: "prod1"
│   │   ├── name: "Lwil Kokoye"
│   │   ├── price: 15.99
│   │   └── stock: 100
│   │
│   └── Document: "prod2"
│       └── ...
│
└── Collection: "orders" (Koleksyon kòmand)
    └── ...
```

## 4.2 Operasyon Baz Done

### Kreye/Ajoute Done

```typescript
// src/lib/database.ts
import {
  collection,
  doc,
  addDoc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore'
import { db } from './firebase'

// Interface pou pwodui
interface Pwodui {
  id?: string
  name: string
  nameHt: string
  price: number
  description?: string
  image?: string
  stock: number
  category: string
  createdAt?: any
}

// AJOUTE nouvo pwodui (ID otomatik)
export async function ajoutePwodui(pwodui: Omit<Pwodui, 'id'>) {
  const docRef = await addDoc(collection(db, 'products'), {
    ...pwodui,
    createdAt: serverTimestamp()
  })
  return docRef.id
}

// AJOUTE ak ID espesifik
export async function ajoutePwoduiAkId(id: string, pwodui: Omit<Pwodui, 'id'>) {
  await setDoc(doc(db, 'products', id), {
    ...pwodui,
    createdAt: serverTimestamp()
  })
}
```

### Li Done

```typescript
// JWENN yon sèl dokiman
export async function jwennPwodui(id: string): Promise<Pwodui | null> {
  const docSnap = await getDoc(doc(db, 'products', id))

  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as Pwodui
  }

  return null
}

// JWENN tout pwodui yo
export async function jwennToutPwodui(): Promise<Pwodui[]> {
  const querySnapshot = await getDocs(collection(db, 'products'))

  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  })) as Pwodui[]
}

// JWENN ak filtre
export async function jwennPwoduiPaKategori(kategori: string): Promise<Pwodui[]> {
  const q = query(
    collection(db, 'products'),
    where('category', '==', kategori),
    orderBy('createdAt', 'desc')
  )

  const querySnapshot = await getDocs(q)

  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  })) as Pwodui[]
}

// JWENN ak plizyè kondisyon
export async function jwennPwoduiAnStok(kategori: string, maxPri: number): Promise<Pwodui[]> {
  const q = query(
    collection(db, 'products'),
    where('category', '==', kategori),
    where('stock', '>', 0),
    where('price', '<=', maxPri),
    orderBy('price', 'asc'),
    limit(10)
  )

  const querySnapshot = await getDocs(q)

  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  })) as Pwodui[]
}
```

### Mete Ajou Done

```typescript
// METE AJOU yon dokiman
export async function meteAjouPwodui(id: string, updates: Partial<Pwodui>) {
  await updateDoc(doc(db, 'products', id), {
    ...updates,
    updatedAt: serverTimestamp()
  })
}

// METE AJOU stock
export async function redwiStock(id: string, kantite: number) {
  const pwodui = await jwennPwodui(id)
  if (pwodui) {
    await updateDoc(doc(db, 'products', id), {
      stock: pwodui.stock - kantite
    })
  }
}
```

### Efase Done

```typescript
// EFASE yon dokiman
export async function efasePwodui(id: string) {
  await deleteDoc(doc(db, 'products', id))
}
```

## 4.3 Done an Tan Reyèl (Realtime)

```typescript
// KOUTE chanjman an tan reyèl
export function koutePwodui(callback: (pwodui: Pwodui[]) => void) {
  const q = query(
    collection(db, 'products'),
    orderBy('createdAt', 'desc')
  )

  // Retounen fonksyon pou dezabòne
  return onSnapshot(q, (querySnapshot) => {
    const pwodui = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Pwodui[]

    callback(pwodui)
  })
}

// Itilizasyon nan React
// useEffect(() => {
//   const unsubscribe = koutePwodui((data) => {
//     setPwodui(data)
//   })
//   return () => unsubscribe()
// }, [])
```

## 4.4 Sous-Koleksyon (Subcollections)

```typescript
// Estrikti ak sous-koleksyon
// users/{userId}/orders/{orderId}

// AJOUTE kòmand pou yon itilizatè
export async function ajouteKomand(userId: string, komandData: any) {
  const orderRef = await addDoc(
    collection(db, 'users', userId, 'orders'),
    {
      ...komandData,
      createdAt: serverTimestamp()
    }
  )
  return orderRef.id
}

// JWENN kòmand yon itilizatè
export async function jwennKomandItilizatè(userId: string) {
  const q = query(
    collection(db, 'users', userId, 'orders'),
    orderBy('createdAt', 'desc')
  )

  const querySnapshot = await getDocs(q)

  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }))
}
```

## 4.5 Tranzaksyon ak Batch

```typescript
import { runTransaction, writeBatch } from 'firebase/firestore'

// TRANZAKSYON - pou operasyon atomik
export async function transferStock(fromId: string, toId: string, kantite: number) {
  await runTransaction(db, async (transaction) => {
    const fromDoc = await transaction.get(doc(db, 'products', fromId))
    const toDoc = await transaction.get(doc(db, 'products', toId))

    if (!fromDoc.exists() || !toDoc.exists()) {
      throw new Error('Pwodui pa egziste')
    }

    const fromStock = fromDoc.data().stock
    if (fromStock < kantite) {
      throw new Error('Pa gen ase stock')
    }

    transaction.update(doc(db, 'products', fromId), {
      stock: fromStock - kantite
    })

    transaction.update(doc(db, 'products', toId), {
      stock: toDoc.data().stock + kantite
    })
  })
}

// BATCH - pou plizyè operasyon
export async function ajoutePlizyèPwodui(pwodui: Omit<Pwodui, 'id'>[]) {
  const batch = writeBatch(db)

  pwodui.forEach(p => {
    const docRef = doc(collection(db, 'products'))
    batch.set(docRef, {
      ...p,
      createdAt: serverTimestamp()
    })
  })

  await batch.commit()
}
```

---

# CHAPIT 5: FIREBASE STORAGE

## 5.1 Kisa Firebase Storage Ye?

**Firebase Storage** se yon sèvis pou estoke ak sèvi fichye tankou imaj, videyo, ak dokiman.

## 5.2 Upload Fichye

```typescript
// src/lib/storage.ts
import {
  ref,
  uploadBytes,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
  listAll
} from 'firebase/storage'
import { storage } from './firebase'

// UPLOAD senp
export async function uploadFichye(file: File, path: string): Promise<string> {
  const storageRef = ref(storage, path)
  await uploadBytes(storageRef, file)
  const url = await getDownloadURL(storageRef)
  return url
}

// UPLOAD imaj pwodui
export async function uploadImajPwodui(file: File, productId: string): Promise<string> {
  const extension = file.name.split('.').pop()
  const path = `products/${productId}/main.${extension}`
  return await uploadFichye(file, path)
}

// UPLOAD ak pwogrè
export function uploadFichyeAkProgre(
  file: File,
  path: string,
  onProgress: (progress: number) => void,
  onComplete: (url: string) => void,
  onError: (error: Error) => void
) {
  const storageRef = ref(storage, path)
  const uploadTask = uploadBytesResumable(storageRef, file)

  uploadTask.on('state_changed',
    (snapshot) => {
      const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100
      onProgress(progress)
    },
    (error) => {
      onError(error)
    },
    async () => {
      const url = await getDownloadURL(uploadTask.snapshot.ref)
      onComplete(url)
    }
  )

  return uploadTask
}
```

## 5.3 Download ak Efase Fichye

```typescript
// JWENN URL download
export async function jwennUrlFichye(path: string): Promise<string> {
  const storageRef = ref(storage, path)
  return await getDownloadURL(storageRef)
}

// EFASE fichye
export async function efaseFichye(path: string) {
  const storageRef = ref(storage, path)
  await deleteObject(storageRef)
}

// LIS tout fichye nan yon dosye
export async function lisFichyeNanDosye(path: string) {
  const storageRef = ref(storage, path)
  const result = await listAll(storageRef)

  const urls = await Promise.all(
    result.items.map(item => getDownloadURL(item))
  )

  return urls
}
```

## 5.4 Konpozan Upload Imaj

```typescript
// src/components/ImageUploader.tsx
import { useState, useRef } from 'react'
import { uploadFichyeAkProgre } from '../lib/storage'

interface ImageUploaderProps {
  onUpload: (url: string) => void
  path: string
}

export function ImageUploader({ onUpload, path }: ImageUploaderProps) {
  const [progress, setProgress] = useState(0)
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Verifye tip fichye
    if (!file.type.startsWith('image/')) {
      alert('Tanpri chwazi yon imaj')
      return
    }

    // Verifye gwosè (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      alert('Imaj la twò gwo (5MB maksimòm)')
      return
    }

    // Montre preview
    const reader = new FileReader()
    reader.onload = () => setPreview(reader.result as string)
    reader.readAsDataURL(file)

    // Upload
    setUploading(true)
    uploadFichyeAkProgre(
      file,
      `${path}/${Date.now()}-${file.name}`,
      (p) => setProgress(p),
      (url) => {
        setUploading(false)
        onUpload(url)
      },
      (error) => {
        setUploading(false)
        alert('Erè nan upload: ' + error.message)
      }
    )
  }

  return (
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
      {preview ? (
        <div className="mb-4">
          <img
            src={preview}
            alt="Preview"
            className="max-h-48 mx-auto rounded"
          />
        </div>
      ) : (
        <div className="mb-4">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
      )}

      {uploading && (
        <div className="mb-4">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-500 mt-1">{Math.round(progress)}%</p>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />

      <button
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {uploading ? 'Ap upload...' : 'Chwazi Imaj'}
      </button>
    </div>
  )
}
```

---

# CHAPIT 6: FIREBASE HOSTING

## 6.1 Kisa Firebase Hosting Ye?

**Firebase Hosting** se yon sèvis pou deploy sit wèb estatik ak dinamik ak CDN global rapid.

## 6.2 Konfigirasyon Hosting

### Etap 1: Inisyalize Firebase Hosting

```bash
# Nan dosye pwojè ou
firebase init hosting
```

Reponn kesyon yo:
- **What do you want to use as your public directory?** → `dist`
- **Configure as a single-page app?** → `Yes`
- **Set up automatic builds with GitHub?** → `Yes` (opsyonèl)

### Etap 2: firebase.json

```json
{
  "hosting": {
    "public": "dist",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ],
    "headers": [
      {
        "source": "**/*.@(jpg|jpeg|gif|png|svg|webp)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "max-age=31536000"
          }
        ]
      },
      {
        "source": "**/*.@(js|css)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "max-age=31536000"
          }
        ]
      }
    ]
  }
}
```

## 6.3 Deploy Sit Wèb La

```bash
# Build pwojè a
npm run build

# Deploy nan Firebase
firebase deploy --only hosting

# Deploy nan yon kanal preview (pou teste)
firebase hosting:channel:deploy preview-branch
```

## 6.4 Domèn Pèsonalize

### Nan Firebase Console

1. Ale nan **Hosting**
2. Klike **"Add custom domain"**
3. Antre domèn ou: `belcheve.com`
4. Swiv enstriksyon pou konfigire DNS

### Konfigirasyon DNS

```
Type: A
Name: @
Value: 151.101.1.195
       151.101.65.195

Type: CNAME
Name: www
Value: belcheve.web.app
```

---

# CHAPIT 7: CLOUD FUNCTIONS

## 7.1 Kisa Cloud Functions Ye?

**Cloud Functions** se yon sèvis serverless ki pèmèt ou kouri kòd backend san jere sèvè.

## 7.2 Konfigirasyon Cloud Functions

```bash
# Inisyalize functions
firebase init functions

# Chwazi TypeScript
```

### Estrikti Dosye

```
functions/
├── src/
│   └── index.ts
├── package.json
└── tsconfig.json
```

## 7.3 Fonksyon HTTP

```typescript
// functions/src/index.ts
import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'

admin.initializeApp()

// Fonksyon HTTP senp
export const bonjou = functions.https.onRequest((req, res) => {
  res.send('Bonjou Ayiti!')
})

// API Endpoint
export const api = functions.https.onRequest(async (req, res) => {
  // CORS
  res.set('Access-Control-Allow-Origin', '*')

  if (req.method === 'OPTIONS') {
    res.set('Access-Control-Allow-Methods', 'GET, POST')
    res.set('Access-Control-Allow-Headers', 'Content-Type')
    res.status(204).send('')
    return
  }

  if (req.method === 'GET') {
    const products = await admin.firestore()
      .collection('products')
      .get()

    const data = products.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))

    res.json(data)
  }

  if (req.method === 'POST') {
    const product = req.body
    const docRef = await admin.firestore()
      .collection('products')
      .add(product)

    res.json({ id: docRef.id })
  }
})
```

## 7.4 Fonksyon Triggered (Deklanché)

```typescript
// Lè yon nouvo itilizatè kreye
export const onUserCreated = functions.auth.user().onCreate(async (user) => {
  // Kreye profil itilizatè
  await admin.firestore()
    .collection('users')
    .doc(user.uid)
    .set({
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    })

  // Voye imèl byenvini
  console.log(`Nouvo itilizatè kreye: ${user.email}`)
})

// Lè yon kòmand kreye
export const onOrderCreated = functions.firestore
  .document('orders/{orderId}')
  .onCreate(async (snap, context) => {
    const order = snap.data()
    const orderId = context.params.orderId

    // Voye notifikasyon imèl
    // await sendOrderConfirmation(order)

    // Mete ajou stock pwodui yo
    for (const item of order.items) {
      await admin.firestore()
        .collection('products')
        .doc(item.productId)
        .update({
          stock: admin.firestore.FieldValue.increment(-item.quantity)
        })
    }

    console.log(`Nouvo kòmand: ${orderId}`)
  })

// Lè yon pwodui modifye
export const onProductUpdated = functions.firestore
  .document('products/{productId}')
  .onUpdate(async (change, context) => {
    const before = change.before.data()
    const after = change.after.data()

    // Verifye si stock vin ba
    if (after.stock <= 5 && before.stock > 5) {
      // Voye alèt
      console.log(`Alèt: Stock ba pou ${after.name}`)
    }
  })
```

## 7.5 Fonksyon Pwograme (Scheduled)

```typescript
// Kouri chak jou a 6pm
export const dailyReport = functions.pubsub
  .schedule('0 18 * * *')
  .timeZone('America/Port-au-Prince')
  .onRun(async (context) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const orders = await admin.firestore()
      .collection('orders')
      .where('createdAt', '>=', today)
      .get()

    const totalSales = orders.docs.reduce((sum, doc) => {
      return sum + doc.data().totalAmount
    }, 0)

    console.log(`Rapò jounal: ${orders.size} kòmand, $${totalSales} total`)

    // Voye rapò pa imèl
    // await sendDailyReport(orders.size, totalSales)
  })

// Netwaye done ansyen chak semèn
export const weeklyCleanup = functions.pubsub
  .schedule('0 3 * * 0')  // Chak dimanch a 3am
  .onRun(async (context) => {
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const oldDocs = await admin.firestore()
      .collection('logs')
      .where('createdAt', '<', thirtyDaysAgo)
      .get()

    const batch = admin.firestore().batch()
    oldDocs.docs.forEach(doc => batch.delete(doc.ref))
    await batch.commit()

    console.log(`Netwaye ${oldDocs.size} ansyen dokiman`)
  })
```

## 7.6 Deploy Functions

```bash
# Deploy tout fonksyon
firebase deploy --only functions

# Deploy yon sèl fonksyon
firebase deploy --only functions:onOrderCreated
```

---

# CHAPIT 8: FIREBASE ANALYTICS

## 8.1 Konfigirasyon Analytics

```typescript
// src/lib/analytics.ts
import { getAnalytics, logEvent } from 'firebase/analytics'
import app from './firebase'

const analytics = getAnalytics(app)

// Log evènman pèsonalize
export function logCustomEvent(eventName: string, params?: object) {
  logEvent(analytics, eventName, params)
}

// Log lè moun wè yon pwodui
export function logViewProduct(product: any) {
  logEvent(analytics, 'view_item', {
    currency: 'USD',
    value: product.price,
    items: [{
      item_id: product.id,
      item_name: product.name,
      price: product.price
    }]
  })
}

// Log lè moun ajoute nan panye
export function logAddToCart(product: any, quantity: number) {
  logEvent(analytics, 'add_to_cart', {
    currency: 'USD',
    value: product.price * quantity,
    items: [{
      item_id: product.id,
      item_name: product.name,
      price: product.price,
      quantity: quantity
    }]
  })
}

// Log lè moun achte
export function logPurchase(orderId: string, total: number, items: any[]) {
  logEvent(analytics, 'purchase', {
    transaction_id: orderId,
    currency: 'USD',
    value: total,
    items: items.map(item => ({
      item_id: item.productId,
      item_name: item.name,
      price: item.price,
      quantity: item.quantity
    }))
  })
}

// Log rechèch
export function logSearch(searchTerm: string) {
  logEvent(analytics, 'search', {
    search_term: searchTerm
  })
}
```

---

# CHAPIT 9: SEKIRITE AK RÈG

## 9.1 Règ Firestore

```javascript
// firestore.rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Fonksyon itil
    function isAuthenticated() {
      return request.auth != null;
    }

    function isOwner(userId) {
      return request.auth.uid == userId;
    }

    function isAdmin() {
      return request.auth.token.admin == true;
    }

    // Règ pou pwodui
    match /products/{productId} {
      // Tout moun ka li
      allow read: if true;

      // Sèlman admin ka ekri
      allow write: if isAdmin();
    }

    // Règ pou itilizatè
    match /users/{userId} {
      // Itilizatè ka li pwòp done yo
      allow read: if isOwner(userId);

      // Itilizatè ka modifye pwòp done yo
      allow update: if isOwner(userId);

      // Sèlman sistem ka kreye
      allow create: if isAuthenticated();
    }

    // Règ pou kòmand
    match /orders/{orderId} {
      // Itilizatè ka li pwòp kòmand yo
      allow read: if isAuthenticated() &&
        (resource.data.userId == request.auth.uid || isAdmin());

      // Itilizatè otantifye ka kreye kòmand
      allow create: if isAuthenticated() &&
        request.resource.data.userId == request.auth.uid;

      // Sèlman admin ka modifye
      allow update: if isAdmin();
    }

    // Règ pou kòmand itilizatè (sous-koleksyon)
    match /users/{userId}/orders/{orderId} {
      allow read, write: if isOwner(userId);
    }
  }
}
```

## 9.2 Règ Storage

```javascript
// storage.rules
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {

    // Fonksyon itil
    function isAuthenticated() {
      return request.auth != null;
    }

    function isImage() {
      return request.resource.contentType.matches('image/.*');
    }

    function isUnder5MB() {
      return request.resource.size < 5 * 1024 * 1024;
    }

    // Imaj pwodui
    match /products/{productId}/{fileName} {
      allow read: if true;
      allow write: if isAuthenticated() && isImage() && isUnder5MB();
    }

    // Avatar itilizatè
    match /users/{userId}/avatar/{fileName} {
      allow read: if true;
      allow write: if request.auth.uid == userId && isImage() && isUnder5MB();
    }

    // Dokiman prive
    match /private/{userId}/{document=**} {
      allow read, write: if request.auth.uid == userId;
    }
  }
}
```

## 9.3 Deploy Règ yo

```bash
# Deploy règ Firestore
firebase deploy --only firestore:rules

# Deploy règ Storage
firebase deploy --only storage:rules

# Deploy tout
firebase deploy --only firestore:rules,storage:rules
```

---

# CHAPIT 10: PWOJE PRATIK KONPLE

## 10.1 Aplikasyon Boutik Konplè

### Estrikti Pwojè

```
boutik-firebase/
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── ProductCard.tsx
│   │   ├── ProductList.tsx
│   │   ├── Cart.tsx
│   │   ├── CartItem.tsx
│   │   ├── Checkout.tsx
│   │   ├── LoginForm.tsx
│   │   ├── RegisterForm.tsx
│   │   ├── ImageUploader.tsx
│   │   └── ProtectedRoute.tsx
│   │
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── ProductsPage.tsx
│   │   ├── ProductDetailPage.tsx
│   │   ├── CartPage.tsx
│   │   ├── CheckoutPage.tsx
│   │   ├── OrdersPage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   └── AdminPage.tsx
│   │
│   ├── context/
│   │   ├── AuthContext.tsx
│   │   └── CartContext.tsx
│   │
│   ├── lib/
│   │   ├── firebase.ts
│   │   ├── auth.ts
│   │   ├── database.ts
│   │   ├── storage.ts
│   │   └── analytics.ts
│   │
│   ├── types/
│   │   └── index.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── functions/
│   └── src/
│       └── index.ts
│
├── firebase.json
├── firestore.rules
├── storage.rules
├── .env
└── package.json
```

### 10.2 Types

```typescript
// src/types/index.ts
export interface User {
  uid: string
  email: string
  displayName: string | null
  photoURL: string | null
  isAdmin?: boolean
}

export interface Product {
  id: string
  name: string
  nameHt: string
  description: string
  descriptionHt: string
  price: number
  originalPrice?: number
  image: string
  images?: string[]
  category: string
  stock: number
  rating?: number
  reviewsCount?: number
  benefits?: string[]
  createdAt: Date
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Order {
  id: string
  userId: string
  items: OrderItem[]
  totalAmount: number
  shippingCost: number
  customerName: string
  customerEmail: string
  customerPhone: string
  shippingAddress: string
  shippingCity: string
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  createdAt: Date
}

export interface OrderItem {
  productId: string
  productName: string
  price: number
  quantity: number
}
```

### 10.3 App.tsx Konplè

```typescript
// src/App.tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { ProtectedRoute } from './components/ProtectedRoute'

// Pages
import { HomePage } from './pages/HomePage'
import { ProductsPage } from './pages/ProductsPage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { CartPage } from './pages/CartPage'
import { CheckoutPage } from './pages/CheckoutPage'
import { OrdersPage } from './pages/OrdersPage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'
import { AdminPage } from './pages/AdminPage'

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/products/:id" element={<ProductDetailPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                {/* Wout pwoteje */}
                <Route path="/checkout" element={
                  <ProtectedRoute>
                    <CheckoutPage />
                  </ProtectedRoute>
                } />

                <Route path="/orders" element={
                  <ProtectedRoute>
                    <OrdersPage />
                  </ProtectedRoute>
                } />

                <Route path="/admin" element={
                  <ProtectedRoute adminOnly>
                    <AdminPage />
                  </ProtectedRoute>
                } />
              </Routes>
            </main>

            <Footer />
          </div>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
```

### 10.4 CartContext Konplè

```typescript
// src/context/CartContext.tsx
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { Product, CartItem } from '../types'

interface CartContextType {
  items: CartItem[]
  addToCart: (product: Product, quantity?: number) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  totalItems: number
  totalPrice: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    // Chaje depi localStorage
    const saved = localStorage.getItem('cart')
    return saved ? JSON.parse(saved) : []
  })

  // Sove nan localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items))
  }, [items])

  const addToCart = (product: Product, quantity = 1) => {
    setItems(current => {
      const existing = current.find(item => item.product.id === product.id)

      if (existing) {
        return current.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }

      return [...current, { product, quantity }]
    })
  }

  const removeFromCart = (productId: string) => {
    setItems(current => current.filter(item => item.product.id !== productId))
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(productId)
      return
    }

    setItems(current =>
      current.map(item =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      )
    )
  }

  const clearCart = () => setItems([])

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

  const totalPrice = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )

  return (
    <CartContext.Provider value={{
      items,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      totalItems,
      totalPrice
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

# CHAPIT 11: TEKNIK AVANSE

## 11.1 Pagination

```typescript
// src/lib/database.ts
import {
  query,
  collection,
  orderBy,
  limit,
  startAfter,
  getDocs,
  DocumentSnapshot
} from 'firebase/firestore'
import { db } from './firebase'

const PAGE_SIZE = 10

export async function jwennPwoduiPajine(lastDoc?: DocumentSnapshot) {
  let q = query(
    collection(db, 'products'),
    orderBy('createdAt', 'desc'),
    limit(PAGE_SIZE)
  )

  if (lastDoc) {
    q = query(q, startAfter(lastDoc))
  }

  const snapshot = await getDocs(q)

  return {
    products: snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })),
    lastDoc: snapshot.docs[snapshot.docs.length - 1],
    hasMore: snapshot.docs.length === PAGE_SIZE
  }
}
```

## 11.2 Full-Text Search ak Algolia

```typescript
// functions/src/algolia.ts
import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import algoliasearch from 'algoliasearch'

const client = algoliasearch(
  functions.config().algolia.app_id,
  functions.config().algolia.api_key
)
const index = client.initIndex('products')

// Senkronize ak Algolia lè pwodui kreye
export const onProductCreated = functions.firestore
  .document('products/{productId}')
  .onCreate(async (snap, context) => {
    const product = snap.data()

    await index.saveObject({
      objectID: context.params.productId,
      ...product
    })
  })

// Mete ajou Algolia lè pwodui modifye
export const onProductUpdated = functions.firestore
  .document('products/{productId}')
  .onUpdate(async (change, context) => {
    const product = change.after.data()

    await index.partialUpdateObject({
      objectID: context.params.productId,
      ...product
    })
  })

// Efase nan Algolia lè pwodui efase
export const onProductDeleted = functions.firestore
  .document('products/{productId}')
  .onDelete(async (snap, context) => {
    await index.deleteObject(context.params.productId)
  })
```

## 11.3 Caching ak Service Worker

```typescript
// src/sw.ts (Service Worker)
const CACHE_NAME = 'boutik-cache-v1'
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json'
]

self.addEventListener('install', (event: any) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(STATIC_ASSETS)
    })
  )
})

self.addEventListener('fetch', (event: any) => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request)
    })
  )
})
```

## 11.4 Offline Support

```typescript
// src/lib/offline.ts
import { enableIndexedDbPersistence } from 'firebase/firestore'
import { db } from './firebase'

export async function enableOffline() {
  try {
    await enableIndexedDbPersistence(db)
    console.log('Offline mode enabled')
  } catch (err: any) {
    if (err.code === 'failed-precondition') {
      console.log('Multiple tabs open')
    } else if (err.code === 'unimplemented') {
      console.log('Browser not supported')
    }
  }
}
```

---

# CHAPIT 12: DEPLOYMAN AK PWODIKSYON

## 12.1 Prepare pou Pwodiksyon

### Checklist

```
ANVAN DEPLOY
│
├── [ ] Tcheke tout variab anviwònman
├── [ ] Verifye règ sekirite Firestore
├── [ ] Verifye règ sekirite Storage
├── [ ] Teste tout fonksyonalite yo
├── [ ] Optimize imaj yo
├── [ ] Minifye kòd la (automatic ak build)
├── [ ] Aktive Error Reporting
└── [ ] Konfigire backup
```

### Build Pwodiksyon

```bash
# Build optimized
npm run build

# Preview locally
npm run preview
```

## 12.2 Deploy Konplè

```bash
# Deploy tout (hosting, functions, rules)
firebase deploy

# Deploy sèlman hosting
firebase deploy --only hosting

# Deploy sèlman functions
firebase deploy --only functions

# Deploy sèlman rules
firebase deploy --only firestore:rules,storage:rules
```

## 12.3 CI/CD ak GitHub Actions

```yaml
# .github/workflows/firebase-deploy.yml
name: Deploy to Firebase

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build
        env:
          VITE_FIREBASE_API_KEY: ${{ secrets.FIREBASE_API_KEY }}
          VITE_FIREBASE_AUTH_DOMAIN: ${{ secrets.FIREBASE_AUTH_DOMAIN }}
          VITE_FIREBASE_PROJECT_ID: ${{ secrets.FIREBASE_PROJECT_ID }}
          VITE_FIREBASE_STORAGE_BUCKET: ${{ secrets.FIREBASE_STORAGE_BUCKET }}
          VITE_FIREBASE_MESSAGING_SENDER_ID: ${{ secrets.FIREBASE_MESSAGING_SENDER_ID }}
          VITE_FIREBASE_APP_ID: ${{ secrets.FIREBASE_APP_ID }}

      - name: Deploy to Firebase
        uses: w9jds/firebase-action@master
        with:
          args: deploy --only hosting
        env:
          FIREBASE_TOKEN: ${{ secrets.FIREBASE_TOKEN }}
```

## 12.4 Monitoring ak Debugging

### Firebase Console

```
MONITORING
│
├── Analytics Dashboard
│   ├── Active users
│   ├── Events
│   └── Conversions
│
├── Crashlytics
│   └── Error reports
│
├── Performance
│   ├── Page load times
│   └── Network requests
│
└── Usage & Billing
    ├── Reads/Writes
    └── Storage usage
```

### Cloud Logging

```bash
# Wè logs fonksyon yo
firebase functions:log

# Wè logs ak filtre
firebase functions:log --only onOrderCreated
```

---

# KONKLIZYON

## Sa Ou Aprann

Nan liv sa a, ou aprann:

- **Firebase Authentication** - Jere itilizatè ak sekirite
- **Cloud Firestore** - Baz done NoSQL pwisan
- **Firebase Storage** - Estoke fichye ak imaj
- **Firebase Hosting** - Deploy sit wèb rapid
- **Cloud Functions** - Backend serverless
- **Firebase Analytics** - Swiv konpòtman itilizatè
- **Règ Sekirite** - Pwoteje done ou yo

## Pwochen Etap

1. **Pratike** - Kreye pwòp pwojè pa ou
2. **Eksplore** - Eseye Firebase Extensions
3. **Aprann Plis** - Li dokimantasyon ofisyèl
4. **Pataje** - Ede lòt devlopè aprann

## Resous Siplemantè

- **Firebase Docs:** firebase.google.com/docs
- **Firebase YouTube:** youtube.com/firebase
- **Firebase Blog:** firebase.blog
- **Stack Overflow:** stackoverflow.com/questions/tagged/firebase

---

## APENDIS A: Kòmand Firebase CLI

```bash
# Otantifikasyon
firebase login
firebase logout
firebase login:ci  # Pou CI/CD

# Pwojè
firebase projects:list
firebase use <project-id>
firebase init

# Deploy
firebase deploy
firebase deploy --only hosting
firebase deploy --only functions
firebase deploy --only firestore:rules
firebase deploy --only storage:rules

# Emulator (teste lokalman)
firebase emulators:start
firebase emulators:start --only firestore,auth

# Functions
firebase functions:log
firebase functions:delete <function-name>

# Hosting
firebase hosting:channel:deploy <channel-id>
firebase hosting:channel:delete <channel-id>
```

## APENDIS B: Erè Komen ak Solisyon

| Erè | Solisyon |
|-----|----------|
| `permission-denied` | Verifye règ sekirite yo |
| `unauthenticated` | Asire itilizatè a konekte |
| `not-found` | Verifye ID dokiman an |
| `quota-exceeded` | Upgrade plan ou oswa optimize |
| `network-error` | Verifye koneksyon entènèt |

---

**Kreye ak lanmou pou kominote Ayisyen an**

*Si liv sa a te ede ou, pataje l ak lòt moun!*

---

© 2024 Atelye Teknoloji Ayisyen
