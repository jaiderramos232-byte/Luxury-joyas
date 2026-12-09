import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  MessageCircle,
  Search,
  ShoppingBag,
} from 'lucide-react';
import {
  ATELIER_IMAGE,
  CATEGORIES,
  CategoryId,
  HERO_IMAGE,
  PRODUCTS,
  Product,
  formatCOP,
} from './data/products';
import { Navbar } from './components/Navbar';
import { ProductMedia } from './components/JewelryIllustration';
import { ProductModal } from './components/ProductModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { WhatsAppDemoModal } from './components/WhatsAppDemoModal';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

const CART_STORAGE_KEY = 'luxe_joyeria_demo_cart_v1';

const CATEGORY_DESCRIPTIONS: Record<Exclude<CategoryId, 'todos'>, string> = {
  anillos: 'Solitarios, sellos en ónix y esmeraldas colombianas en oro 18k.',
  cadenas: 'Eslabones cubanos, tejido fígaro y espigas venecianas macizas.',
  pulseras: 'Brazaletes arquitectónicos cepillados y líneas tenis en diamantes.',
  relojes: 'Cronógrafos mecánicos, calibres esqueleto y relojería clásica.',
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const [whatsAppOpen, setWhatsAppOpen] = useState(false);
  const [whatsAppInitialMsg, setWhatsAppInitialMsg] = useState(
    'Hola LUXÉ JOYERÍA, me gustaría recibir asesoría sobre una pieza de la colección.'
  );

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const catalogSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [cartItems]);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'todos' || product.category === activeCategory;
      if (!matchesCategory) return false;

      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.material.toLowerCase().includes(query) ||
        product.shortSpec.toLowerCase().includes(query) ||
        product.categoryLabel.toLowerCase().includes(query)
      );
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceCOP - b.priceCOP);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceCOP - a.priceCOP);
    }
    return [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [activeCategory, searchQuery, sortBy]);

  const scrollToCatalog = () => {
    catalogSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleNavigateCategory = (category: CategoryId) => {
    setActiveCategory(category);
    scrollToCatalog();
  };

  const handleNavigateHome = () => {
    setActiveCategory('todos');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product, variant?: string) => {
    const chosenVariant = variant || product.variants[0] || 'Única';
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === product.id && item.variant === chosenVariant
      );
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, variant: chosenVariant, quantity: 1 }];
    });

    setRecentlyAddedId(product.id);
    setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1500);
  };

  const handleUpdateQuantity = (
    productId: string,
    variant: string,
    delta: number
  ) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.variant === variant
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variant: string) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(item.product.id === productId && item.variant === variant)
      )
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const openWhatsAppForProduct = (product: Product, variant: string) => {
    setWhatsAppInitialMsg(
      `Hola LUXÉ JOYERÍA, estoy interesado(a) en la pieza "${product.name}" (${variant}) por valor de ${formatCOP(
        product.priceCOP
      )}. ¿Podrían brindarme asesoría?`
    );
    setSelectedProduct(null);
    setWhatsAppOpen(true);
  };

  const openWhatsAppWithCart = () => {
    if (cartItems.length === 0) {
      setWhatsAppInitialMsg(
        'Hola LUXÉ JOYERÍA, me gustaría recibir asesoría personalizada sobre su colección.'
      );
    } else {
      const lines = cartItems.map(
        (item) =>
          `- ${item.quantity}x ${item.product.name} (${item.variant}): ${formatCOP(
            item.product.priceCOP * item.quantity
          )}`
      );
      const total = cartItems.reduce(
        (sum, item) => sum + item.product.priceCOP * item.quantity,
        0
      );
      setWhatsAppInitialMsg(
        `Hola LUXÉ JOYERÍA, deseo confirmar este pedido de demostración:\n${lines.join(
          '\n'
        )}\n\nTotal estimado: ${formatCOP(total)}`
      );
    }
    setIsCartOpen(false);
    setWhatsAppOpen(true);
  };

  const openGeneralWhatsApp = () => {
    if (cartItems.length > 0) {
      openWhatsAppWithCart();
      return;
    }
    setWhatsAppInitialMsg(
      'Hola LUXÉ JOYERÍA, quisiera consultar disponibilidad de anillos, cadenas, pulseras o relojes en oro 18k.'
    );
    setWhatsAppOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#070709] text-[#F5F2EB]">
      <Navbar
        activeCategory={activeCategory}
        onNavigateCategory={handleNavigateCategory}
        onNavigateHome={handleNavigateHome}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        {/* 1. Storefront Hero */}
        <section
          id="inicio"
          className="border-b border-white/[0.08] bg-[#070709]"
        >
          <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-8 lg:py-14">
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Editorial Copy */}
              <div className="flex flex-col justify-between border border-white/[0.08] bg-[#0D0D10] p-7 sm:p-10 lg:col-span-5">
                <div>
                  <p className="text-xs tracking-[0.14em] text-[#D4AF37]">
                    Bogotá · Alta Joyería en Oro 18k
                  </p>

                  <h1
                    className="mt-5 font-display font-semibold leading-[1.06] text-[#F5F2EB] [text-wrap:balance]"
                    style={{ fontSize: 'clamp(2.35rem, 4vw, 3.65rem)' }}
                  >
                    El arte eterno del oro y la obsidiana
                  </h1>

                  <p className="mt-5 max-w-md text-sm leading-relaxed text-[#C8C2B6] sm:text-base">
                    Piezas de alta joyería y relojería curadas con oro certificado de 18 quilates, gemas naturales y diseño arquitectónico atemporal.
                  </p>
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-5 pt-4">
                  <button
                    type="button"
                    onClick={() => handleNavigateCategory('todos')}
                    className="inline-flex h-12 items-center gap-2.5 bg-[#D4AF37] px-7 text-xs font-semibold tracking-[0.08em] text-[#070709] transition-colors duration-200 hover:bg-[#E8CC6E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0D10]"
                  >
                    <span>Explorar Catálogo</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href="#atelier"
                    className="inline-flex h-12 items-center border-b border-[#D4AF37]/40 px-1 text-xs font-medium tracking-[0.08em] text-[#E2DDD3] transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#D4AF37] whitespace-nowrap shrink-0"
                  >
                    Nuestro Taller
                  </a>
                </div>
              </div>

              {/* Right Visual Anchor */}
              <div className="relative min-h-[280px] overflow-hidden border border-white/[0.08] bg-[#0B0B0E] sm:min-h-[380px] lg:col-span-7">
                <img
                  src={HERO_IMAGE}
                  alt="Colección LUXÉ JOYERÍA: reloj cronógrafo, anillo solitario con diamante y cadena cubana en oro 18k sobre mármol negro"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/85 via-[#070709]/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 sm:p-8">
                  <div>
                    <p className="text-xs text-[#D4AF37]">
                      Colección 2026 · Oro Certificado 750
                    </p>
                    <p className="mt-1 font-display text-xl font-medium text-[#F5F2EB] sm:text-2xl">
                      Anillos, Cadenas, Pulseras y Relojes
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleNavigateCategory('relojes')}
                    className="border border-white/20 bg-[#070709]/80 px-4 py-2 text-xs font-medium text-[#F5F2EB] backdrop-blur-sm transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#D4AF37] whitespace-nowrap shrink-0"
                  >
                    Ver Alta Relojería
                  </button>
                </div>
              </div>
            </div>

            {/* Full-width 4-column category strip below the hero split */}
            <div className="mt-6 grid grid-cols-1 gap-px border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
              {(['anillos', 'cadenas', 'pulseras', 'relojes'] as const).map(
                (catId) => {
                  const catInfo = CATEGORIES.find((c) => c.id === catId)!;
                  const count = PRODUCTS.filter(
                    (p) => p.category === catId
                  ).length;
                  return (
                    <button
                      key={catId}
                      type="button"
                      onClick={() => handleNavigateCategory(catId)}
                      className="group flex flex-col justify-between bg-[#0B0B0E] p-5 text-left transition-colors duration-200 hover:bg-[#121217] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4AF37]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-xl font-semibold text-[#F5F2EB] transition-colors group-hover:text-[#D4AF37]">
                          {catInfo.label}
                        </span>
                        <span className="text-xs tabular-nums text-[#9E978B]">
                          {count} piezas
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#9E978B]">
                        {CATEGORY_DESCRIPTIONS[catId]}
                      </p>
                    </button>
                  );
                }
              )}
            </div>
          </div>
        </section>

        {/* 2. Catálogo Completo */}
        <section
          id="catalogo"
          ref={catalogSectionRef}
          className="border-b border-white/[0.08] bg-[#070709] py-14 sm:py-20"
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
              <div>
                <p className="text-xs tracking-[0.12em] text-[#D4AF37]">
                  Catálogo de Colección
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#F5F2EB] sm:text-4xl">
                  Piezas Seleccionadas en Oro 18k
                </h2>
                <p className="mt-2 max-w-xl text-sm text-[#9E978B]">
                  Precios de demostración en pesos colombianos (COP). Haz clic en cualquier pieza para elegir talla, especificaciones y agregar a tu bolsa.
                </p>
              </div>

              {/* Search & Sort toolbar */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9E978B]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar pieza o material..."
                    aria-label="Buscar en el catálogo"
                    className="h-11 w-full border border-white/15 bg-[#0E0E12] pl-9 pr-4 text-xs text-[#F5F2EB] placeholder:text-[#7E786E] focus:border-[#D4AF37] focus:outline-none sm:w-60"
                  />
                </div>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Ordenar catálogo"
                  className="h-11 border border-white/15 bg-[#0E0E12] px-3 text-xs text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
                >
                  <option value="featured">Ordenar: Destacados</option>
                  <option value="price-asc">Menor a mayor precio</option>
                  <option value="price-desc">Mayor a menor precio</option>
                </select>
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filtrar por categoría"
              className="mt-6 flex items-center gap-2 overflow-x-auto pb-2"
            >
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category.id)}
                    className={`h-10 border px-4 text-xs font-medium tracking-[0.06em] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                      isSelected
                        ? 'border-[#D4AF37] bg-[#D4AF37] text-[#070709] font-semibold'
                        : 'border-white/12 bg-[#0E0E12] text-[#C8C2B6] hover:border-white/30 hover:text-[#F5F2EB]'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="mt-10 border border-white/[0.08] bg-[#0D0D10] p-12 text-center">
                <h3 className="font-display text-2xl text-[#F5F2EB]">
                  No encontramos piezas con ese filtro
                </h3>
                <p className="mt-2 text-sm text-[#9E978B]">
                  Intenta buscar con otro término o restablece la categoría activa.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('todos');
                    setSearchQuery('');
                  }}
                  className="mt-6 inline-flex h-10 items-center border border-[#D4AF37] px-5 text-xs font-semibold text-[#D4AF37] transition-colors hover:bg-[#D4AF37] hover:text-[#070709]"
                >
                  Mostrar Todas las Piezas
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => {
                  const isAdded = recentlyAddedId === product.id;
                  return (
                    <article
                      key={product.id}
                      className="group flex flex-col border border-white/[0.08] bg-[#0E0E12] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37]/40"
                    >
                      {/* Product Image / Atelier Plate (65–70% visual lead) */}
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="relative aspect-[4/3] w-full overflow-hidden bg-[#09090B] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4AF37]"
                      >
                        <ProductMedia
                          imageSrc={product.imageSrc}
                          plateId={product.plateId}
                          alt={product.name}
                          className="transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        {product.editionNote && (
                          <span className="pointer-events-none absolute left-4 top-4 text-[11px] tracking-[0.08em] text-[#D4AF37] drop-shadow">
                            {product.editionNote}
                          </span>
                        )}
                      </button>

                      {/* Card Body */}
                      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-[#9E978B]">
                            <span>{product.categoryLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span>{product.material}</span>
                          </div>

                          <h3 className="mt-2 font-display text-xl font-semibold text-[#F5F2EB]">
                            <button
                              type="button"
                              onClick={() => setSelectedProduct(product)}
                              className="text-left transition-colors hover:text-[#D4AF37] focus-visible:outline-none focus-visible:underline"
                            >
                              {product.name}
                            </button>
                          </h3>

                          <p className="mt-1.5 line-clamp-1 text-xs text-[#9E978B]">
                            {product.shortSpec}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                          <span className="text-base font-semibold tabular-nums text-[#D4AF37]">
                            {formatCOP(product.priceCOP)}
                          </span>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => setSelectedProduct(product)}
                              className="inline-flex h-10 items-center border border-white/15 px-3 text-xs font-medium text-[#E2DDD3] transition-colors duration-200 hover:border-[#D4AF37]/50 hover:text-[#F5F2EB] whitespace-nowrap"
                            >
                              Ver
                            </button>
                            <button
                              type="button"
                              onClick={() => handleAddToCart(product)}
                              className={`inline-flex h-10 items-center gap-1.5 px-3.5 text-xs font-semibold transition-colors duration-200 whitespace-nowrap ${
                                isAdded
                                  ? 'bg-[#F5F2EB] text-[#070709]'
                                  : 'bg-[#D4AF37] text-[#070709] hover:bg-[#E8CC6E]'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Agregado</span>
                                </>
                              ) : (
                                <>
                                  <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Agregar</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* 3. Craftsmanship & Atelier Heritage */}
        <section
          id="atelier"
          className="border-b border-white/[0.08] bg-[#0A0A0D] py-14 sm:py-20"
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              <div className="overflow-hidden border border-white/[0.08] bg-[#070709] lg:col-span-6">
                <img
                  src={ATELIER_IMAGE}
                  alt="Banco de maestro orfebre en el taller de LUXÉ JOYERÍA trabajando un anillo de oro de 18 quilates con esmeralda"
                  referrerPolicy="no-referrer"
                  className="h-full min-h-[300px] w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between border border-white/[0.08] bg-[#0E0E12] p-7 sm:p-10 lg:col-span-6">
                <div>
                  <p className="text-xs tracking-[0.12em] text-[#D4AF37]">
                    Maestría Orfebre · Colombia
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#F5F2EB] sm:text-4xl [text-wrap:balance]">
                    Precisión artesanal en cada quilate y engaste
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#C8C2B6] sm:text-base">
                    En LUXÉ JOYERÍA combinamos técnicas tradicionales de orfebrería colombiana con acabados contemporáneos de alta relojería. Cada anillo, cadena y brazalete se verifica bajo lupa antes de recibir el sello de pureza 750.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#9E978B]">
                    Atendemos solicitudes a medida y entregas aseguradas en Bogotá, Medellín, Cali, Cartagena y todo el territorio nacional.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={openGeneralWhatsApp}
                    className="inline-flex h-11 items-center gap-2 border border-[#D4AF37] px-6 text-xs font-semibold tracking-[0.06em] text-[#D4AF37] transition-colors duration-200 hover:bg-[#D4AF37] hover:text-[#070709] whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Asesoría por WhatsApp (Demo)</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 3-Column Guarantee Strip */}
            <div className="mt-8 grid grid-cols-1 gap-px border border-white/[0.08] bg-white/[0.08] md:grid-cols-3">
              <div className="bg-[#0E0E12] p-6">
                <h3 className="font-display text-xl font-semibold text-[#F5F2EB]">
                  Oro Certificado 18k (750)
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9E978B]">
                  Aleación verificada con certificado de autenticidad en metales preciosos y gemas seleccionadas.
                </p>
              </div>
              <div className="bg-[#0E0E12] p-6">
                <h3 className="font-display text-xl font-semibold text-[#F5F2EB]">
                  Envío Asegurado en Colombia
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9E978B]">
                  Despacho blindado sin costo en compras superiores a $ 2.500.000 COP hacia las principales ciudades.
                </p>
              </div>
              <div className="bg-[#0E0E12] p-6">
                <h3 className="font-display text-xl font-semibold text-[#F5F2EB]">
                  Mantenimiento de Taller
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9E978B]">
                  Limpieza ultrasónica, revisión de garras y pulido profesional incluidos para conservar el brillo original.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 4. Quiet Luxury Footer */}
      <footer id="contacto" className="bg-[#070709] py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="grid grid-cols-1 gap-10 border-b border-white/[0.08] pb-10 md:grid-cols-3">
            <div>
              <span className="font-display text-2xl font-semibold tracking-[0.16em] text-[#F5F2EB]">
                LUXÉ JOYERÍA
              </span>
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#9E978B]">
                Casa digital de alta joyería en oro 18k y relojería. Experiencia interactiva de demostración con precios en pesos colombianos.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.08em] text-[#D4AF37]">
                Colecciones
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#C8C2B6]">
                {(['anillos', 'cadenas', 'pulseras', 'relojes'] as const).map(
                  (cat) => (
                    <li key={cat}>
                      <button
                        type="button"
                        onClick={() => handleNavigateCategory(cat)}
                        className="capitalize transition-colors hover:text-[#D4AF37]"
                      >
                        {cat}
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.08em] text-[#D4AF37]">
                Boutique & Contacto (Demo)
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-[#C8C2B6]">
                Calle 82 # 12-40 · Zona T, Bogotá D.C.
                <br />
                Lunes a Sábado · 10:00 a.m. – 7:00 p.m.
              </p>
              <button
                type="button"
                onClick={openGeneralWhatsApp}
                className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#D4AF37] underline underline-offset-4 hover:text-[#E8CC6E]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Abrir chat WhatsApp (Demo)</span>
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#7E786E] sm:flex-row sm:items-center">
            <p>© 2026 LUXÉ JOYERÍA · Tienda virtual de demostración.</p>
            <p>Sin pasarelas de pago ni bases de datos externas.</p>
          </div>
        </div>
      </footer>

      {/* Compact Floating WhatsApp Demo Button (keeps aggregate mobile sticky < 15%) */}
      <button
        type="button"
        onClick={openGeneralWhatsApp}
        aria-label="Abrir asesoría por WhatsApp de demostración"
        className="group fixed bottom-4 right-4 z-30 inline-flex h-11 items-center gap-2 border border-[#D4AF37]/70 bg-[#0E0E12]/95 px-4 text-xs font-semibold tracking-[0.04em] text-[#F5F2EB] shadow-lg backdrop-blur-md transition-colors duration-200 hover:bg-[#D4AF37] hover:text-[#070709] sm:bottom-6 sm:right-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
      >
        <MessageCircle
          className="h-4 w-4 text-[#D4AF37] transition-colors duration-200 group-hover:text-[#070709]"
          aria-hidden="true"
        />
        <span>WhatsApp Demo</span>
      </button>

      {/* Modals & Drawers */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onAskWhatsApp={openWhatsAppForProduct}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onOpenWhatsAppWithCart={openWhatsAppWithCart}
      />

      <WhatsAppDemoModal
        isOpen={whatsAppOpen}
        initialMessage={whatsAppInitialMsg}
        onClose={() => setWhatsAppOpen(false)}
      />
    </div>
  );
}
