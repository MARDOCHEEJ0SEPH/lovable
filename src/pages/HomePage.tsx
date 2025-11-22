import { Link } from 'react-router-dom'
import { ArrowRight, Truck, Shield, Leaf, Heart } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { products, categories, testimonials } from '../data/products'

export default function HomePage() {
  const featuredProducts = products.slice(0, 4)

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 via-white to-gold-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-primary-100 text-primary-700 text-sm font-medium px-4 py-1 rounded-full mb-4">
                Pwodui Natirèl 100%
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Bote Natirèl pou{' '}
                <span className="text-gradient">Cheve Ou</span>
              </h1>
              <p className="mt-6 text-lg text-gray-600 max-w-lg">
                Dekouvri koleksyon pwodui cheve natirèl nou yo, ki fèt espesyalman pou
                fanm Ayisyèn ak Karayib yo. Swen eksepsyonèl pou boukle natirèl ou.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link to="/pwodui" className="btn-primary inline-flex items-center justify-center">
                  Wè Pwodui Yo
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link to="/konsènan" className="btn-outline inline-flex items-center justify-center">
                  Aprann Plis
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600"
                  alt="Beautiful natural hair"
                  className="rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-72 h-72 bg-primary-200 rounded-full blur-3xl opacity-50"></div>
              <div className="absolute -top-6 -right-6 w-48 h-48 bg-gold-200 rounded-full blur-3xl opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="font-semibold text-gray-900">100% Natirèl</h3>
              <p className="text-sm text-gray-500 mt-1">San pwodui chimik</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-6 h-6 text-gold-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Livrezon Gratis</h3>
              <p className="text-sm text-gray-500 mt-1">Pou kòmand $50+</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Garanti Satisfaksyon</h3>
              <p className="text-sm text-gray-500 mt-1">Ranbousman 30 jou</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 text-gold-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Fèt ak Lanmou</h3>
              <p className="text-sm text-gray-500 mt-1">An Ayiti</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Kategori Pwodui</h2>
            <p className="section-subtitle">Jwenn sa ou bezwen pou cheve ou</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/pwodui?kategori=${category.id}`}
                className="group relative rounded-2xl overflow-hidden h-48"
              >
                <img
                  src={category.image}
                  alt={category.nameHt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-semibold">{category.nameHt}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="section-title">Pwodui Popilè</h2>
              <p className="section-subtitle">Pi bon vant nou yo</p>
            </div>
            <Link
              to="/pwodui"
              className="text-primary-600 font-medium hover:text-primary-700 flex items-center"
            >
              Wè Tout
              <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Kisa Kliyan Nou Yo Di
            </h2>
            <p className="text-primary-100 mt-2">Eksperyans reyèl ak pwodui nou yo</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white rounded-2xl p-6 shadow-xl">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="ml-3">
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{testimonial.textHt}"</p>
                <div className="flex mt-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-gold-500">★</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900">
            Pare pou Transfòme Cheve Ou?
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Jwenn ak mil fanm ki deja dekouvri sekrè bote natirèl ak BèlChevè.
          </p>
          <div className="mt-8">
            <Link to="/pwodui" className="btn-primary inline-flex items-center">
              Kòmanse Jodi a
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
