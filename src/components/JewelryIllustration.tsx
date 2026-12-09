import React, { useState } from 'react';
import { AtelierPlateId } from '../data/products';

interface JewelryIllustrationProps {
  plateId: AtelierPlateId;
  name: string;
}

/**
 * Museum-grade luxury Atelier SVG plate used for Edition Atelier items
 * and as a resilient fallback if any product image fails to load.
 */
export const JewelryIllustration: React.FC<JewelryIllustrationProps> = ({ plateId, name }) => {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0B0B0E]"
      role="img"
      aria-label={name}
    >
      {/* Subtle architectural radial glow & hairline grid */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(212, 175, 55, 0.14) 0%, rgba(212, 175, 55, 0.03) 42%, rgba(7, 7, 9, 0.95) 78%)',
        }}
      />
      <svg
        viewBox="0 0 400 300"
        className="relative z-10 h-full w-full p-6"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`goldGrad-${plateId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F6E298" />
            <stop offset="40%" stopColor="#D4AF37" />
            <stop offset="75%" stopColor="#9D7A22" />
            <stop offset="100%" stopColor="#E6C766" />
          </linearGradient>
          <linearGradient id={`goldSoft-${plateId}`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7C5F17" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#F8E7A8" />
          </linearGradient>
          <linearGradient id={`emeraldGrad-${plateId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="50%" stopColor="#059669" />
            <stop offset="100%" stopColor="#064E3B" />
          </linearGradient>
          <linearGradient id={`onyxGrad-${plateId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2A2A32" />
            <stop offset="50%" stopColor="#121216" />
            <stop offset="100%" stopColor="#050507" />
          </linearGradient>
        </defs>

        {/* Subtle geometric atelier frame */}
        <rect
          x="18"
          y="18"
          width="364"
          height="264"
          stroke="rgba(212,175,55,0.16)"
          strokeWidth="0.75"
        />
        <line x1="18" y1="150" x2="34" y2="150" stroke="rgba(212,175,55,0.28)" strokeWidth="0.75" />
        <line x1="366" y1="150" x2="382" y2="150" stroke="rgba(212,175,55,0.28)" strokeWidth="0.75" />

        {renderPlateGeometry(plateId)}
      </svg>
    </div>
  );
};

function renderPlateGeometry(plateId: AtelierPlateId) {
  const gold = `url(#goldGrad-${plateId})`;
  const goldSoft = `url(#goldSoft-${plateId})`;
  const emerald = `url(#emeraldGrad-${plateId})`;
  const onyx = `url(#onyxGrad-${plateId})`;

  switch (plateId) {
    case 'solitaire-ring':
      return (
        <g>
          <ellipse cx="200" cy="176" rx="58" ry="52" stroke={gold} strokeWidth="10" />
          <ellipse cx="200" cy="176" rx="53" ry="47" stroke={goldSoft} strokeWidth="2" />
          <polygon points="200,82 224,104 214,126 186,126 176,104" fill="#F8F6F0" stroke={gold} strokeWidth="2" />
          <polyline points="176,104 200,112 224,104" stroke="#CBD5E1" strokeWidth="1" />
          <line x1="200" y1="82" x2="200" y2="126" stroke="#CBD5E1" strokeWidth="1" />
        </g>
      );

    case 'signet-onyx':
      return (
        <g>
          <ellipse cx="200" cy="168" rx="64" ry="56" stroke={gold} strokeWidth="14" />
          <ellipse cx="200" cy="168" rx="55" ry="47" stroke="#070709" strokeWidth="3" />
          <rect x="164" y="96" width="72" height="44" rx="10" fill={gold} stroke={goldSoft} strokeWidth="2" />
          <rect x="172" y="104" width="56" height="28" rx="6" fill={onyx} stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
          <line x1="178" y1="110" x2="210" y2="110" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
        </g>
      );

    case 'emerald-ring':
      return (
        <g>
          <ellipse cx="200" cy="174" rx="58" ry="52" stroke={gold} strokeWidth="9" />
          <rect x="150" y="122" width="22" height="16" rx="2" fill="#E5E7EB" stroke={gold} strokeWidth="1.5" />
          <rect x="228" y="122" width="22" height="16" rx="2" fill="#E5E7EB" stroke={gold} strokeWidth="1.5" />
          <rect x="172" y="94" width="56" height="44" rx="6" fill={gold} />
          <polygon points="184,100 216,100 222,107 222,125 216,132 184,132 178,125 178,107" fill={emerald} stroke="#A7F3D0" strokeWidth="1" />
          <rect x="188" y="108" width="24" height="16" stroke="rgba(255,255,255,0.35)" strokeWidth="0.9" />
        </g>
      );

    case 'cuban-chain':
    case 'figaro-chain':
      return (
        <g>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const x = 102 + i * 34;
            const y = 136 + Math.sin(i * 0.7) * 14;
            const w = plateId === 'figaro-chain' && i % 3 === 0 ? 44 : 32;
            return (
              <g key={i} transform={`rotate(${i % 2 === 0 ? 18 : -14} ${x + 16} ${y + 12})`}>
                <rect x={x} y={y} width={w} height="22" rx="11" stroke={gold} strokeWidth="7" />
                <rect x={x + 2} y={y + 2} width={w - 4} height="18" rx="9" stroke={goldSoft} strokeWidth="1.5" />
              </g>
            );
          })}
          <path d="M90 198 C145 232, 255 232, 310 198" stroke={gold} strokeWidth="2.5" strokeDasharray="3 5" opacity="0.55" />
        </g>
      );

    case 'herringbone-chain':
      return (
        <g>
          <path
            d="M84 102 C130 224, 270 224, 316 102"
            stroke={gold}
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M90 105 C134 216, 266 216, 310 105"
            stroke={goldSoft}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="10 4"
          />
          <circle cx="84" cy="102" r="6" fill={gold} />
          <circle cx="316" cy="102" r="6" fill={gold} />
        </g>
      );

    case 'cuff-bracelet':
    case 'link-bracelet':
      return (
        <g>
          {plateId === 'cuff-bracelet' ? (
            <>
              <path
                d="M124 196 A84 64 0 1 1 276 196"
                stroke={gold}
                strokeWidth="18"
                strokeLinecap="round"
              />
              <path
                d="M132 190 A76 56 0 1 1 268 190"
                stroke={goldSoft}
                strokeWidth="3"
                strokeLinecap="round"
              />
            </>
          ) : (
            <g>
              <ellipse cx="200" cy="150" rx="88" ry="52" stroke="rgba(212,175,55,0.22)" strokeWidth="1" strokeDasharray="4 4" />
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                const angle = (i * Math.PI) / 4;
                const cx = 200 + Math.cos(angle) * 78;
                const cy = 150 + Math.sin(angle) * 44;
                return (
                  <rect
                    key={i}
                    x={cx - 18}
                    y={cy - 9}
                    width="36"
                    height="18"
                    rx="9"
                    transform={`rotate(${(angle * 180) / Math.PI + 90} ${cx} ${cy})`}
                    stroke={gold}
                    strokeWidth="5"
                  />
                );
              })}
            </g>
          )}
        </g>
      );

    case 'tennis-bracelet':
      return (
        <g>
          <ellipse cx="200" cy="152" rx="92" ry="52" stroke={gold} strokeWidth="6" />
          {Array.from({ length: 18 }).map((_, i) => {
            const angle = (i * Math.PI * 2) / 18;
            const cx = 200 + Math.cos(angle) * 92;
            const cy = 152 + Math.sin(angle) * 52;
            return (
              <g key={i}>
                <circle cx={cx} cy={cy} r="5.5" fill={gold} />
                <circle cx={cx} cy={cy} r="3.4" fill="#F8FAFC" />
              </g>
            );
          })}
        </g>
      );

    case 'chrono-watch':
    case 'skeleton-watch':
    case 'dress-watch':
      return (
        <g>
          {/* Watch lugs & strap */}
          <rect x="170" y="48" width="60" height="44" rx="4" fill="#18181D" stroke={gold} strokeWidth="1.5" />
          <rect x="170" y="208" width="60" height="44" rx="4" fill="#18181D" stroke={gold} strokeWidth="1.5" />
          {/* Crown */}
          <rect x="258" y="142" width="12" height="16" rx="3" fill={gold} />
          {plateId !== 'dress-watch' && (
            <>
              <rect x="252" y="114" width="9" height="10" rx="2" transform="rotate(24 256 119)" fill={goldSoft} />
              <rect x="252" y="176" width="9" height="10" rx="2" transform="rotate(-24 256 181)" fill={goldSoft} />
            </>
          )}
          {/* Bezel & dial */}
          <circle cx="200" cy="150" r="62" fill={gold} />
          <circle cx="200" cy="150" r="54" fill={onyx} stroke={goldSoft} strokeWidth="1.5" />
          {/* Hour markers */}
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i * Math.PI) / 6;
            const x1 = 200 + Math.cos(a) * 44;
            const y1 = 150 + Math.sin(a) * 44;
            const x2 = 200 + Math.cos(a) * 50;
            const y2 = 150 + Math.sin(a) * 50;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={gold} strokeWidth={i % 3 === 0 ? 2.4 : 1.2} />;
          })}
          {/* Skeleton gears or chrono subdials */}
          {plateId === 'skeleton-watch' && (
            <g opacity="0.85">
              <circle cx="186" cy="138" r="16" stroke={goldSoft} strokeWidth="2" strokeDasharray="4 3" />
              <circle cx="216" cy="162" r="14" stroke={gold} strokeWidth="2" strokeDasharray="3 3" />
              <circle cx="200" cy="176" r="11" stroke="#9CA3AF" strokeWidth="1.5" />
            </g>
          )}
          {plateId === 'chrono-watch' && (
            <g>
              <circle cx="180" cy="150" r="14" stroke={goldSoft} strokeWidth="1.2" />
              <circle cx="220" cy="150" r="14" stroke={goldSoft} strokeWidth="1.2" />
              <circle cx="200" cy="172" r="12" stroke={goldSoft} strokeWidth="1.2" />
            </g>
          )}
          {/* Hands */}
          <line x1="200" y1="150" x2="200" y2="112" stroke={gold} strokeWidth="2.6" strokeLinecap="round" />
          <line x1="200" y1="150" x2="226" y2="164" stroke={gold} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="200" cy="150" r="4" fill={gold} />
        </g>
      );
  }
}

interface ProductMediaProps {
  imageSrc?: string;
  plateId: AtelierPlateId;
  alt: string;
  className?: string;
}

export const ProductMedia: React.FC<ProductMediaProps> = ({
  imageSrc,
  plateId,
  alt,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (!imageSrc || hasError) {
    return (
      <div className={`h-full w-full ${className}`}>
        <JewelryIllustration plateId={plateId} name={alt} />
      </div>
    );
  }

  return (
    <img
      src={imageSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
};
