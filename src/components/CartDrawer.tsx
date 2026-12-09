import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { Product, formatCOP } from '../data/products';
import { ProductMedia } from './JewelryIllustration';

export interface CartItem {
  product: Product;
  variant: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, variant: string, delta: number) => void;
  onRemoveItem: (productId: string, variant: string) => void;
  onClearCart: () => void;
  onOpenWhatsAppWithCart: () => void;
}

const FREE_SHIPPING_THRESHOLD_COP = 2500000;

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOpenWhatsAppWithCart,
}) => {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'form' | 'confirmed'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [customerCity, setCustomerCity] = useState('Bogotá D.C.');
  const [customerPhone, setCustomerPhone] = useState('');
  const [demoOrderCode, setDemoOrderCode] = useState('');
  const [confirmedTotal, setConfirmedTotal] = useState(0);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.priceCOP * item.quantity,
    0
  );
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD_COP;
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD_COP - subtotal
  );
  const shippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD_COP) * 100)
  );

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && items.length > 0 && checkoutStep === 'confirmed') {
      setCheckoutStep('cart');
    }
  }, [isOpen, items.length, checkoutStep]);

  if (!isOpen) return null;

  const handleConfirmDemoOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = `LX-${Math.floor(1000 + Math.random() * 9000)}`;
    setDemoOrderCode(randomCode);
    setConfirmedTotal(subtotal);
    onClearCart();
    setCheckoutStep('confirmed');
  };

  const resetAndClose = () => {
    setCheckoutStep('cart');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Bolsa de compras"
      onClick={resetAndClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#0B0B0E] text-[#F5F2EB] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex h-16 items-center justify-between border-b border-white/[0.08] px-6">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold tracking-wide text-[#F5F2EB]">
              Tu Bolsa de Joyería
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Cerrar bolsa"
            className="flex h-10 w-10 items-center justify-center text-[#9E978B] transition-colors duration-200 hover:text-[#F5F2EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {checkoutStep === 'confirmed' ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <CheckCircle2
                className="h-12 w-12 text-[#D4AF37]"
                aria-hidden="true"
              />
              <p className="mt-4 text-xs tracking-[0.08em] text-[#D4AF37]">
                Pedido de Demostración Confirmado
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#F5F2EB]">
                Orden #{demoOrderCode}
              </h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#C8C2B6]">
                Gracias{customerName ? `, ${customerName}` : ''}. Hemos registrado tu solicitud de demostración para envío asegurado en{' '}
                <span className="text-[#F5F2EB]">{customerCity}</span>.
              </p>
              <div className="mt-6 w-full border border-white/10 bg-[#121217] p-4 text-left text-xs">
                <div className="flex items-center justify-between text-[#9E978B]">
                  <span>Total simulado</span>
                  <span className="font-semibold tabular-nums text-[#D4AF37]">
                    {formatCOP(confirmedTotal)}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between text-[#9E978B]">
                  <span>Estado</span>
                  <span className="text-[#F5F2EB]">Demostración sin cobro</span>
                </div>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-7 inline-flex h-11 w-full items-center justify-center bg-[#D4AF37] px-6 text-xs font-semibold tracking-[0.08em] text-[#070709] transition-colors duration-200 hover:bg-[#E8CC6E]"
              >
                Seguir Explorando
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-14 text-center">
              <ShoppingBag
                className="h-10 w-10 text-[#9E978B]/50"
                aria-hidden="true"
              />
              <h3 className="mt-4 font-display text-2xl font-medium text-[#F5F2EB]">
                Tu bolsa está vacía
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#9E978B]">
                Explora nuestra colección de anillos, cadenas, pulseras y relojes en oro 18k.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex h-11 items-center justify-center border border-[#D4AF37] px-6 text-xs font-semibold tracking-[0.08em] text-[#D4AF37] transition-colors duration-200 hover:bg-[#D4AF37] hover:text-[#070709]"
              >
                Ir al Catálogo
              </button>
            </div>
          ) : checkoutStep === 'form' ? (
            <form
              id="demo-checkout-form"
              onSubmit={handleConfirmDemoOrder}
              className="space-y-4"
            >
              <div className="border border-[#D4AF37]/25 bg-[#121217] p-4 text-xs leading-relaxed text-[#C8C2B6]">
                Simulación de compra sin pasarela de pagos ni cargos reales. Verifica los datos de entrega para generar el comprobante de demostración.
              </div>

              <div>
                <label
                  htmlFor="demo-name"
                  className="block text-xs font-medium text-[#C8C2B6]"
                >
                  Nombre completo
                </label>
                <input
                  id="demo-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ej. Valentina Restrepo"
                  className="mt-1.5 h-11 w-full border border-white/15 bg-[#121217] px-3 text-sm text-[#F5F2EB] placeholder:text-[#787268] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="demo-city"
                  className="block text-xs font-medium text-[#C8C2B6]"
                >
                  Ciudad de entrega (Colombia)
                </label>
                <select
                  id="demo-city"
                  value={customerCity}
                  onChange={(e) => setCustomerCity(e.target.value)}
                  className="mt-1.5 h-11 w-full border border-white/15 bg-[#121217] px-3 text-sm text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
                >
                  <option value="Bogotá D.C.">Bogotá D.C.</option>
                  <option value="Medellín">Medellín</option>
                  <option value="Cali">Cali</option>
                  <option value="Barranquilla">Barranquilla</option>
                  <option value="Cartagena">Cartagena</option>
                  <option value="Bucaramanga">Bucaramanga</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="demo-phone"
                  className="block text-xs font-medium text-[#C8C2B6]"
                >
                  Teléfono / WhatsApp
                </label>
                <input
                  id="demo-phone"
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Ej. +57 300 000 0000"
                  className="mt-1.5 h-11 w-full border border-white/15 bg-[#121217] px-3 text-sm text-[#F5F2EB] placeholder:text-[#787268] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => setCheckoutStep('cart')}
                className="text-xs text-[#9E978B] underline underline-offset-4 hover:text-[#F5F2EB]"
              >
                Volver al resumen de la bolsa
              </button>
            </form>
          ) : (
            <div className="space-y-5">
              {/* Free shipping threshold indicator */}
              <div className="border border-white/[0.08] bg-[#121217] p-3.5">
                <p className="text-xs text-[#C8C2B6]">
                  {qualifiesFreeShipping
                    ? 'Tu pedido incluye envío asegurado sin costo en Colombia.'
                    : `Te faltan ${formatCOP(remainingForFreeShipping)} para envío asegurado sin costo.`}
                </p>
                <div className="mt-2 h-1 w-full overflow-hidden bg-white/10">
                  <div
                    className="h-full bg-[#D4AF37] transition-all duration-200"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>

              {/* Itemized cart list */}
              <ul className="divide-y divide-white/[0.08]">
                {items.map((item) => (
                  <li
                    key={`${item.product.id}-${item.variant}`}
                    className="flex gap-4 py-4 first:pt-0"
                  >
                    <div className="h-20 w-24 shrink-0 overflow-hidden border border-white/10 bg-[#121217]">
                      <ProductMedia
                        imageSrc={item.product.imageSrc}
                        plateId={item.product.plateId}
                        alt={item.product.name}
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="truncate font-display text-lg font-medium text-[#F5F2EB]">
                            {item.product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() =>
                              onRemoveItem(item.product.id, item.variant)
                            }
                            aria-label={`Eliminar ${item.product.name}`}
                            className="p-1 text-[#9E978B] transition-colors hover:text-[#F5F2EB]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#9E978B]">
                          {item.variant} · {item.product.material}
                        </p>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-white/15 bg-[#121217]">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(item.product.id, item.variant, -1)
                            }
                            aria-label="Reducir cantidad"
                            className="flex h-8 w-8 items-center justify-center text-[#C8C2B6] hover:text-[#F5F2EB]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-medium tabular-nums text-[#F5F2EB]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(item.product.id, item.variant, 1)
                            }
                            aria-label="Aumentar cantidad"
                            className="flex h-8 w-8 items-center justify-center text-[#C8C2B6] hover:text-[#F5F2EB]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold tabular-nums text-[#D4AF37]">
                          {formatCOP(item.product.priceCOP * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && checkoutStep !== 'confirmed' && (
          <div className="border-t border-white/[0.08] bg-[#09090B] p-6">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#9E978B]">Subtotal estimado</span>
              <span className="text-lg font-semibold tabular-nums text-[#F5F2EB]">
                {formatCOP(subtotal)}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#9E978B]">
              Precios de demostración en pesos colombianos · IVA incluido.
            </p>

            <div className="mt-5 flex flex-col gap-2.5">
              {checkoutStep === 'cart' ? (
                <>
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('form')}
                    className="inline-flex h-12 w-full items-center justify-center bg-[#D4AF37] px-6 text-xs font-semibold tracking-[0.08em] text-[#070709] transition-colors duration-200 hover:bg-[#E8CC6E]"
                  >
                    Finalizar Pedido (Demostración)
                  </button>
                  <button
                    type="button"
                    onClick={onOpenWhatsAppWithCart}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 border border-white/15 bg-transparent px-6 text-xs font-medium tracking-[0.06em] text-[#F5F2EB] transition-colors duration-200 hover:border-[#D4AF37]/60 hover:text-[#D4AF37]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Enviar Pedido por WhatsApp (Demo)</span>
                  </button>
                </>
              ) : (
                <button
                  type="submit"
                  form="demo-checkout-form"
                  className="inline-flex h-12 w-full items-center justify-center bg-[#D4AF37] px-6 text-xs font-semibold tracking-[0.08em] text-[#070709] transition-colors duration-200 hover:bg-[#E8CC6E]"
                >
                  Confirmar Pedido de Demostración
                </button>
              )}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
