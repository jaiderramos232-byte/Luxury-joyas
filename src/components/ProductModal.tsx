import React, { useEffect, useState } from 'react';
import { Check, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { Product, formatCOP } from '../data/products';
import { ProductMedia } from './JewelryIllustration';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: string) => void;
  onAskWhatsApp: (product: Product, variant: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onAskWhatsApp,
}) => {
  const [selectedVariant, setSelectedVariant] = useState<string>('');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0] ?? '');
      setJustAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, selectedVariant || product.variants[0]);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden border border-[#D4AF37]/25 bg-[#0E0E12] shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle de pieza"
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center border border-white/15 bg-[#070709]/85 text-[#F5F2EB] transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#D4AF37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left: Visual showcase */}
        <div className="relative aspect-[4/3] w-full bg-[#09090B] md:aspect-auto md:min-h-[460px]">
          <ProductMedia
            imageSrc={product.imageSrc}
            plateId={product.plateId}
            alt={product.name}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070709]/80 via-transparent to-transparent p-5">
            <span className="text-xs tracking-[0.06em] text-[#D4AF37]">
              {product.editionNote ?? 'Alta Joyería'}
            </span>
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#9E978B]">
              <span>{product.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{product.material}</span>
              <span aria-hidden="true">·</span>
              <span>{product.origin}</span>
            </div>

            <h2
              id="modal-product-title"
              className="mt-3 font-display text-2xl font-semibold leading-tight text-[#F5F2EB] sm:text-3xl"
            >
              {product.name}
            </h2>

            <p className="mt-3 text-xl font-semibold tabular-nums text-[#D4AF37]">
              {formatCOP(product.priceCOP)}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#C8C2B6]">
              {product.description}
            </p>

            {/* Specifications table */}
            <div className="mt-5 grid grid-cols-2 gap-4 border-y border-white/[0.08] py-3 text-xs">
              <div>
                <span className="block text-[#9E978B]">Peso aproximado</span>
                <span className="mt-1 block font-medium tabular-nums text-[#F5F2EB]">
                  {product.weight}
                </span>
              </div>
              <div>
                <span className="block text-[#9E978B]">Disponibilidad</span>
                <span className="mt-1 block font-medium text-[#F5F2EB]">
                  Entrega asegurada 24–72h
                </span>
              </div>
            </div>

            {/* Interactive Variant / Size Selector */}
            <div className="mt-5">
              <span className="block text-xs font-medium text-[#C8C2B6]">
                {product.variantLabel}
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const active = selectedVariant === variant;
                  return (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`h-10 min-w-[68px] border px-3 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                        active
                          ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37]'
                          : 'border-white/15 bg-[#141419] text-[#C8C2B6] hover:border-white/35 hover:text-[#F5F2EB]'
                      }`}
                    >
                      {variant}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3">
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex h-12 w-full items-center justify-center gap-2 bg-[#D4AF37] px-6 text-xs font-semibold tracking-[0.08em] text-[#070709] transition-colors duration-200 hover:bg-[#E8CC6E] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0E12]"
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Agregado a la Bolsa</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  <span>Agregar a la Bolsa</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                onAskWhatsApp(product, selectedVariant || product.variants[0])
              }
              className="inline-flex h-11 w-full items-center justify-center gap-2 border border-white/15 bg-transparent px-6 text-xs font-medium tracking-[0.06em] text-[#F5F2EB] transition-colors duration-200 hover:border-[#D4AF37]/60 hover:text-[#D4AF37] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Consultar por WhatsApp (Demo)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
