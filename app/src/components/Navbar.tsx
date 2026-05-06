'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, Package, ChevronRight } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { createClient } from '@/lib/supabase-client';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/');
  };

  const navLinks = [
    { href: '/', label: 'Accueil' },
    { href: '/devis', label: 'Tarifs' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#F5F0EB]/95 backdrop-blur-md shadow-md border-b border-[#E5DDD4]' 
          : 'bg-[#F5F0EB]/90 backdrop-blur-sm border-b border-[#E5DDD4]/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-[#C45C26] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <Package className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-[#C45C26] font-bold text-xl tracking-tight">TransMaroc</span>
              <span className="text-[#6B6B6B] text-[10px] tracking-[0.15em] uppercase font-medium">France — Maroc</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[#1A1A1A] text-sm font-medium hover:text-[#C45C26] transition-colors link-underline"
              >
                {link.label}
              </Link>
            ))}
            {!loading && user && (
              <Link
                href="/dashboard"
                className="text-[#1A1A1A] text-sm font-medium hover:text-[#C45C26] transition-colors link-underline"
              >
                Dashboard
              </Link>
            )}

            {!loading && user ? (
              <button
                onClick={handleLogout}
                className="text-[#6B6B6B] text-sm font-medium hover:text-[#1A1A1A] transition-colors"
              >
                Déconnexion
              </button>
            ) : (
              <Link
                href="/login"
                className="text-[#1A1A1A] text-sm font-medium hover:text-[#C45C26] transition-colors link-underline"
              >
                Connexion
              </Link>
            )}

            <Link
              href="/devis"
              className="bg-[#C45C26] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#A64A1D] transition-all shadow-sm hover:shadow-md flex items-center"
            >
              Créer un envoi
              <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-[#1A1A1A] p-2 rounded-lg hover:bg-[#E5DDD4]/50 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div 
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white border-t border-[#E5DDD4] px-4 py-6 space-y-3 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center text-[#1A1A1A] text-sm font-medium hover:text-[#C45C26] transition-colors py-2"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {!loading && user && (
            <Link
              href="/dashboard"
              className="flex items-center text-[#1A1A1A] text-sm font-medium hover:text-[#C45C26] transition-colors py-2"
              onClick={() => setMobileOpen(false)}
            >
              Dashboard
            </Link>
          )}
          {!loading && user ? (
            <button
              onClick={() => { handleLogout(); setMobileOpen(false); }}
              className="flex items-center text-[#6B6B6B] text-sm font-medium py-2 w-full text-left"
            >
              Déconnexion
            </button>
          ) : (
            <Link
              href="/login"
              className="flex items-center text-[#1A1A1A] text-sm font-medium hover:text-[#C45C26] transition-colors py-2"
              onClick={() => setMobileOpen(false)}
            >
              Connexion
            </Link>
          )}
          <Link
            href="/devis"
            className="flex items-center justify-center bg-[#C45C26] text-white text-sm font-semibold px-5 py-3 rounded-full hover:bg-[#A64A1D] transition-colors mt-2"
            onClick={() => setMobileOpen(false)}
          >
            Créer un envoi
            <ChevronRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
