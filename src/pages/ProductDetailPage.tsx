import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Star, ShoppingCart, Minus, Plus, Check, ArrowLeft } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function ProductDetailPage() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  const product = products.find((p) => p.id === id)

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">Pwodui pa jwenn</h2>
          <Link to="/pwodui" className="mt-4 text-primary-600 hover:text-primary-700">
            Retounen nan pwodui yo
          </Link>
        </div>
      </div>
    )
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/pwodui"
            className="flex items-center text-gray-600 hover:text-primary-600"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retounen nan Pwodui
          </Link>
        </div>
      </div>

      {/* Product Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Images */}
          <div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100">
              <img
                src={product.images[selectedImage]}
                alt={product.nameHt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex gap-4 mt-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index
                      ? 'border-primary-600'
                      : 'border-transparent'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.nameHt} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <span className="text-primary-600 font-medium text-sm uppercase tracking-wide">
              {product.categoryHt}
            </span>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              {product.nameHt}
            </h1>

            <div className="flex items-center mt-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? 'text-gold-500 fill-gold-500'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="ml-2 text-gray-600">
                {product.rating} ({product.reviews} revizyon)
              </span>
            </div>

            <div className="flex items-center mt-6">
              <span className="text-3xl font-bold text-gray-900">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="ml-3 text-xl text-gray-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
              {product.originalPrice && (
                <span className="ml-3 bg-primary-100 text-primary-700 text-sm px-2 py-1 rounded">
                  Ekonomize ${(product.originalPrice - product.price).toFixed(2)}
                </span>
              )}
            </div>

            <p className="mt-6 text-gray-600">{product.descriptionHt}</p>

            <div className="mt-6">
              <span className="text-sm text-gray-500">Gwosè: {product.size}</span>
            </div>

            {/* Quantity Selector */}
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Kantite
              </label>
              <div className="flex items-center">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 border border-gray-300 rounded-l-lg hover:bg-gray-100"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="px-6 py-2 border-t border-b border-gray-300">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 border border-gray-300 rounded-r-lg hover:bg-gray-100"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="mt-8 flex gap-4">
              <button
                onClick={() => addToCart(product, quantity)}
                className="btn-primary flex-grow flex items-center justify-center"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Ajoute nan Panye
              </button>
            </div>

            {/* Stock Status */}
            {product.inStock ? (
              <p className="mt-4 flex items-center text-green-600">
                <Check className="w-5 h-5 mr-2" />
                An estòk - Pare pou voye
              </p>
            ) : (
              <p className="mt-4 text-red-600">Pa disponib aktyèlman</p>
            )}

            {/* Benefits */}
            <div className="mt-8 border-t pt-8">
              <h3 className="font-semibold text-gray-900 mb-4">Benefis</h3>
              <ul className="space-y-2">
                {product.benefitsHt.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-primary-600 mr-2 mt-0.5" />
                    <span className="text-gray-600">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* How to Use */}
            <div className="mt-8 border-t pt-8">
              <h3 className="font-semibold text-gray-900 mb-4">Kijan pou Itilize</h3>
              <p className="text-gray-600">{product.howToUseHt}</p>
            </div>

            {/* Ingredients */}
            <div className="mt-8 border-t pt-8">
              <h3 className="font-semibold text-gray-900 mb-4">Engredyan</h3>
              <p className="text-gray-600 text-sm">
                {product.ingredients.join(', ')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="section-title mb-8">Pwodui Simile</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
