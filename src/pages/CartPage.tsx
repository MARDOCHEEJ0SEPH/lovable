import { Link } from 'react-router-dom'
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Panye ou vid</h2>
          <p className="text-gray-600 mb-6">
            Ou poko ajoute okenn pwodui nan panye ou
          </p>
          <Link to="/pwodui" className="btn-primary inline-flex items-center">
            Kontinye Achte
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="font-display text-3xl font-bold text-gray-900">
            Panye Ou
          </h1>
          <p className="mt-2 text-gray-600">
            {items.length} {items.length === 1 ? 'pwodui' : 'pwodui'} nan panye ou
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm">
              {items.map((item, index) => (
                <div
                  key={item.product.id}
                  className={`p-6 ${
                    index !== items.length - 1 ? 'border-b' : ''
                  }`}
                >
                  <div className="flex gap-4">
                    <Link to={`/pwodui/${item.product.id}`}>
                      <img
                        src={item.product.image}
                        alt={item.product.nameHt}
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                    </Link>
                    <div className="flex-grow">
                      <div className="flex justify-between">
                        <div>
                          <Link
                            to={`/pwodui/${item.product.id}`}
                            className="font-semibold text-gray-900 hover:text-primary-600"
                          >
                            {item.product.nameHt}
                          </Link>
                          <p className="text-sm text-gray-500 mt-1">
                            {item.product.size}
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-gray-400 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity - 1
                              )
                            }
                            className="p-1 border border-gray-300 rounded-l hover:bg-gray-100"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-4 py-1 border-t border-b border-gray-300">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity + 1
                              )
                            }
                            className="p-1 border border-gray-300 rounded-r hover:bg-gray-100"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <span className="font-semibold text-gray-900">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex justify-between">
              <Link
                to="/pwodui"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Kontinye Achte
              </Link>
              <button
                onClick={clearCart}
                className="text-red-600 hover:text-red-700 font-medium"
              >
                Vide Panye
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
              <h2 className="font-semibold text-lg text-gray-900 mb-4">
                Rezime Kòmand
              </h2>

              <div className="space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>Sou-total</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Livrezon</span>
                  <span>{totalPrice >= 50 ? 'Gratis' : '$5.99'}</span>
                </div>
                {totalPrice < 50 && (
                  <p className="text-sm text-primary-600">
                    Ajoute ${(50 - totalPrice).toFixed(2)} plis pou livrezon gratis!
                  </p>
                )}
              </div>

              <div className="border-t mt-4 pt-4">
                <div className="flex justify-between text-lg font-semibold text-gray-900">
                  <span>Total</span>
                  <span>
                    ${(totalPrice + (totalPrice >= 50 ? 0 : 5.99)).toFixed(2)}
                  </span>
                </div>
              </div>

              <Link
                to="/peye"
                className="btn-primary w-full mt-6 flex items-center justify-center"
              >
                Kontinye pou Peye
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>

              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">
                  Nou aksepte:
                </p>
                <div className="flex gap-2 mt-2">
                  <span className="bg-white px-2 py-1 rounded text-xs border">Visa</span>
                  <span className="bg-white px-2 py-1 rounded text-xs border">Mastercard</span>
                  <span className="bg-white px-2 py-1 rounded text-xs border">MonCash</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
