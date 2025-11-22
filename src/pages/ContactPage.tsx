import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    toast.success('Mesaj ou voye avèk siksè! Nou pral reponn ou byento.')
    setFormData({ name: '', email: '', subject: '', message: '' })
    setIsSubmitting(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-4xl font-bold text-white">
            Kontakte Nou
          </h1>
          <p className="mt-4 text-primary-100 max-w-xl mx-auto">
            Nou la pou ede ou! Voye yon mesaj oswa rele nou dirèkteman
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">
                Enfòmasyon Kontak
              </h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="font-medium text-gray-900">Adrès</h3>
                    <p className="text-gray-600">
                      123 Rue Capois<br />
                      Pétion-Ville, Pòtoprens<br />
                      Ayiti
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-10 h-10 bg-gold-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-gold-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="font-medium text-gray-900">Telefòn</h3>
                    <p className="text-gray-600">+509 3456 7890</p>
                    <p className="text-gray-600">+509 2940 5678</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="font-medium text-gray-900">Imèl</h3>
                    <p className="text-gray-600">info@belcheve.com</p>
                    <p className="text-gray-600">sipò@belcheve.com</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-10 h-10 bg-gold-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-gold-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="font-medium text-gray-900">Lè Ouvèti</h3>
                    <p className="text-gray-600">Lendi - Vandredi: 8am - 6pm</p>
                    <p className="text-gray-600">Samdi: 9am - 4pm</p>
                    <p className="text-gray-600">Dimanch: Fèmen</p>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-4">
                Kesyon Komen
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="font-medium text-gray-900 text-sm">
                    Konbyen tan pou livrezon?
                  </p>
                  <p className="text-gray-600 text-sm mt-1">
                    Nan Ayiti: 2-5 jou ouvrab. Entènasyonal: 7-14 jou ouvrab.
                  </p>
                </div>
                <div>
                  <p className="font-medium text-gray-900 text-sm">
                    Ki mwayen peman nou aksepte?
                  </p>
                  <p className="text-gray-600 text-sm mt-1">
                    Nou aksepte kat kredi/debi, MonCash, ak peman sou livrezon.
                  </p>
                </div>
                <div>
                  <p className="font-medium text-gray-900 text-sm">
                    Èske ou gen politik retou?
                  </p>
                  <p className="text-gray-600 text-sm mt-1">
                    Wi! Ranbousman konplè nan 30 jou si ou pa satisfè.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-8">
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">
                Voye Nou yon Mesaj
              </h2>
              <p className="text-gray-600 mb-6">
                Ranpli fòmilè sa a epi nou pral reponn ou nan 24 èdtan
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Non Konplè *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Non ou"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Imèl *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="imèl@egzanp.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Sijè *
                  </label>
                  <select
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
                  >
                    <option value="">Chwazi yon sijè</option>
                    <option value="order">Kesyon sou Kòmand</option>
                    <option value="product">Enfòmasyon sou Pwodui</option>
                    <option value="shipping">Livrezon</option>
                    <option value="return">Retou & Ranbousman</option>
                    <option value="wholesale">Vant an Gwo</option>
                    <option value="other">Lòt</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mesaj *
                  </label>
                  <textarea
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Ekri mesaj ou isit la..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full flex items-center justify-center disabled:opacity-50"
                >
                  {isSubmitting ? (
                    'Ap voye...'
                  ) : (
                    <>
                      Voye Mesaj
                      <Send className="ml-2 w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Map Placeholder */}
      <section className="bg-gray-200 h-96">
        <div className="h-full flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">
              Kat Entèaktif - Pétion-Ville, Pòtoprens, Ayiti
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
