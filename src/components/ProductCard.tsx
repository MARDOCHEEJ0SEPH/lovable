import { Link } from 'react-router-dom'
import { ShoppingCart, Star } from 'lucide-react'
import { Product } from '../types'
import { useCart } from '../context/CartContext'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()

  return (
    <div className="card group">
      <div className="relative overflow-hidden">
        <Link to={`/pwodui/${product.id}`}>
          <img
            src={product.image}
            alt={product.nameHt}
            className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </Link>
        {product.originalPrice && (
          <span className="absolute top-3 left-3 bg-primary-600 text-white text-xs px-2 py-1 rounded-full">
            Pwomosyon
          </span>
        )}
        <button
          onClick={() => addToCart(product)}
          className="absolute bottom-3 right-3 bg-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-primary-600 hover:text-white"
        >
          <ShoppingCart className="w-5 h-5" />
        </button>
      </div>
      <div className="p-4">
        <span className="text-xs text-primary-600 font-medium uppercase tracking-wide">
          {product.categoryHt}
        </span>
        <Link to={`/pwodui/${product.id}`}>
          <h3 className="font-semibold text-gray-900 mt-1 hover:text-primary-600 transition-colors">
            {product.nameHt}
          </h3>
        </Link>
        <p className="text-sm text-gray-500 mt-1 line-clamp-2">
          {product.descriptionHt}
        </p>
        <div className="flex items-center mt-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? 'text-gold-500 fill-gold-500'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500 ml-2">({product.reviews})</span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <button
            onClick={() => addToCart(product)}
            className="text-sm text-primary-600 font-medium hover:text-primary-700"
          >
            Ajoute
          </button>
        </div>
      </div>
    </div>
  )
}
