import { Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { CartProvider } from './context/CartContext'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import ProductsPage from './pages/ProductsPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'

function App() {
  return (
    <CartProvider>
      <Toaster position="top-right" />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/pwodui" element={<ProductsPage />} />
          <Route path="/pwodui/:id" element={<ProductDetailPage />} />
          <Route path="/panye" element={<CartPage />} />
          <Route path="/peye" element={<CheckoutPage />} />
          <Route path="/konsènan" element={<AboutPage />} />
          <Route path="/kontak" element={<ContactPage />} />
        </Routes>
      </Layout>
    </CartProvider>
  )
}

export default App
