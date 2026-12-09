export type CategoryId = 'todos' | 'anillos' | 'cadenas' | 'pulseras' | 'relojes';

export type AtelierPlateId =
  | 'solitaire-ring'
  | 'signet-onyx'
  | 'emerald-ring'
  | 'cuban-chain'
  | 'figaro-chain'
  | 'herringbone-chain'
  | 'cuff-bracelet'
  | 'tennis-bracelet'
  | 'link-bracelet'
  | 'chrono-watch'
  | 'skeleton-watch'
  | 'dress-watch';

export interface Product {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'todos'>;
  categoryLabel: string;
  priceCOP: number;
  material: string;
  shortSpec: string;
  description: string;
  weight: string;
  origin: string;
  variants: string[];
  variantLabel: string;
  imageSrc?: string;
  plateId: AtelierPlateId;
  featured?: boolean;
  editionNote?: string;
}

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'todos', label: 'Todas las Piezas' },
  { id: 'anillos', label: 'Anillos' },
  { id: 'cadenas', label: 'Cadenas' },
  { id: 'pulseras', label: 'Pulseras' },
  { id: 'relojes', label: 'Relojes' },
];

export const HERO_IMAGE = '/src/assets/images/hero_luxe_joyeria_1796777914037.jpg';
export const ATELIER_IMAGE = '/src/assets/images/atelier_joyeria_maestria_1796777916583.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'anillo-solitario-imperial',
    name: 'Anillo Solitario Imperial',
    category: 'anillos',
    categoryLabel: 'Anillos',
    priceCOP: 6890000,
    material: 'Oro 18k · 750',
    shortSpec: 'Diamante 0.85 ct · Banda pavé artesanal',
    description:
      'Forjado en oro amarillo de 18 quilates con montura catedral de seis garras y diamante central talla brillante rodeado de micro-pavé en la galería.',
    weight: '5.4 g',
    origin: 'Taller Bogotá',
    variants: ['Talla 6', 'Talla 7', 'Talla 8', 'Talla 9'],
    variantLabel: 'Seleccionar talla',
    imageSrc: '/src/assets/images/prod_anillo_solitario_1796777915054.jpg',
    plateId: 'solitaire-ring',
    featured: true,
    editionNote: 'Pieza Insignia',
  },
  {
    id: 'cadena-cubana-soberana',
    name: 'Cadena Cubana Soberana',
    category: 'cadenas',
    categoryLabel: 'Cadenas',
    priceCOP: 11800000,
    material: 'Oro Macizo 18k',
    shortSpec: 'Eslabón 8 mm · Broche de caja con doble seguro',
    description:
      'Eslabones cubanos macizos limados y pulidos a espejo uno a uno para lograr una caída impecable y un destello cálido inconfundible.',
    weight: '42.0 g',
    origin: 'Hecha a mano',
    variants: ['45 cm', '50 cm', '55 cm', '60 cm'],
    variantLabel: 'Longitud',
    imageSrc: '/src/assets/images/prod_cadena_cubana_1796777915167.jpg',
    plateId: 'cuban-chain',
    featured: true,
    editionNote: 'Pieza Insignia',
  },
  {
    id: 'pulsera-brazalete-eterna',
    name: 'Brazalete Arquitectónico Eterna',
    category: 'pulseras',
    categoryLabel: 'Pulseras',
    priceCOP: 8750000,
    material: 'Oro 18k Cepillado',
    shortSpec: 'Perfil biselado · Interior grabado AU750',
    description:
      'Geometría contemporánea en oro amarillo 18k que combina planos satinados al hilo con aristas pulidas a espejo para capturar la luz en cada movimiento.',
    weight: '28.5 g',
    origin: 'Edición Numerada',
    variants: ['17 cm', '18 cm', '19 cm'],
    variantLabel: 'Medida de muñeca',
    imageSrc: '/src/assets/images/prod_pulsera_eterna_1796777916239.jpg',
    plateId: 'cuff-bracelet',
    featured: true,
    editionNote: 'Pieza Insignia',
  },
  {
    id: 'reloj-cronografo-aureus',
    name: 'Reloj Cronógrafo Aureus',
    category: 'relojes',
    categoryLabel: 'Relojes',
    priceCOP: 28900000,
    material: 'Oro 18k · Zafiro',
    shortSpec: 'Calibre automático · Esfera negra rayos de sol',
    description:
      'Cronógrafo mecánico con caja facetada de 41 mm, brazalete integrado en oro 18k cepillado, tres subesferas concéntricas y cristal de zafiro antirreflejo.',
    weight: '168 g',
    origin: 'Alta Relojería',
    variants: ['40 mm', '41 mm'],
    variantLabel: 'Diámetro de caja',
    imageSrc: '/src/assets/images/prod_reloj_chronos_1796777916030.jpg',
    plateId: 'chrono-watch',
    featured: true,
    editionNote: 'Pieza Insignia',
  },
  {
    id: 'anillo-sello-onix',
    name: 'Anillo Sello Ónix Negro',
    category: 'anillos',
    categoryLabel: 'Anillos',
    priceCOP: 4250000,
    material: 'Oro 18k · Ónix',
    shortSpec: 'Tabla plana 11 mm · Ónix natural tallado',
    description:
      'Sello clásico masculino y unisex con bisel en oro amarillo 18k de alto espesor y placa central de ónix negro mate enmarcada a mano.',
    weight: '9.8 g',
    origin: 'Lámina de Taller',
    variants: ['Talla 7', 'Talla 8', 'Talla 9', 'Talla 10'],
    variantLabel: 'Seleccionar talla',
    plateId: 'signet-onyx',
    editionNote: 'Edición Atelier',
  },
  {
    id: 'anillo-esmeralda-muzo',
    name: 'Anillo Esmeralda de Muzo',
    category: 'anillos',
    categoryLabel: 'Anillos',
    priceCOP: 9400000,
    material: 'Oro 18k · Esmeralda',
    shortSpec: 'Esmeralda colombiana 1.10 ct · Corte esmeralda',
    description:
      'Homenaje a la gema insignia de Colombia: esmeralda verde intenso de Muzo engastada entre hombros arquitectónicos de oro 18k y baguettes laterales.',
    weight: '6.2 g',
    origin: 'Muzo · Boyacá',
    variants: ['Talla 6', 'Talla 7', 'Talla 8'],
    variantLabel: 'Seleccionar talla',
    plateId: 'emerald-ring',
    editionNote: 'Edición Atelier',
  },
  {
    id: 'cadena-figaro-milano',
    name: 'Cadena Fígaro Milano',
    category: 'cadenas',
    categoryLabel: 'Cadenas',
    priceCOP: 5650000,
    material: 'Oro 18k · 750',
    shortSpec: 'Ancho 4.5 mm · Tejido clásico 3x1 biselado',
    description:
      'Secuencia equilibrada de tres eslabones cortos y uno alargado con corte diamante en seis caras para reflejos sobrios sobre prendas oscuras.',
    weight: '19.4 g',
    origin: 'Lámina de Taller',
    variants: ['45 cm', '50 cm', '55 cm'],
    variantLabel: 'Longitud',
    plateId: 'figaro-chain',
    editionNote: 'Edición Atelier',
  },
  {
    id: 'cadena-veneciana-luz',
    name: 'Cadena Espiga Veneciana',
    category: 'cadenas',
    categoryLabel: 'Cadenas',
    priceCOP: 4490000,
    material: 'Oro Amarillo 18k',
    shortSpec: 'Cinta plana 3.8 mm · Caída fluida continua',
    description:
      'Tejido en espiga flexible de perfil ultrafino que abraza la clavícula como un trazo continuo de oro líquido.',
    weight: '15.2 g',
    origin: 'Lámina de Taller',
    variants: ['42 cm', '45 cm', '50 cm'],
    variantLabel: 'Longitud',
    plateId: 'herringbone-chain',
    editionNote: 'Edición Atelier',
  },
  {
    id: 'pulsera-tenis-diamantes',
    name: 'Pulsera Tenis Luz Astral',
    category: 'pulseras',
    categoryLabel: 'Pulseras',
    priceCOP: 13200000,
    material: 'Oro 18k · 3.20 ct',
    shortSpec: 'Engaste 4 garras · Cierre oculto de seguridad',
    description:
      'Línea continua de gemas talla brillante engastadas individualmente en cestas articuladas de oro 18k con doble traba lateral.',
    weight: '14.6 g',
    origin: 'Lámina de Taller',
    variants: ['17 cm', '18 cm', '19 cm'],
    variantLabel: 'Medida de muñeca',
    plateId: 'tennis-bracelet',
    editionNote: 'Edición Atelier',
  },
  {
    id: 'pulsera-eslabon-atelier',
    name: 'Pulsera Eslabón Cartier 18k',
    category: 'pulseras',
    categoryLabel: 'Pulseras',
    priceCOP: 5190000,
    material: 'Oro 18k · 750',
    shortSpec: 'Eslabón alargado 5 mm · Mosquetón reforzado',
    description:
      'Diseño atemporal de eslabones ovalados entrelazados en oro 18k con acabado espejo, ideal para llevar sola o junto a relojería clásica.',
    weight: '16.8 g',
    origin: 'Lámina de Taller',
    variants: ['18 cm', '19 cm', '20 cm'],
    variantLabel: 'Medida de muñeca',
    plateId: 'link-bracelet',
    editionNote: 'Edición Atelier',
  },
  {
    id: 'reloj-esqueleto-nocturno',
    name: 'Reloj Esqueleto Nocturno',
    category: 'relojes',
    categoryLabel: 'Relojes',
    priceCOP: 34500000,
    material: 'Oro Rosa 18k · Zafiro',
    shortSpec: 'Movimiento calado · Reserva de marcha 72 h',
    description:
      'Arquitectura mecánica expuesta con puentes PVD negro antracita, volante visible a las 6 y bisel satinado en oro de 18 quilates.',
    weight: '112 g',
    origin: 'Serie Limitada',
    variants: ['40 mm', '42 mm'],
    variantLabel: 'Diámetro de caja',
    plateId: 'skeleton-watch',
    editionNote: 'Edición Atelier',
  },
  {
    id: 'reloj-ginebra-clasico',
    name: 'Reloj Clásico Ginebra',
    category: 'relojes',
    categoryLabel: 'Relojes',
    priceCOP: 19600000,
    material: 'Oro 18k · Aligátor',
    shortSpec: 'Perfil ultra-fino 6.8 mm · Índices aplicados',
    description:
      'Reloj de vestir de proporciones puras con esfera negra lacada, agujas Dauphine en oro amarillo y correa artesanal en piel negra mate.',
    weight: '78 g',
    origin: 'Lámina de Taller',
    variants: ['38 mm', '40 mm'],
    variantLabel: 'Diámetro de caja',
    plateId: 'dress-watch',
    editionNote: 'Edición Atelier',
  },
];

export function formatCOP(value: number): string {
  const formatted = new Intl.NumberFormat('es-CO', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
  return `$ ${formatted} COP`;
}
