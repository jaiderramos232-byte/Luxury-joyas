import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { CategoryId } from '../data/products';

interface NavbarProps {
  activeCategory: CategoryId;
  onNavigateCategory: (category: CategoryId) => void;
  onNavigateHome: () => void;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_ITEMS: { label: string; action: 'home' | CategoryId }[] = [
  { label: 'Inicio', action: 'home' },
  { label: 'Anillos', action: 'anillos' },
  { label: 'Cadenas', action: 'cadenas' },
  { label: 'Pulseras', action: 'pulseras' },
  { label: 'Relojes', action: 'relojes' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeCategory,
  onNavigateCategory,
  onNavigateHome,
  cartCount,
  onOpenCart,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (action: 'home' | CategoryId) => {
    setMobileMenuOpen(false);
    if (action === 'home') {
      onNavigateHome();
    } else {
      onNavigateCategory(action);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#070709]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-8 px-4 sm:h-16 sm:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-display text-lg font-semibold tracking-[0.18em] text-[#F5F2EB] transition-colors duration-200 hover:text-[#D4AF37] sm:text-2xl whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          LUXÉ JOYERÍA
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.action !== 'home' && activeCategory === item.action;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.action)}
                className={`relative py-1 text-sm font-medium tracking-[0.04em] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  isActive
                    ? 'text-[#D4AF37]'
                    : 'text-[#C8C2B6] hover:text-[#F5F2EB]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#D4AF37] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action (+ mobile menu trigger on small screens) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir bolsa de compras (${cartCount} artículos)`}
            className="group inline-flex h-10 items-center gap-2 border border-[#D4AF37]/50 bg-[#111115] px-4 text-xs font-semibold tracking-[0.08em] text-[#F5F2EB] transition-colors duration-200 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#070709] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Bolsa</span>
            <span className="tabular-nums text-[#D4AF37] group-hover:text-[#070709]">
              ({cartCount})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/10 text-[#F5F2EB] transition-colors duration-200 hover:border-[#D4AF37]/50 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Menú móvil"
          className="border-t border-white/[0.08] bg-[#0B0B0E] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.action !== 'home' && activeCategory === item.action;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleLinkClick(item.action)}
                  className={`flex h-11 items-center justify-between px-3 text-left text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#D4AF37]/10 text-[#D4AF37]'
                      : 'text-[#E2DDD3] hover:bg-white/[0.04]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs text-[#D4AF37]">Seleccionado</span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};
