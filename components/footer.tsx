import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin, Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <div className="text-white font-bold">IE</div>
              </div>
              <div>
                <h3 className="text-lg font-bold">Integro Engineers</h3>
                <p className="text-sm text-gray-400">& Constructions Pvt. Ltd.</p>
              </div>
            </div>
            <p className="text-gray-400">
              Machinery Rental services with a commitment to quality and reliability.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-gray-400 hover:text-white">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white">
                <Linkedin className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/equipment" className="text-gray-400 hover:text-white">
                  Equipment
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/quote" className="text-gray-400 hover:text-white">
                  Get Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Equipment Types */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Equipment Types</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/equipment?category=excavators" className="text-gray-400 hover:text-white">
                  Excavator Rental
                </Link>
              </li>
              <li>
                <Link href="/equipment?category=cranes" className="text-gray-400 hover:text-white">
                  Crane Rental
                </Link>
              </li>
              <li>
                <Link href="/equipment?category=bulldozers" className="text-gray-400 hover:text-white">
                  Bulldozer Rental
                </Link>
              </li>
              <li>
                <Link href="/equipment?category=loaders" className="text-gray-400 hover:text-white">
                  Loader Rental
                </Link>
              </li>
              <li>
                <Link href="/equipment?category=backhoe-loaders" className="text-gray-400 hover:text-white">
                  Backhoe Loaders
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white">
                  Support & Maintenance
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-400 mt-1 flex-shrink-0" />
                <div className="text-gray-400">
                  <p>Regd. Office: 1859, 4th Flr,</p>
                  <p>Kh.No.-109/2, Street No- 139,</p>
                  <p>Ganesh Pura, North Delhi- 110035</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-400" />
                <div className="text-gray-400">
                  <p>+91 9053154053</p>
                  <p>+91 8295854053</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Integro Engineers & Constructions Pvt. Ltd. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-gray-400 hover:text-white text-sm">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white text-sm">
                Terms of Service
              </Link>
              <Link href="/sitemap" className="text-gray-400 hover:text-white text-sm">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
