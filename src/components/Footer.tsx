import { Link } from 'react-router-dom'
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-gold-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">B</span>
              </div>
              <span className="font-display text-2xl font-bold">BèlChevè</span>
            </Link>
            <p className="text-gray-400 mb-4 max-w-md">
              Pwodui cheve natirèl ki fèt ak lanmou pou fanm Ayisyèn toupatou nan mond lan.
              Nou kwè nan bote natirèl ak swen ki bon pou cheve ou.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Lyen Rapid</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/pwodui" className="text-gray-400 hover:text-white transition-colors">
                  Tout Pwodui
                </Link>
              </li>
              <li>
                <Link to="/konsènan" className="text-gray-400 hover:text-white transition-colors">
                  Konsènan Nou
                </Link>
              </li>
              <li>
                <Link to="/kontak" className="text-gray-400 hover:text-white transition-colors">
                  Kontakte Nou
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Kontakte Nou</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-gray-400">
                <Mail className="w-4 h-4" />
                <span>info@belcheve.com</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <Phone className="w-4 h-4" />
                <span>+509 3456 7890</span>
              </li>
              <li className="flex items-start space-x-2 text-gray-400">
                <MapPin className="w-4 h-4 mt-1" />
                <span>Pétion-Ville, Pòtoprens, Ayiti</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} BèlChevè. Tout dwa rezève.</p>
          <p className="mt-2 text-sm">
            Fèt ak lanmou an Ayiti 🇭🇹
          </p>
        </div>
      </div>
    </footer>
  )
}
