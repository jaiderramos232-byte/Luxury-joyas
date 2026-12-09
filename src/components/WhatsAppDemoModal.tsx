import React, { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, Send, X } from 'lucide-react';

interface WhatsAppDemoModalProps {
  isOpen: boolean;
  initialMessage: string;
  onClose: () => void;
}

export const WhatsAppDemoModal: React.FC<WhatsAppDemoModalProps> = ({
  isOpen,
  initialMessage,
  onClose,
}) => {
  const [message, setMessage] = useState(initialMessage);
  const [sentMessages, setSentMessages] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMessage(initialMessage);
      setSentMessages([]);
      setCopied(false);
    }
  }, [isOpen, initialMessage]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSimulateSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) return;
    setSentMessages((prev) => [...prev, trimmed]);
    setMessage('');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message || sentMessages[0] || '');
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-demo-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden border border-[#D4AF37]/30 bg-[#0E0E12] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#121217] px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37]">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="whatsapp-demo-title"
                className="font-display text-lg font-semibold text-[#F5F2EB]"
              >
                Asesoría WhatsApp · LUXÉ JOYERÍA
              </h2>
              <p className="text-xs text-[#9E978B]">
                Canal de demostración · +57 300 000 0000
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana de WhatsApp"
            className="flex h-10 w-10 items-center justify-center text-[#9E978B] transition-colors hover:text-[#F5F2EB]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Simulated chat window */}
        <div className="space-y-3 bg-[#08080A] p-5 max-h-64 overflow-y-auto">
          <div className="max-w-[85%] border border-white/[0.08] bg-[#14141A] p-3.5 text-xs leading-relaxed text-[#E2DDD3]">
            Bienvenido a LUXÉ JOYERÍA. Estoy aquí para asesorarte sobre tallas, certificados de oro 18k y envíos asegurados en Colombia.
          </div>

          {sentMessages.map((msg, idx) => (
            <React.Fragment key={idx}>
              <div className="ml-auto max-w-[85%] border border-[#D4AF37]/30 bg-[#1B1810] p-3.5 text-xs leading-relaxed whitespace-pre-line text-[#F5F2EB]">
                {msg}
              </div>
              <div className="max-w-[85%] border border-white/[0.08] bg-[#14141A] p-3.5 text-xs leading-relaxed text-[#C8C2B6]">
                Mensaje registrado en modo demostración. Un asesor de nuestra boutique en Bogotá confirmaría disponibilidad y despacho asegurado en menos de 15 minutos.
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* Message composer */}
        <form
          onSubmit={handleSimulateSend}
          className="border-t border-white/[0.08] bg-[#0E0E12] p-5"
        >
          <label
            htmlFor="whatsapp-demo-textarea"
            className="block text-xs font-medium text-[#C8C2B6]"
          >
            Mensaje prellenado (editable)
          </label>
          <textarea
            id="whatsapp-demo-textarea"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Escribe tu consulta sobre una joya o reloj..."
            className="mt-2 w-full border border-white/15 bg-[#121217] p-3 text-xs leading-relaxed text-[#F5F2EB] placeholder:text-[#787268] focus:border-[#D4AF37] focus:outline-none"
          />

          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <button
              type="submit"
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 bg-[#D4AF37] px-5 text-xs font-semibold tracking-[0.06em] text-[#070709] transition-colors duration-200 hover:bg-[#E8CC6E] whitespace-nowrap"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Simular Envío</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-11 items-center justify-center gap-2 border border-white/15 px-4 text-xs font-medium text-[#E2DDD3] transition-colors duration-200 hover:border-[#D4AF37]/60 hover:text-[#D4AF37] whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                  <span>Copiado</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copiar Texto</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
