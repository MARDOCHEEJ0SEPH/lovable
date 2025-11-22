import { Heart, Award, Users, Globe } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white">
            Konsènan BèlChevè
          </h1>
          <p className="mt-4 text-xl text-primary-100 max-w-2xl mx-auto">
            Nou kwè nan bote natirèl ak pouvwa pwodui ki fèt ak lanmou pou cheve nou
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl font-bold text-gray-900 mb-6">
                Istwa Nou
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  BèlChevè te kòmanse nan 2020 ak yon misyon senp: kreye pwodui cheve natirèl
                  ki vrèman fonksyone pou fanm Ayisyèn ak Karayib toupatou nan mond lan.
                </p>
                <p>
                  Fondatris nou, Marie-Flore Jean, te grandi nan Pòtoprens kote manman l
                  ak granmè l te montre l sekrè ansyen pou swen cheve natirèl. Yo te itilize
                  lwil maskreti, kokoye, ak lòt engredyan lokal pou kenbe cheve yo an sante.
                </p>
                <p>
                  Jodi a, nou konbine sajès tradisyonèl sa yo ak syans modèn pou kreye
                  pwodui ki bay rezilta reyèl. Chak pwodui nou fèt ak engredyan natirèl,
                  san pwodui chimik danjere, epi teste pa kominote nou.
                </p>
                <p>
                  Nou fyè dèske nou sipòte fanm Ayisyèn - depi nan kiltivatè ki plante
                  engredyan nou yo, rive nan ekip nou ki fè ak anbale pwodui yo.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600"
                alt="Our Story"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-gold-200 rounded-full blur-3xl opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-gray-900">
              Valè Nou
            </h2>
            <p className="mt-2 text-gray-600">
              Sa ki gide tout sa nou fè
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Lanmou</h3>
              <p className="text-sm text-gray-600">
                Chak pwodui fèt ak lanmou ak atansyon pou detay
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <div className="w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-6 h-6 text-gold-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Kalite</h3>
              <p className="text-sm text-gray-600">
                Nou itilize sèlman pi bon engredyan natirèl
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Kominote</h3>
              <p className="text-sm text-gray-600">
                Nou sipòte fanm Ayisyèn nan tout etap biznis nou
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <div className="w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-6 h-6 text-gold-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Dirab</h3>
              <p className="text-sm text-gray-600">
                Nou angaje nan pratik ki bon pou anviwònman
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-gray-900">
              Ekip Nou
            </h2>
            <p className="mt-2 text-gray-600">
              Fanm pasyone ki fè BèlChevè posib
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <img
                src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200"
                alt="Marie-Flore Jean"
                className="w-32 h-32 rounded-full object-cover mx-auto mb-4"
              />
              <h3 className="font-semibold text-gray-900">Marie-Flore Jean</h3>
              <p className="text-primary-600 text-sm">Fondatris & CEO</p>
            </div>
            <div className="text-center">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200"
                alt="Carline Pierre"
                className="w-32 h-32 rounded-full object-cover mx-auto mb-4"
              />
              <h3 className="font-semibold text-gray-900">Carline Pierre</h3>
              <p className="text-primary-600 text-sm">Direktè Pwodui</p>
            </div>
            <div className="text-center">
              <img
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200"
                alt="Stephanie Baptiste"
                className="w-32 h-32 rounded-full object-cover mx-auto mb-4"
              />
              <h3 className="font-semibold text-gray-900">Stephanie Baptiste</h3>
              <p className="text-primary-600 text-sm">Chimis & Fòmilatè</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-gold-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-white">10K+</div>
              <div className="text-primary-100 mt-1">Kliyan Kontan</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white">50+</div>
              <div className="text-primary-100 mt-1">Pwodui Natirèl</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white">25</div>
              <div className="text-primary-100 mt-1">Peyi Nou Livre</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white">100%</div>
              <div className="text-primary-100 mt-1">Engredyan Natirèl</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
