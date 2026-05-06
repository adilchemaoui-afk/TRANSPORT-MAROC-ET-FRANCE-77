import Link from 'next/link';
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter, Package, ChevronRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-[#B5B5B5]">
      {/* Top wave decoration */}
      <div className="h-1 bg-gradient-to-r from-[#C45C26] via-[#E87E3A] to-[#C45C26]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-[#C45C26] rounded-lg flex items-center justify-center">
                <Package className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-[#C45C26] font-bold text-xl tracking-tight">TransMaroc</span>
                <span className="text-[#888] text-[10px] tracking-[0.15em] uppercase font-medium">France — Maroc</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-[#888] mb-6">
              Votre pont logistique entre la France et le Maroc. Livraison de colis, courrier, high-tech et produits du terroir.
            </p>
            <div className="flex items-center space-x-4">
              <a href="#" className="w-10 h-10 bg-[#333] rounded-full flex items-center justify-center text-[#888] hover:text-[#C45C26] hover:bg-[#444] transition-all" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-[#333] rounded-full flex items-center justify-center text-[#888] hover:text-[#C45C26] hover:bg-[#444] transition-all" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-[#333] rounded-full flex items-center justify-center text-[#888] hover:text-[#C45C26] hover:bg-[#444] transition-all" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 flex items-center">
              <ChevronRight className="w-4 h-4 text-[#C45C26] mr-1" />
              Navigation
            </h4>
            <div className="space-y-3 text-sm">
              <Link href="/" className="block hover:text-[#C45C26] transition-colors">Accueil</Link>
              <Link href="/devis" className="block hover:text-[#C45C26] transition-colors">Tarifs & Devis</Link>
              <Link href="/dashboard" className="block hover:text-[#C45C26] transition-colors">Mon espace</Link>
              <Link href="/contact" className="block hover:text-[#C45C26] transition-colors">Nous contacter</Link>
            </div>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 flex items-center">
              <ChevronRight className="w-4 h-4 text-[#C45C26] mr-1" />
              Informations
            </h4>
            <div className="space-y-3 text-sm">
              <Link href="/mentions-legales" className="block hover:text-[#C45C26] transition-colors">Mentions légales</Link>
              <Link href="/mentions-legales" className="block hover:text-[#C45C26] transition-colors">Conditions générales</Link>
              <Link href="/mentions-legales" className="block hover:text-[#C45C26] transition-colors">Politique de confidentialité</Link>
              <span className="block text-[#666]">FAQ (prochainement)</span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 flex items-center">
              <ChevronRight className="w-4 h-4 text-[#C45C26] mr-1" />
              Contact
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-[#333] rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-[#C45C26]" />
                </div>
                <span>contact@transmaroc.fr</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-[#333] rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-[#C45C26]" />
                </div>
                <span>07 53 25 68 97</span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-[#333] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-[#C45C26]" />
                </div>
                <span>7 Rue de la Noue, 93170 Bagnolet, France</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#333] mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#666]">
          <p>© {new Date().getFullYear()} TransMaroc SARL. Tous droits réservés.</p>
          <div className="flex items-center space-x-6 mt-4 sm:mt-0">
            <Link href="/mentions-legales" className="hover:text-[#B5B5B5] transition-colors">CGV</Link>
            <Link href="/mentions-legales" className="hover:text-[#B5B5B5] transition-colors">Mentions légales</Link>
            <Link href="/contact" className="hover:text-[#B5B5B5] transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
