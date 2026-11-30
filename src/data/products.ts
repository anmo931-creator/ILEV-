import {
  Product,
  ProductCategory,
  Shade,
  CustomerReview,
  ModelDiversityShowcase,
} from '../types/index.ts';
import { Language } from '../i18n/translations.ts';

export const IMG = {
  HERO: '/src/assets/images/hero_ileve_campaign_1794327832036.jpg',
  EDITORIAL: '/src/assets/images/ileve_editorial_formula_1794327834767.jpg',
  DUAL_CLEAN: '/src/assets/images/ileve_dual_stick_clean_1794856506453.jpg',
  DUAL_GLOW: '/src/assets/images/ileve_dual_glow_tube_1794925156630.jpg',
  BLUR_STICK: '/src/assets/images/ileve_blur_stick_clean_1794933688861.jpg',
  SQUARE_MATTE: '/src/assets/images/ileve_square_matte_clean_1794933689392.jpg',
  LIPSTICK_CLEAN: '/src/assets/images/ileve_lipstick_clean_1794856507638.jpg',
  SATIN_STICK: '/src/assets/images/product_ileve_satin_stick_1794329323911.jpg',
  SLIM_BALM: '/src/assets/images/ileve_slim_balm_stick_1794925157137.jpg',
  VELVET_TINT: '/src/assets/images/ileve_velvet_tint_pure_1794856655017.jpg',
  REFILLS: '/src/assets/images/ileve_refill_cartridges_clean_1794933690392.jpg',
  LINER_CLEAN: '/src/assets/images/ileve_lipliner_clean_1794856507820.jpg',
  LINER_PURE: '/src/assets/images/ileve_lipliner_pure_1794856652067.jpg',
  LINER_RET: '/src/assets/images/ileve_retractable_liner_1794925157382.jpg',
  GLOSS_CLEAN: '/src/assets/images/ileve_gloss_clean_1794856509443.jpg',
  GLOSS_PURE: '/src/assets/images/ileve_gloss_pure_1794856653114.jpg',
  SERUM_PLUMP: '/src/assets/images/ileve_serum_plumper_1794925159836.jpg',
  OIL_CLEAN: '/src/assets/images/ileve_lip_oil_clean_1794856509051.jpg',
  OIL_PURE: '/src/assets/images/ileve_lip_oil_pure_1794856653648.jpg',
  POUCH_LINEN: '/src/assets/images/ileve_pouch_linen_1794934280990.jpg',
  POUCH_VELVET: '/src/assets/images/ileve_pouch_velvet_1794934281585.jpg',
  POUCH_VANITY: '/src/assets/images/ileve_pouch_vanity_1794934282984.jpg',
  POUCH_BOUCLE: '/src/assets/images/ileve_pouch_boucle_1794934283166.jpg',
  COFFRET_LUX: '/src/assets/images/ileve_luxury_coffret_box_1794925160231.jpg',
  COFFRET_TRIO: '/src/assets/images/ileve_trio_coffret_clean_1794933691120.jpg',
  MODEL_CARMIN: '/src/assets/images/model_ileve_deep_carmin_1794855231696.jpg',
  MODEL_FAIR: '/src/assets/images/model_ileve_fair_rose_1794855232118.jpg',
  MODEL_GLOSS: '/src/assets/images/model_ileve_golden_gloss_1794855231867.jpg',
  MODEL_SILVER: '/src/assets/images/model_ileve_silver_bordeaux_1794855233554.jpg',
} as const;

export const SIGNATURE_SHADES: Shade[] = [
  {
    id: 'shade-01',
    name: 'Terracotta Sienne',
    code: 'N° 01',
    hex: '#B35D5B',
    finish: 'Velours Mat',
    undertone: 'Càlid',
    description: 'Terracotta mediterrània equilibrada que realça pells oliva, daurades i bronze.',
  },
  {
    id: 'shade-02',
    name: 'Rouge Carmin',
    code: 'N° 02',
    hex: '#9B1A28',
    finish: 'Velours Mat',
    undertone: 'Fred',
    description: 'Vermell clàssic d’alta costura amb pigment fred per il·luminar el somriure.',
  },
  {
    id: 'shade-03',
    name: 'Bois de Rose',
    code: 'N° 03',
    hex: '#A76A6E',
    finish: 'Satiné Lumineux',
    undertone: 'Neutre',
    description: 'Rosa fusta neutre universal concebut per al ritual diari en tot tipus de pells.',
  },
  {
    id: 'shade-04',
    name: 'Bordeaux Minuit',
    code: 'N° 04',
    hex: '#611926',
    finish: 'Velours Mat',
    undertone: 'Fred',
    description: 'Borgonya profund vellutat d’alta intensitat per a acabats sofisticats de nit.',
  },
  {
    id: 'shade-05',
    name: 'Nude Poudre',
    code: 'N° 05',
    hex: '#C49A8E',
    finish: 'Satiné Lumineux',
    undertone: 'Neutre',
    description: 'Beix rosat sedós de textura lleugera que suavitza el contorn natural.',
  },
  {
    id: 'shade-06',
    name: 'Miel Glacé',
    code: 'N° 06',
    hex: '#D6A46D',
    finish: 'Glaze Miroir',
    undertone: 'Càlid',
    description: 'Brillant ambre daurat translúcid amb reflexos càlids de llum solar.',
  },
];

export const SHADE_DESCRIPTIONS: Record<string, LocalizedText> = {
  'shade-01': {
    ca: 'Terracotta mediterrània equilibrada que realça pells oliva, daurades i bronze.',
    en: 'Balanced Mediterranean terracotta flattering olive, golden, and bronze complexions.',
    fr: 'Terracotta méditerranéenne équilibrée qui sublime les peaux olives, dorées et bronzées.',
  },
  'shade-02': {
    ca: 'Vermell clàssic d’alta costura amb pigment fred per il·luminar el somriure.',
    en: 'Classic couture crimson with cool blue undertones to brighten your smile.',
    fr: 'Rouge classique haute couture à sous-ton froid pour illuminer le sourire.',
  },
  'shade-03': {
    ca: 'Rosa fusta neutre universal concebut per al ritual diari en tot tipus de pells.',
    en: 'Universal neutral rosewood crafted for effortless everyday wear on every skin tone.',
    fr: 'Bois de rose neutre universel conçu pour le rituel quotidien sur toutes les carnations.',
  },
  'shade-04': {
    ca: 'Borgonya profund vellutat d’alta intensitat per a acabats sofisticats de nit.',
    en: 'High-intensity velvety deep burgundy tailored for sophisticated evening looks.',
    fr: 'Bordeaux profond velouté haute intensité pour des finis sophistiqués de soirée.',
  },
  'shade-05': {
    ca: 'Beix rosat sedós de textura lleugera que suavitza el contorn natural.',
    en: 'Silky rosy beige with a weightless veil that softens natural lip contours.',
    fr: 'Beige rosé soyeux à texture légère qui adoucit le contour naturel des lèvres.',
  },
  'shade-06': {
    ca: 'Brillant ambre daurat translúcid amb reflexos càlids de llum solar.',
    en: 'Translucent golden honey amber gloss with warm sunlit reflection.',
    fr: 'Éclat ambré doré translucide aux reflets solaires chaleureux.',
  },
};

export interface LocalizedText {
  ca: string;
  en: string;
  fr: string;
}

export interface ProductTranslationEntry {
  frenchSubname: LocalizedText;
  description: LocalizedText;
  detailedDescription: LocalizedText;
  finish: LocalizedText;
  volume: LocalizedText;
  tag?: LocalizedText;
  benefits: { ca: string[]; en: string[]; fr: string[] };
  keyActives: { name: LocalizedText; description: LocalizedText }[];
  shades: Record<string, LocalizedText>;
}

const t3 = (ca: string, en: string, fr: string): LocalizedText => ({ ca, en, fr });

interface VariantBlueprint {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  refillable?: boolean;
  image: string;
  secondaryImage?: string;
  subname: LocalizedText;
  description: LocalizedText;
  detailedDescription: LocalizedText;
  finish: LocalizedText;
  volume: LocalizedText;
  tag: LocalizedText;
  benefits: { ca: string[]; en: string[]; fr: string[] };
  actives: { name: LocalizedText; description: LocalizedText }[];
  shades: {
    id: string;
    name: string;
    code: string;
    hex: string;
    finish: Shade['finish'];
    undertone: Shade['undertone'];
    desc: LocalizedText;
  }[];
}

// ---------------------------------------------------------------------------
// 20 PINTALLAVIS (lipstick)
// ---------------------------------------------------------------------------
const LIPSTICK_BLUEPRINTS: VariantBlueprint[] = [
  {
    id: 'ileve-barra-vellutada',
    name: 'Barra Vellutada Suprema',
    category: 'lipstick',
    price: 14,
    originalPrice: 18,
    rating: 4.9,
    reviewsCount: 312,
    refillable: true,
    image: IMG.LIPSTICK_CLEAN,
    secondaryImage: IMG.MODEL_CARMIN,
    subname: t3('Pintallavis Mat Hidratant en Estoig Recarregable de Llautó', 'Hydrating Velvet Matte Lipstick in Refillable Brass Case', 'Rouge Mat Velours Hydratant en Écrin Rechargeable'),
    description: t3('Color intens en una sola passada amb textura empolsada suau que no resseca gràcies als tripèptids.', 'Rich single-swipe pigment with a cushioned soft-matte veil that hydrates with peptides.', 'Couleur intense en un seul passage au fini velours poudré enrichi aux peptides.'),
    detailedDescription: t3('Formulada amb micropigments minerals mols en fred durant 48 hores i ceres veganes.', 'Cold-milled mineral micro-pigments suspended in silky plant waxes.', 'Micropigments minéraux broyés à froid 48h dans des cires véganes.'),
    finish: t3('Velours Mat Confort', 'Comfort Velvet Matte', 'Mat Velours Confort'),
    volume: t3('3.8 g / Net Wt. 0.13 oz.', '3.8 g / Net Wt. 0.13 oz.', '3.8 g / Net Wt. 0.13 oz.'),
    tag: t3('Signatura Clàssica', 'Classic Signature', 'Signature Classique'),
    benefits: {
      ca: ['Pigmentació pura 12 hores', 'Estoig magnètic recarregable', 'Sense parabens ni silicones'],
      en: ['12-hour pure pigment', 'Magnetic refillable case', 'Silicone & paraben free'],
      fr: ['Pigmentation pure 12h', 'Étui aimanté rechargeable', 'Sans parabènes ni silicones'],
    },
    actives: [
      { name: t3('Àcid Hialurònic Micronitzat', 'Micronized Hyaluronic Acid', 'Acide Hyaluronique Micronisé'), description: t3('Reté la hidratació tot el dia.', 'Locks moisture throughout the day.', 'Retient l’hydratation toute la journée.') },
      { name: t3('Mantega de Karité Bio', 'Organic Shea Butter', 'Beurre de Karité Bio'), description: t3('Nodreix i protegeix la pell labial.', 'Nourishes and softens lips.', 'Nourrit et protège les lèvres.') },
    ],
    shades: SIGNATURE_SHADES.slice(0, 5).map((s) => ({
      id: s.id,
      name: s.name,
      code: s.code,
      hex: s.hex,
      finish: s.finish,
      undertone: s.undertone,
      desc: SHADE_DESCRIPTIONS[s.id] || t3(s.description, s.description, s.description),
    })),
  },
  ...[
    ['ileve-barra-square-velvet', 'Barra Quadrada · Velours Couture', 16, 22, IMG.SQUARE_MATTE, IMG.MODEL_SILVER, 'Velours Escultural', 'Square Couture', 'Vellut Carré', '#961C2C', 'Carmin Royal', 'Escultural 01'],
    ['ileve-barra-blur-nuage', 'Estilet Blur · Efecte Núvol Mat', 14, 19, IMG.BLUR_STICK, IMG.MODEL_FAIR, 'Difuminat Suau', 'Cloud Blur', 'Flouté Nuage', '#BA686B', 'Nuage Terracotta', 'Blur 01'],
    ['ileve-barra-satine-lumiere', 'Barra Setinada · Lumière Seda', 15, 20, IMG.SATIN_STICK, IMG.MODEL_GLOSS, 'Setinat Lluminós', 'Silk Satin', 'Satin Lumière', '#B8767A', 'Bois de Rose Satin', 'Satin 02'],
    ['ileve-barra-slim-baum', 'Bàlsam Color · Slim Hidra-Pèptids', 13, 17, IMG.SLIM_BALM, IMG.MODEL_FAIR, 'Bàlsam Tintat', 'Peptide Balm', 'Baume Teinté', '#CA8286', 'Pétale Baume', 'Baume 01'],
    ['ileve-tinta-nuage-velours', 'Tinta Llavis · Velours Aquarel·la', 12, 16, IMG.VELVET_TINT, IMG.MODEL_CARMIN, 'Tinta Vellutada', 'Velvet Stain', 'Encre Velours', '#8D283A', 'Cerise Aquarelle', 'Encre 01'],
    ['ileve-barra-recarrega-terracotta', 'Recàrrega Eco · Terracotta Pur', 11, 15, IMG.REFILLS, IMG.MODEL_GLOSS, 'Recàrrega Mat', 'Eco Refill', 'Recharge Éco', '#B35D5B', 'Terracotta Sienne', 'Refill 01'],
    ['ileve-barra-bordeaux-opulent', 'Barra Nit · Bordeaux Opulent', 16, 21, IMG.LIPSTICK_CLEAN, IMG.MODEL_SILVER, 'Mat Profund', 'Evening Wine', 'Bordeaux Soir', '#5E1824', 'Bordeaux Minuit', 'Nuit 02'],
    ['ileve-barra-nude-cachemire', 'Barra Diària · Nude Cachemire', 14, 18, IMG.SATIN_STICK, IMG.MODEL_FAIR, 'Satinat Nude', 'Daily Cashmere', 'Nude Quotidien', '#C3948A', 'Cachemire Nude', 'Nude 03'],
    ['ileve-barra-rouge-barcelona', 'Barra Edició · Vermell Diagonal', 15, 20, IMG.SQUARE_MATTE, IMG.MODEL_CARMIN, 'Velours Vermell', 'Crimson Edit', 'Rouge Barcelone', '#A41D2D', 'Vermell Diagonal', 'BCN 01'],
    ['ileve-barra-corail-soleil', 'Barra Solar · Corall Mediterrani', 14, 18, IMG.BLUR_STICK, IMG.MODEL_GLOSS, 'Corall Setinat', 'Sunlit Coral', 'Corail Soleil', '#D16D60', 'Corall Solaire', 'Sol 01'],
    ['ileve-barra-rose-antique', 'Barra Poètica · Rose Antique', 14, 18, IMG.LIPSTICK_CLEAN, IMG.MODEL_FAIR, 'Empolsat Clàssic', 'Vintage Rose', 'Rose Antique', '#B27279', 'Rose Poudré', 'Poème 01'],
    ['ileve-barra-prune-velours', 'Barra Intens · Pruna Vellutada', 15, 20, IMG.SQUARE_MATTE, IMG.MODEL_SILVER, 'Pruna Mat', 'Plum Velvet', 'Prune Velours', '#6F263D', 'Prune Royale', 'Prune 02'],
    ['ileve-barra-santal-nude', 'Barra Mineral · Santal & Figa', 14, 19, IMG.SLIM_BALM, IMG.MODEL_GLOSS, 'Setinat Mineral', 'Fig & Sandal', 'Figue & Santal', '#9C635A', 'Figue Douce', 'Santal 01'],
    ['ileve-barra-atelier-paris', 'Barra Couture · Saint-Honoré 142', 17, 23, IMG.LIPSTICK_CLEAN, IMG.MODEL_CARMIN, 'Mat Alta Costura', 'Atelier Couture', 'Haute Couture', '#8A1C2A', 'Rouge Honoré', 'Paris 01'],
    ['ileve-barra-peonia-fresca', 'Barra Fresca · Peònia Setinada', 13, 17, IMG.SATIN_STICK, IMG.MODEL_FAIR, 'Rosa Setinat', 'Fresh Peony', 'Pivoine Satin', '#C96F82', 'Pivoine Claire', 'Fleur 01'],
    ['ileve-barra-moka-glace', 'Barra Espresso · Moka & Cacau', 15, 19, IMG.BLUR_STICK, IMG.MODEL_SILVER, 'Marró Vellutat', 'Espresso Matte', 'Moka Velours', '#74483D', 'Cacao Torréfié', 'Moka 01'],
    ['ileve-barra-greige-chic', 'Barra Minimal · Ambre Greige', 14, 18, IMG.SLIM_BALM, IMG.MODEL_FAIR, 'Nude Neutre', 'Minimal Greige', 'Greige Chic', '#AA8377', 'Sable Greige', 'Min 01'],
    ['ileve-barra-framboise-poudree', 'Barra Berry · Framboise Poudrée', 14, 18, IMG.VELVET_TINT, IMG.MODEL_CARMIN, 'Gerds Empolsat', 'Berry Powder', 'Framboise Mat', '#A73452', 'Framboise Douce', 'Berry 02'],
    ['ileve-barra-dor-hydratant', 'Barra Tractament · Oro Botànic', 16, 21, IMG.SATIN_STICK, IMG.MODEL_GLOSS, 'Tractament Color', 'Botanical Care', 'Soin Doré', '#BA7F6B', 'Caramel Botànic', 'Soin 01'],
  ].map(([id, name, price, orig, img, sec, finishCa, tagEn, tagFr, hex, shadeName, code]): VariantBlueprint => ({
    id: id as string,
    name: name as string,
    category: 'lipstick',
    price: price as number,
    originalPrice: orig as number,
    rating: 4.8,
    reviewsCount: 94,
    refillable: true,
    image: img as string,
    secondaryImage: sec as string,
    subname: t3('Pintallavis d’Autor Vegà amb Pèptids i Karité Bio', 'Vegan Signature Lipstick with Peptides & Organic Shea', 'Rouge à Lèvres Végan aux Peptides et Karité Bio'),
    description: t3(`Fórmula cremosa i pigmentada en acabat ${finishCa} pensada per aportar confort durador sense marcar línies d'expressió.`, `Creamy high-pigment formula in a ${tagEn} finish crafted for weightless comfort.`, `Formule crémeuse haute pigmentation au fini ${tagFr} pensée pour un confort durable.`),
    detailedDescription: t3('Molt en fred durant 48 hores amb olis vegetals de jojoba i rosa mosqueta.', 'Cold-milled 48 hours with cold-pressed jojoba and rosehip oils.', 'Broyée à froid pendant 48h aux huiles de jojoba et rosier muscat.'),
    finish: t3(finishCa as string, tagEn as string, tagFr as string),
    volume: t3('3.8 g / Net Wt. 0.13 oz.', '3.8 g / Net Wt. 0.13 oz.', '3.8 g / Net Wt. 0.13 oz.'),
    tag: t3(finishCa as string, tagEn as string, tagFr as string),
    benefits: {
      ca: ['Color saturat en una sola passada', 'Fórmula vegana enriquida amb pèptids', 'Textura elàstica que no resseca'],
      en: ['One-swipe editorial saturation', 'Peptide-enriched vegan cushion', 'Non-drying elastic film'],
      fr: ['Saturation intense en un geste', 'Formule végane aux peptides', 'Film souple sans dessèchement'],
    },
    actives: [{ name: t3('Tripèptids & Karité Bio', 'Tripeptides & Shea', 'Tripeptides & Karité'), description: t3('Nodreixen i suavitzen el relleu labial.', 'Smooth and cushion lips daily.', 'Nourrissent et lissent la bouche.') }],
    shades: [
      { id: `${id}-s1`, name: shadeName as string, code: code as string, hex: hex as string, finish: 'Velours Mat', undertone: 'Neutre', desc: t3('To calibrat per a pells clares, mitjanes i fosques.', 'Calibrated across fair, medium, and deep complexions.', 'Nuance calibrée pour toutes carnations.') },
      { id: `${id}-s2`, name: 'Terracotta Sienne', code: 'N° 01', hex: '#B35D5B', finish: 'Satiné Lumineux', undertone: 'Càlid', desc: t3('Clàssic càlid mediterrani ILEVÉ.', 'ILEVÉ warm Mediterranean classic.', 'Classique chaud méditerranéen ILEVÉ.') },
    ],
  })),
];

// ---------------------------------------------------------------------------
// 20 GLOSS & OLIS LABIALS (gloss)
// ---------------------------------------------------------------------------
const GLOSS_BLUEPRINTS: VariantBlueprint[] = [
  {
    id: 'ileve-gloss-volum',
    name: 'Gloss Voluminitzador amb Pèptids',
    category: 'gloss',
    price: 11,
    originalPrice: 15,
    rating: 4.9,
    reviewsCount: 274,
    refillable: false,
    image: IMG.GLOSS_CLEAN,
    secondaryImage: IMG.MODEL_GLOSS,
    subname: t3('Tractament Voluminitzador Brillant Efecte Mirall Sense Enganxar', 'Mirror-Shine Peptide Plumping Lip Treatment — Zero Stickiness', 'Soin Gloss Repulpant Effet Miroir Non Collant'),
    description: t3('Brillantor vidre 3D amb tripèptids biomimètics que allisen línies fines sense sensació enganxosa ni picor.', '3D crystal glass glaze powered by biomimetic tripeptides with zero sticky pull.', 'Brillance cristal 3D aux tripeptides biomimétiques sans effet collant ni picotement.'),
    detailedDescription: t3('Conté oli de llavor de gerd i vitamina E antioxidant.', 'Enriched with raspberry seed oil and antioxidant vitamin E.', 'Enrichi en huile de pépins de framboise et vitamine E.'),
    finish: t3('Vidre Mirall amb Pèptids', 'Peptide Glass Mirror', 'Verre Miroir aux Peptides'),
    volume: t3('6.5 ml / 0.22 fl. oz.', '6.5 ml / 0.22 fl. oz.', '6.5 ml / 0.22 fl. oz.'),
    tag: t3('Best-Seller Gloss', 'Best-Selling Gloss', 'Gloss Culte'),
    benefits: {
      ca: ['Efecte volum sense picor irritant', 'Brillantor vidre zero enganxosa', 'Hidratació intensiva de 10 hores'],
      en: ['Sting-free plumping care', 'Zero-stickiness mirror glass shine', '10-hour barrier hydration'],
      fr: ['Galbe naturel sans picotement', 'Brillance miroir non collante', 'Hydratation 10 heures'],
    },
    actives: [{ name: t3('Palmitoyl Tripeptide-1', 'Palmitoyl Tripeptide-1', 'Palmitoyl Tripeptide-1'), description: t3('Estimula fermesa i llisor labial.', 'Supports smoothness and lip bounce.', 'Lisse et galbe les lèvres.') }],
    shades: [
      { id: 'gl-01', name: 'Miel Glacé', code: 'G-01', hex: '#D6A46D', finish: 'Glaze Miroir', undertone: 'Càlid', desc: t3('Ambre daurat transparent.', 'Sheer golden honey sheen.', 'Ambre doré transparent.') },
      { id: 'gl-02', name: 'Cristal Rose', code: 'G-02', hex: '#E1A2A9', finish: 'Glaze Miroir', undertone: 'Neutre', desc: t3('Rosa pètal cristal·lí.', 'Crystal petal pink glaze.', 'Rose pétale cristallin.') },
    ],
  },
  ...[
    ['ileve-oli-nectar-botanic', 'Oli Nèctar Botànic · Escualà', 12, 16, IMG.OIL_CLEAN, IMG.MODEL_GLOSS, 'Oli Setinat', 'Squalane Oil', 'Huile Squalane', '#DFB66F', 'Ambre Miel', 'Oli 01'],
    ['ileve-serum-plumper-hyalu', 'Sèrum Llavis · Àcid Hialurònic 3D', 13, 17, IMG.SERUM_PLUMP, IMG.MODEL_FAIR, 'Sèrum Mirall', 'Hyalu Serum', 'Sérum Hyalu', '#D8969F', 'Rosée Plump', 'Ser 01'],
    ['ileve-gloss-cristal-pur', 'Gloss Cristal · Transparència Mirall', 11, 14, IMG.GLOSS_PURE, IMG.MODEL_CARMIN, 'Vidre Pur', 'Crystal Clear', 'Cristal Pur', '#F1DCE0', 'Eau Pure', 'Clr 01'],
    ['ileve-gloss-bordeaux-sheer', 'Gloss Vinil · Bordeaux Transparent', 12, 16, IMG.GLOSS_CLEAN, IMG.MODEL_SILVER, 'Vinil Bordeus', 'Sheer Wine', 'Vinyle Bordeaux', '#6F1E31', 'Vin Cristal', 'Vin 01'],
    ['ileve-oli-rosa-mosqueta', 'Oli Nutritiu · Rosa Mosqueta & Jojoba', 12, 15, IMG.OIL_PURE, IMG.MODEL_FAIR, 'Oli Rosa', 'Rosehip Oil', 'Huile Rosier', '#D28B95', 'Rose Nectar', 'Oli 02'],
    ['ileve-gloss-nacre-rose', 'Gloss Nacre · Pètal Irisat', 11, 15, IMG.GLOSS_PURE, IMG.MODEL_GLOSS, 'Nacre Or Rosa', 'Rose Pearl', 'Nacre Or Rose', '#DA97A0', 'Pétale Doré', 'Nac 01'],
    ['ileve-serum-peptides-corail', 'Sèrum Gloss · Corall & Pèptids', 13, 17, IMG.SERUM_PLUMP, IMG.MODEL_GLOSS, 'Sèrum Corall', 'Peptide Coral', 'Corail Peptides', '#D47B6B', 'Corail Lumière', 'Cor 01'],
    ['ileve-oli-nit-reparador', 'Oli de Nit · Reparador Ceramides', 14, 18, IMG.OIL_CLEAN, IMG.MODEL_FAIR, 'Tractament Nit', 'Night Oil', 'Huile Nuit', '#E3C3B9', 'Cocon Nuit', 'Nuit 01'],
    ['ileve-gloss-terracotta-glaze', 'Gloss Lacat · Terracotta Glaze', 12, 16, IMG.GLOSS_CLEAN, IMG.MODEL_CARMIN, 'Lacat Càlid', 'Terracotta Glaze', 'Laque Terracotta', '#B6635E', 'Terracotta Glaze', 'Ter 01'],
    ['ileve-gloss-toffee-caramel', 'Gloss Cremós · Toffee & Avellana', 11, 14, IMG.GLOSS_PURE, IMG.MODEL_GLOSS, 'Crema Lacada', 'Creamy Toffee', 'Laque Toffee', '#B67B67', 'Toffee Lac', 'Tof 01'],
    ['ileve-oli-argania-taronger', 'Oli Preciós · Flor de Taronger', 12, 16, IMG.OIL_PURE, IMG.MODEL_GLOSS, 'Oli Neroli', 'Neroli Oil', 'Huile Néroli', '#DDB26B', 'Néroli d’Or', 'Ner 01'],
    ['ileve-gloss-framboise-miroir', 'Gloss Fruita · Framboise Miroir', 12, 15, IMG.GLOSS_CLEAN, IMG.MODEL_CARMIN, 'Mirall Gerds', 'Berry Mirror', 'Miroir Framboise', '#AC445E', 'Framboise Eau', 'Ber 01'],
    ['ileve-serum-colagen-vegan', 'Sèrum Actiu · Col·lagen Vegetal', 14, 18, IMG.SERUM_PLUMP, IMG.MODEL_SILVER, 'Volum Fermesa', 'Vegan Collagen', 'Collagène Végan', '#C78791', 'Nacre Rose', 'Col 01'],
    ['ileve-oli-figa-mediterrania', 'Oli Suau · Figa & Ametlla Dolça', 12, 15, IMG.OIL_CLEAN, IMG.MODEL_GLOSS, 'Oli Figa', 'Fig Lip Oil', 'Huile Figue', '#A96B6E', 'Figue Miroir', 'Fig 01'],
    ['ileve-gloss-xampany-lumiere', 'Gloss Festa · Champagne Lumière', 12, 16, IMG.GLOSS_PURE, IMG.MODEL_GLOSS, 'Reflex Xampany', 'Champagne Glow', 'Éclat Champagne', '#DEC19A', 'Champagne Or', 'Xam 01'],
    ['ileve-gloss-cafe-creme', 'Gloss Moka · Cafè Crème Glacé', 11, 15, IMG.GLOSS_CLEAN, IMG.MODEL_CARMIN, 'Glaze Marró', 'Coffee Glaze', 'Café Glacé', '#8A5A4E', 'Café Lac', 'Caf 01'],
    ['ileve-oli-menta-fresca', 'Oli Refrescant · Menta & Eucalyptol', 11, 14, IMG.OIL_PURE, IMG.MODEL_FAIR, 'Efecte Fresc', 'Fresh Mint Oil', 'Huile Menthe', '#DAE8DF', 'Menthe Cristal', 'Men 01'],
    ['ileve-gloss-rouge-vinyle', 'Gloss Intens · Rouge Vinyle', 13, 17, IMG.GLOSS_CLEAN, IMG.MODEL_CARMIN, 'Vinil Vermell', 'Vinyl Crimson', 'Vinyle Rouge', '#9B1A28', 'Rouge Laque', 'Vin 02'],
    ['ileve-serum-beaute-nu', 'Bàlsam Líquid · Beauté Nue', 12, 15, IMG.SERUM_PLUMP, IMG.MODEL_FAIR, 'Sèrum Nude', 'Sheer Balm Glow', 'Beauté Nue', '#CC9D95', 'Nude Glacé', 'Nue 01'],
  ].map(([id, name, price, orig, img, sec, finishCa, tagEn, tagFr, hex, shadeName, code]): VariantBlueprint => ({
    id: id as string,
    name: name as string,
    category: 'gloss',
    price: price as number,
    originalPrice: orig as number,
    rating: 4.9,
    reviewsCount: 118,
    refillable: false,
    image: img as string,
    secondaryImage: sec as string,
    subname: t3('Brillant i Oli Nutritiu amb Tripèptids Sense Sensació Enganxosa', 'Non-Sticky Botanical Gloss & Peptide Oil', 'Gloss & Huile Végétale aux Peptides Non Collants'),
    description: t3(`Fórmula botànica brillant (${finishCa}) enriquida amb escualà d'oliva per hidratar, suavitzar i aportar llum vidre.`, `Glossy plant-oil formula (${tagEn}) with olive squalane for smooth glassy shine.`, `Formule huile botanique brillante (${tagFr}) au squalane d’olive et éclat miroir.`),
    detailedDescription: t3('Aplicador anatòmic suau que abraça el contorn del llavi en una sola passada.', 'Plush contoured wand hugs natural lip curves effortlessly.', 'Applicateur ergonomique ultra doux épousant parfaitement les lèvres.'),
    finish: t3(finishCa as string, tagEn as string, tagFr as string),
    volume: t3('6.5 ml / 0.22 fl. oz.', '6.5 ml / 0.22 fl. oz.', '6.5 ml / 0.22 fl. oz.'),
    tag: t3(finishCa as string, tagEn as string, tagFr as string),
    benefits: {
      ca: ['Acabat mirall zero enganxós', 'Nodreix fins a 10 hores', 'Fórmula vegana amb escualà i pèptids'],
      en: ['Mirror glow with zero sticky feel', 'Up to 10-hour plush hydration', 'Vegan squalane & peptide care'],
      fr: ['Éclat miroir sans effet collant', 'Hydratation 10h continue', 'Soin végan au squalane et peptides'],
    },
    actives: [{ name: t3('Escualà Vegetal & Pèptids', 'Plant Squalane & Peptides', 'Squalane Végétal & Peptides'), description: t3('Retenen la humitat i allisen plecs.', 'Seal moisture and smooth vertical lines.', 'Scellent l’hydratation et lissent.') }],
    shades: [{ id: `${id}-s1`, name: shadeName as string, code: code as string, hex: hex as string, finish: 'Glaze Miroir', undertone: 'Neutre', desc: t3('Brillantor translúcida modulable per portar sol o sobre barra.', 'Wear alone or layer over any matte lipstick.', 'À porter seul ou sur un rouge mat.') }],
  })),
];

// ---------------------------------------------------------------------------
// 20 PERFILADORS DE LLAVIS (lipliner)
// ---------------------------------------------------------------------------
const LIPLINER_BLUEPRINTS: VariantBlueprint[] = [
  {
    id: 'ileve-perfilador-precisio',
    name: "Perfilador d'Alta Precisió",
    category: 'lipliner',
    price: 9,
    originalPrice: 12,
    rating: 4.9,
    reviewsCount: 245,
    refillable: false,
    image: IMG.LINER_CLEAN,
    secondaryImage: IMG.MODEL_CARMIN,
    subname: t3('Llapis Contorn Cremós Llarga Durada de Fusta Sostenible', 'Creamy Long-Wear Lip Contour Pencil in Sustainable Cedar', 'Crayon Contour Crémeux Longue Tenue en Cèdre Durable'),
    description: t3('Llisca sense estirar la pell i fixa el color fins a 12 hores evitant que el pintallavis migri fora del contorn.', 'Glides effortlessly without tugging to lock color cleanly for up to 12 hours.', 'Glisse sans effort et fixe le rouge jusqu’à 12 heures sans débordement.'),
    detailedDescription: t3('Fusta de cedre californià certificada FSC amb oli de jojoba i vitamina E.', 'FSC-certified cedar wood enriched with jojoba oil and vitamin E.', 'Bois de cèdre certifié FSC enrichi à l’huile de jojoba et vitamine E.'),
    finish: t3('Contorn Mat Precís', 'Precision Matte Contour', 'Contour Mat Précis'),
    volume: t3('1.4 g / Net Wt. 0.05 oz.', '1.4 g / Net Wt. 0.05 oz.', '1.4 g / Net Wt. 0.05 oz.'),
    tag: t3('Precisió 12h', '12h Precision', 'Précision 12h'),
    benefits: {
      ca: ['Impedeix sagnats i migracions de color', 'Textura cremosa molt fàcil de difuminar', 'Fórmula vegana waterproof'],
      en: ['Prevents feathering outside lip lines', 'Creamy easy-to-blend texture', 'Waterproof vegan grip'],
      fr: ['Empêche le rouge de filer', 'Texture crémeuse estompable', 'Tenue waterproof végane'],
    },
    actives: [{ name: t3('Ceres Vegetals de Carnauba', 'Vegetable Carnauba Wax', 'Cire Végétale de Carnauba'), description: t3('Assegura traç net resistent a begudes.', 'Delivers crisp drink-resistant lines.', 'Assure un tracé net longue durée.') }],
    shades: SIGNATURE_SHADES.slice(0, 4).map((s) => ({
      id: s.id,
      name: s.name,
      code: s.code,
      hex: s.hex,
      finish: 'Crème Contour',
      undertone: s.undertone,
      desc: SHADE_DESCRIPTIONS[s.id] || t3(s.description, s.description, s.description),
    })),
  },
  ...[
    ['ileve-crayon-gel-waterproof', 'Perfilador Gel · Waterproof 16h', 10, 14, IMG.LINER_RET, 'Gel 16h', '16h Gel', 'Gel 16h', '#9B4D4B', 'Sienne Waterproof', 'Gel 01'],
    ['ileve-crayon-bois-sculptant', 'Perfilador Escultor · Ombra 3D', 8, 11, IMG.LINER_PURE, 'Ombra Natural', '3D Contour', 'Ombre 3D', '#9B6F68', 'Taupe Ombre', '3D 01'],
    ['ileve-crayon-retractil-pinceau', 'Estilet Retràctil · Amb Pinzell', 11, 14, IMG.LINER_RET, 'Doble Pinzell', 'Brush Tip', 'Embout Pinceau', '#B35D5B', 'Terracotta Pro', 'Pro 01'],
    ['ileve-crayon-nude-universel', 'Perfilador Invisible · Fixador Net', 8, 11, IMG.LINER_CLEAN, 'Barrera Transparent', 'Clear Lock', 'Cire Claire', '#EFE3DD', 'Base Invisible', 'Inv 01'],
    ['ileve-crayon-nuit-bordeaux', 'Perfilador Gala · Bordeus Profund', 9, 12, IMG.LINER_PURE, 'Bordeus Mat', 'Bordeaux Edit', 'Bordeaux Mat', '#641A28', 'Bordeaux Gala', 'Gal 01'],
    ['ileve-crayon-satin-glisse', 'Perfilador Seda · Especial Gloss', 9, 12, IMG.LINER_CLEAN, 'Contorn Setinat', 'Satin Liner', 'Crayon Satin', '#BC7C6C', 'Pêche Satin', 'Sat 01'],
    ['ileve-crayon-taupe-cendree', 'Perfilador Fred · Taupe Cendré', 9, 12, IMG.LINER_RET, 'Taupe Fred', 'Cool Taupe', 'Taupe Froid', '#926D67', 'Taupe Cendré', 'Tau 01'],
    ['ileve-crayon-rose-ancien', 'Perfilador Clàssic · Rose Ancien', 7, 10, IMG.LINER_PURE, 'Rosa Antic 7€', 'Classic €7', 'Classique 7€', '#AD6B74', 'Rose Poudre', 'Cla 02'],
    ['ileve-crayon-rouge-vif', 'Perfilador Studio · Vermell Pur', 9, 12, IMG.LINER_CLEAN, 'Vermell Fix', 'Studio Red', 'Rouge Pur', '#9E1B2B', 'Carmin Studio', 'Stu 01'],
    ['ileve-crayon-moka-torre', 'Perfilador Profund · Cafè Torrat', 9, 13, IMG.LINER_RET, 'Pells Daurades', 'Rich Espresso', 'Café Torréfié', '#6E4237', 'Moka Torréfié', 'Moka 01'],
    ['ileve-crayon-caramel-miel', 'Perfilador Càlid · Caramel Miel', 8, 11, IMG.LINER_PURE, 'Parella Gloss', 'Caramel Line', 'Duo Caramel', '#A76E56', 'Caramel Miel', 'Mel 01'],
    ['ileve-crayon-framboise-vive', 'Perfilador Berry · Framboise Viu', 8, 11, IMG.LINER_CLEAN, 'Gerds Fresc', 'Bright Berry', 'Framboise Vive', '#A32D49', 'Framboise Vif', 'Ber 01'],
    ['ileve-crayon-beurre-karite', 'Perfilador Nutritiu · Karité Suau', 9, 12, IMG.LINER_PURE, 'Suau Hidratant', 'Shea Glide', 'Karité Doux', '#B9817B', 'Bois Velours', 'Kar 01'],
    ['ileve-crayon-prune-minuit', 'Perfilador Intens · Pruna Fosca', 9, 12, IMG.LINER_RET, 'Pruna Nit', 'Deep Plum', 'Prune Nuit', '#682438', 'Prune Obscure', 'Pru 01'],
    ['ileve-crayon-petale-claire', 'Perfilador Pàl·lid · Pétale Doux', 8, 11, IMG.LINER_CLEAN, 'Pells Clares', 'Fair Pink', 'Pétale Clair', '#C78E94', 'Pétale Doux', 'Pet 01'],
    ['ileve-crayon-cannelle-epice', 'Perfilador Canyella · Terracotta Suau', 8, 11, IMG.LINER_PURE, 'Canyella Càlid', 'Spiced Clay', 'Cannelle Douce', '#A55A4B', 'Cannelle', 'Can 01'],
    ['ileve-crayon-marbre-nude', 'Perfilador Diari · Beige Sable', 7, 10, IMG.LINER_CLEAN, 'Essencial 7€', 'Daily Beige', 'Beige Sable', '#C19A8E', 'Sable Mat', 'Sab 01'],
    ['ileve-crayon-cerise-noire', 'Perfilador Noir · Cirera Negra', 9, 13, IMG.LINER_RET, 'Cirera Intensa', 'Black Cherry', 'Cerise Noire', '#581523', 'Cerise Noire', 'Cer 01'],
    ['ileve-crayon-atelier-duo', 'Perfilador Pro · Bisellat Precís', 10, 13, IMG.LINER_RET, 'Punta Bisellada', 'Chiseled Tip', 'Mine Biseautée', '#9C5C58', 'Sienne Pro', 'Art 01'],
  ].map(([id, name, price, orig, img, finishCa, tagEn, tagFr, hex, shadeName, code]): VariantBlueprint => ({
    id: id as string,
    name: name as string,
    category: 'lipliner',
    price: price as number,
    originalPrice: orig as number,
    rating: 4.8,
    reviewsCount: 88,
    refillable: false,
    image: img as string,
    secondaryImage: IMG.MODEL_CARMIN,
    subname: t3('Perfilador Labial de Precisió Cremosa Anti-Migració', 'Anti-Feathering Creamy Precision Lip Contour Pencil', 'Crayon Lèvres Précision Crémeuse Anti-Filage'),
    description: t3(`Defineix i amplia òpticament la forma del llavi (${finishCa}) amb traç suau que es fon perfectament sota barra o gloss.`, `Sculpts and frames lip contours (${tagEn}) without tugging or harsh edges.`, `Redessine et agrandit visuellement la bouche (${tagFr}) avec une glisse crémeuse.`),
    detailedDescription: t3('Enriquit amb vitamina E antioxidant i oli de jojoba daurat.', 'Enriched with antioxidant vitamin E and cold-pressed jojoba.', 'Enrichi en vitamine E et huile de jojoba dorée.'),
    finish: t3(finishCa as string, tagEn as string, tagFr as string),
    volume: t3('1.2 g / Net Wt. 0.04 oz.', '1.2 g / Net Wt. 0.04 oz.', '1.2 g / Net Wt. 0.04 oz.'),
    tag: t3(finishCa as string, tagEn as string, tagFr as string),
    benefits: {
      ca: ['Fixa qualsevol barra sense sagnats', 'Traç sedós en una passada', 'Resistent a begudes fins a 12h'],
      en: ['Locks lipsticks without bleeding', 'Single-swipe creamy precision', 'Up to 12-hour drink resistance'],
      fr: ['Fixe le rouge sans bavure', 'Tracé soyeux en un passage', 'Tenue boissons jusqu’à 12h'],
    },
    actives: [{ name: t3('Oli de Jojoba & Vitamina E', 'Jojoba Oil & Vitamin E', 'Huile de Jojoba & Vitamine E'), description: t3('Flexibilitzen el traç sense marcar pell seca.', 'Condition lip edges gently.', 'Assouplissent le contour des lèvres.') }],
    shades: [{ id: `${id}-s1`, name: shadeName as string, code: code as string, hex: hex as string, finish: 'Crème Contour', undertone: 'Neutre', desc: t3('To equilibrat per perfilar i omplir el llavi sencer.', 'Balanced pigment suitable for full lip fill.', 'Teinte équilibrée pour contour ou remplissage.') }],
  })),
];

// ---------------------------------------------------------------------------
// 20 NECESSERS PER AL MAQUILLATGE (pouch)
// ---------------------------------------------------------------------------
const POUCH_BLUEPRINTS: VariantBlueprint[] = [
  ['ileve-neceser-lin-signature', 'Necesser Lli Natural · ILEVÉ Atelier', 18, 24, IMG.POUCH_LINEN, IMG.POUCH_BOUCLE, 'Lli Orgànic', 'Organic Linen', 'Lin Bio', '#D8CFC2', 'Sable Naturel', 'Lin 01', '21 × 13 × 7 cm'],
  ['ileve-neceser-velours-bordeaux', 'Necesser Vellut Acoltxat · Bordeaux Minuit', 22, 29, IMG.POUCH_VELVET, IMG.POUCH_VANITY, 'Vellut Couture', 'Quilted Velvet', 'Velours Matelassé', '#611926', 'Bordeaux Minuit', 'Vel 01', '22 × 14 × 8 cm'],
  ['ileve-neceser-vanity-cuir-vega', 'Vanity Estructurat · Pell Vegana Ivori', 34, 42, IMG.POUCH_VANITY, IMG.POUCH_LINEN, 'Vanity Viatge', 'Vegan Vanity', 'Vanity Voyage', '#E5DDD0', 'Ivori Crème', 'Van 01', '25 × 17 × 11 cm'],
  ['ileve-neceser-boucle-set', 'Dúo Necesser Bouclé & Porta-pinzells', 28, 36, IMG.POUCH_BOUCLE, IMG.POUCH_LINEN, 'Pack Bouclé', 'Bouclé + Roll', 'Duo Bouclé', '#EFEAE1', 'Crème Atelier', 'Bou 01', '23 × 15 × 9 cm'],
  ['ileve-neceser-slim-bossa', 'Estoig Slim de Bossa · Tots els Essencials', 14, 18, IMG.POUCH_LINEN, IMG.POUCH_VELVET, 'Format Bossa', 'Handbag Slim', 'Format Sac', '#C8BEB0', 'Lin Brut', 'Slim 01', '19 × 9 × 4 cm'],
  ['ileve-neceser-doble-cremallera', 'Organitzador Doble Compartiment · Nuit', 26, 34, IMG.POUCH_VELVET, IMG.POUCH_VANITY, 'Doble Pis', 'Dual Zip Case', 'Double Zip', '#4B1621', 'Cerise Noire', 'Duo 02', '23 × 15 × 10 cm'],
  ['ileve-neceser-porta-barres-4', 'Funda Vertical · 4 Barres & Estilets 2-en-1', 16, 21, IMG.POUCH_VANITY, IMG.POUCH_VELVET, '4 Compartiments', '4-Slot Holder', 'Étui 4 Rouges', '#D2C5B4', 'Beige Grège', 'Lip 04', '14 × 11 × 4 cm'],
  ['ileve-neceser-gran-tocador', 'Cofre Gran de Tocador · Divisors Ajustables', 38, 48, IMG.POUCH_VANITY, IMG.POUCH_BOUCLE, 'Gran Capacitat', 'Pro Organizer', 'Grand Vanity', '#DFD5C6', 'Amande Douce', 'Pro 01', '28 × 20 × 12 cm'],
  ['ileve-neceser-mirall-integrat', 'Necesser Amb Mirall Magnètic · Studio Touch', 24, 31, IMG.POUCH_LINEN, IMG.POUCH_VANITY, 'Mirall Inclòs', 'Built-in Mirror', 'Miroir Intégré', '#CFC6B8', 'Lin Sable', 'Mir 01', '20 × 12 × 6 cm'],
  ['ileve-neceser-pinzells-impermeable', 'Manta Porta-pinzells & Perfiladors · Lli', 19, 25, IMG.POUCH_BOUCLE, IMG.POUCH_LINEN, '12 Pinzells', 'Brush Roll', 'Trousse Pinceaux', '#E6E0D5', 'Lli Ivori', 'Br 12', '24 × 19 cm'],
  ['ileve-neceser-cabina-transparent', 'Kit Cabina Viatge · Aprovat Aeroport + Necesser', 25, 32, IMG.POUCH_VANITY, IMG.POUCH_LINEN, 'Normativa Viatge', 'Cabin Approved', 'Format Cabine', '#D8CEC0', 'Voyage Clair', 'Cab 01', '21 × 15 × 8 cm'],
  ['ileve-neceser-mini-moneder-labial', 'Mini Clutch Labial · Cadeneta Or', 15, 20, IMG.POUCH_VELVET, IMG.POUCH_LINEN, 'Mini Clutch', 'Mini Lip Case', 'Mini Pochette', '#7A242B', 'Rouge Atelier', 'Min 01', '12 × 9 × 3.5 cm'],
  ['ileve-neceser-vellut-espiga', 'Necesser Espiga Suau · Edició Terracotta', 23, 30, IMG.POUCH_VELVET, IMG.POUCH_BOUCLE, 'Edició Terracotta', 'Terracotta Trim', 'Finition Or', '#9E4B49', 'Terracotta Sienne', 'Esp 01', '22 × 13 × 8 cm'],
  ['ileve-neceser-maleta-capsa', 'Maletí Weekend · Bellesa & Tractament Facial', 42, 54, IMG.POUCH_VANITY, IMG.POUCH_VELVET, 'Weekend XL', 'Weekend Train', 'Valisette XL', '#DDD2C2', 'Beige Champagne', 'Wkd 01', '30 × 21 × 14 cm'],
  ['ileve-neceser-coto-organitzador', 'Bossa Interior de Cotó Orgànic · 6 Butxaques', 17, 22, IMG.POUCH_LINEN, IMG.POUCH_BOUCLE, '6 Butxaques', '6-Pocket Insert', '6 Poches Coton', '#EAE4DA', 'Coton Écru', 'Org 06', '22 × 14 × 7 cm'],
  ['ileve-neceser-metallitzat-champagne', 'Necesser Nit Satinat · Champagne Doré', 21, 27, IMG.POUCH_BOUCLE, IMG.POUCH_VELVET, 'Teixit Satinat', 'Satin Evening', 'Satin Soirée', '#DFC79C', 'Or Champagne', 'Chm 01', '20 × 12 × 6 cm'],
  ['ileve-neceser-imantat-atelier', 'Estoig Tancament Magnètic · Escriptori', 24, 30, IMG.POUCH_VANITY, IMG.POUCH_LINEN, 'Obertura 180°', 'Flat-Lay Case', 'Ouverture 180°', '#E2D9CB', 'Pierre Calme', 'Mag 01', '21 × 12 × 7 cm'],
  ['ileve-neceser-termoaillant-estiu', 'Necesser Protecció Tèrmica · Platja & Estiu', 22, 28, IMG.POUCH_LINEN, IMG.POUCH_VANITY, 'Folre Tèrmic', 'Thermal Shield', 'Doublure Thermique', '#D2C8B8', 'Lin Soleil', 'Thm 01', '21 × 13 × 7 cm'],
  ['ileve-neceser-trio-niats', 'Set 3 Necessers Niats · S, M i L', 44, 58, IMG.POUCH_BOUCLE, IMG.POUCH_VANITY, 'Trio 3 Mides', 'Nested Trio 3x', 'Trio 3 Tailles', '#CBBFA9', 'Trio Naturel', 'Tri 03', '16 / 21 / 26 cm'],
  ['ileve-neceser-edicio-regal', 'Necesser Personalitzable · Edició Regal ILEVÉ', 27, 35, IMG.POUCH_VELVET, IMG.POUCH_LINEN, 'Ideal Regal', 'Gift Edition', 'Édition Cadeau', '#7A242B', 'Bordeaux Doré', 'Reg 01', '22 × 14 × 9 cm'],
].map(([id, name, price, orig, img, sec, tagCa, tagEn, tagFr, hex, shadeName, code, dims]): VariantBlueprint => ({
  id: id as string,
  name: name as string,
  category: 'pouch',
  price: price as number,
  originalPrice: orig as number,
  rating: 4.9,
  reviewsCount: 84,
  refillable: false,
  image: img as string,
  secondaryImage: sec as string,
  subname: t3(`Necesser d'Atelier (${dims}) amb Folre Impermeable Antimanchas`, `Atelier Makeup Bag (${dims}) with Wipe-Clean Stainproof Lining`, `Trousse Maquillage (${dims}) avec Doublure Imperméable Lavable`),
  description: t3(`Dissenyat expressament per protegir pintallavis, estilets 2-en-1, perfiladors i gloss amb cremallera metàl·lica daurada i compartiments interiors (${dims}).`, `Tailored to protect lipsticks, 2-in-1 stylos, and glosses inside an easy-clean organized interior (${dims}).`, `Conçue pour protéger rouges à lèvres, stylos 2-en-1 et pinceaux avec zip doré et doublure lavable (${dims}).`),
  detailedDescription: t3(`Mesures exteriors de ${dims} amb costures reforçades, butxaca interior amb cremallera i teixits 100% vegans.`, `Measures ${dims} with reinforced stitching, zippered pocket, and 100% vegan certified textiles.`, `Dimensions ${dims} avec coutures renforcées, poche zippée et textiles 100% végans.`),
  finish: t3(tagCa as string, tagEn as string, tagFr as string),
  volume: t3(dims as string, dims as string, dims as string),
  tag: t3(tagCa as string, tagEn as string, tagFr as string),
  benefits: {
    ca: ['Folre interior impermeable fàcil de netejar', 'Cremallera metàl·lica fluida en to or', 'Cintes elàstiques per a barres en posició vertical'],
    en: ['Wipe-clean waterproof satin lining', 'Smooth brushed-gold zipper', 'Elastic loops hold lipsticks upright'],
    fr: ['Doublure imperméable facile à nettoyer', 'Fermeture éclair dorée haute qualité', 'Passants élastiques pour rouges verticaux'],
  },
  actives: [{ name: t3('Teixit Vegà & Folre Antimanchas', 'Vegan Textile & Wipe-Clean Lining', 'Textile Végan & Doublure Lavable'), description: t3('Rentable amb drap humit sense perdre estructura.', 'Cleans effortlessly with a damp cloth.', 'Nettoyage facile avec un linge humide.') }],
  shades: [
    { id: `${id}-s1`, name: shadeName as string, code: code as string, hex: hex as string, finish: 'Velours Mat', undertone: 'Neutre', desc: t3(`Acabat exterior ${tagCa} · Mides ${dims}.`, `${tagEn} exterior finish · ${dims}.`, `Finition ${tagFr} · ${dims}.`) },
  ],
}));

// ---------------------------------------------------------------------------
// 20 ESTILETS 2-EN-1 ESTRELLA (dual)
// ---------------------------------------------------------------------------
const DUAL_BLUEPRINTS: VariantBlueprint[] = [
  {
    id: 'ileve-dual-stylo',
    name: 'Estilet Dual 2-en-1 · ILEVÉ Signatura',
    category: 'dual',
    price: 18,
    originalPrice: 24,
    rating: 5.0,
    reviewsCount: 418,
    refillable: true,
    image: IMG.DUAL_CLEAN,
    secondaryImage: IMG.MODEL_CARMIN,
    subname: t3('Doble Extrem en un Sol Envàs: Perfilador de Precisió & Barra Vellutada', 'Dual-Ended Single Tube: Precision Lip Liner & Velvet Lipstick', 'Double Embout en un Seul Écrin : Crayon & Rouge Velours'),
    description: t3('La gran innovació d’ILEVÉ: un sol tub daurat que reuneix en un extrem el perfilador retràctil waterproof i a l’altre la barra vellutada exactament a joc.', 'ILEVÉ signature innovation: one brushed-gold barrel uniting a waterproof retractable lip liner at one end and matched velvet lipstick at the other.', 'L’innovation phare ILEVÉ : un écrin doré réunissant crayon contour waterproof d’un côté et rouge velours assorti de l’autre.'),
    detailedDescription: t3('Estalvia espai al necesser i garanteix harmonia cromàtica absoluta entre perfilat i farcit.', 'Saves space in your makeup bag while guaranteeing seamless shade harmony.', 'Gain de place immédiat et harmonie parfaite entre contour et rouge.'),
    finish: t3('Contorn Fix + Vellut Mat', 'Stay-Put Liner + Velvet Matte', 'Contour Fixe + Velours Mat'),
    volume: t3('4.6 g (1.4g perfilador + 3.2g barra)', '4.6 g (1.4g liner + 3.2g lipstick)', '4.6 g (1.4g crayon + 3.2g rouge)'),
    tag: t3('Producte Estrella', 'Flagship Star', 'Produit Étoile'),
    benefits: {
      ca: ['2 eines en 1 sol envàs de llautó daurat', 'Tons 100% calibrats entre si', 'Estalvi del 30% respecte a comprar per separat'],
      en: ['2 essentials inside 1 brushed-gold tube', '100% calibrated matching shades', 'Save 30% vs. buying separately'],
      fr: ['2 indispensables dans 1 seul écrin doré', 'Teintes parfaitement assorties', '30% d’économie à l’achat'],
    },
    actives: [
      { name: t3('Complex Tripeptide-38', 'Tripeptide-38 Complex', 'Complexe Tripeptide-38'), description: t3('Suavitza i protegeix la mucosa labial.', 'Smooths and cushions lips.', 'Lisse et protège les lèvres.') },
    ],
    shades: [
      { id: 'd-01', name: 'Terracotta Sienne Duo', code: '2-en-1 N°01', hex: '#B35D5B', finish: 'Velours Mat', undertone: 'Càlid', desc: t3('Perfilador Terracotta + Barra Vellutada Terracotta Sienne.', 'Terracotta Liner + Terracotta Sienne Velvet Lipstick.', 'Crayon Terracotta + Rouge Terracotta Sienne.') },
      { id: 'd-02', name: 'Rouge Carmin Duo', code: '2-en-1 N°02', hex: '#9B1A28', finish: 'Velours Mat', undertone: 'Fred', desc: t3('Perfilador Carmin + Barra Mat Rouge Carmin.', 'Carmin Liner + Rouge Carmin Velvet Lipstick.', 'Crayon Carmin + Rouge Carmin.') },
      { id: 'd-03', name: 'Bois de Rose Duo', code: '2-en-1 N°03', hex: '#A76A6E', finish: 'Satiné Lumineux', undertone: 'Neutre', desc: t3('Perfilador Rosa Fusta + Barra Setinada Bois de Rose.', 'Rosewood Liner + Satin Bois de Rose Lipstick.', 'Crayon Bois de Rose + Rouge Satiné.') },
      { id: 'd-04', name: 'Bordeaux Minuit Duo', code: '2-en-1 N°04', hex: '#611926', finish: 'Velours Mat', undertone: 'Fred', desc: t3('Perfilador Vi Profund + Barra Mat Bordeaux Minuit.', 'Deep Wine Liner + Bordeaux Minuit Matte.', 'Crayon Vin Profond + Rouge Bordeaux.') },
    ],
  },
  ...[
    ['ileve-dual-gloss-serum', 'Estilet Dual 2-en-1 · Perfilador + Gloss', 19, 25, IMG.DUAL_GLOW, 'Perfilador + Gloss', 'Liner + Gloss', 'Crayon + Gloss', '#CC838A', 'Rosée Gloss Duo', 'Duo 02'],
    ['ileve-dual-nude-diari', 'Estilet Dual 2-en-1 · Nude Cotidien', 18, 24, IMG.DUAL_CLEAN, 'Nude Diari', 'Daily Nude', 'Nude Quotidien', '#C3948A', 'Nude Poudre Duo', 'Duo 03'],
    ['ileve-dual-blur-poudre', 'Estilet Dual 2-en-1 · Blur Empolsat', 18, 24, IMG.BLUR_STICK, 'Efecte Difuminat', 'Soft Blur', 'Flouté Mat', '#BA6E6C', 'Sienne Blur Duo', 'Duo 04'],
    ['ileve-dual-ombres-3d', 'Estilet Dual 2-en-1 · Volum Òptic 3D', 19, 26, IMG.DUAL_GLOW, 'Contorn Fosc + Clar', 'Ombré 3D', 'Ombré 3D', '#B17772', 'Ombré Sable Duo', 'Duo 05'],
    ['ileve-dual-baume-caring', 'Estilet Dual 2-en-1 · Perfilador + Bàlsam', 17, 23, IMG.SLIM_BALM, 'Hidratant 12h', 'Liner + Balm', 'Crayon + Baume', '#C78286', 'Pétale Soin Duo', 'Duo 06'],
    ['ileve-dual-carmin-nit', 'Estilet Dual 2-en-1 · Gala & Vermell', 19, 26, IMG.DUAL_CLEAN, 'Alta Costura', 'Gala Red', 'Rouge Gala', '#9B1A28', 'Carmin Gala Duo', 'Duo 07'],
    ['ileve-dual-bordeaux-velours', 'Estilet Dual 2-en-1 · Bordeus Vellutat', 19, 26, IMG.DUAL_CLEAN, 'Mat Borgonya', 'Bordeaux Velvet', 'Bordeaux Velours', '#611926', 'Bordeaux Duo', 'Duo 08'],
    ['ileve-dual-corail-riviera', 'Estilet Dual 2-en-1 · Corall Riviera', 18, 24, IMG.DUAL_GLOW, 'Estiu Lluminós', 'Riviera Coral', 'Corail Riviera', '#D17062', 'Riviera Duo', 'Duo 09'],
    ['ileve-dual-espresso-chic', 'Estilet Dual 2-en-1 · Espresso & Caramel', 18, 24, IMG.DUAL_CLEAN, 'Subto Càlid', 'Espresso Chic', 'Espresso Chic', '#855346', 'Espresso Nude Duo', 'Duo 10'],
    ['ileve-dual-framboise-matte', 'Estilet Dual 2-en-1 · Gerds & Tinta', 18, 24, IMG.VELVET_TINT, 'Gerds Vellut', 'Berry Velvet', 'Framboise Mat', '#A63350', 'Framboise Duo', 'Duo 11'],
    ['ileve-dual-prune-soiree', 'Estilet Dual 2-en-1 · Pruna de Nit', 19, 25, IMG.SQUARE_MATTE, 'Pruna Profund', 'Plum Night', 'Prune Soirée', '#6F243C', 'Prune Nocturne Duo', 'Duo 12'],
    ['ileve-dual-rose-mariage', 'Estilet Dual 2-en-1 · Rosa Noces & Esdeveniments', 18, 24, IMG.DUAL_GLOW, 'Rosa Romàntic', 'Bridal Rose', 'Rose Cérémonie', '#BF7D84', 'Mariage Rose Duo', 'Duo 13'],
    ['ileve-dual-sable-dore', 'Estilet Dual 2-en-1 · Sable Doré Satinat', 18, 24, IMG.SATIN_STICK, 'Satinat Daurat', 'Golden Satin', 'Satin Doré', '#BA8B74', 'Sable Doré Duo', 'Duo 14'],
    ['ileve-dual-terracotta-intense', 'Estilet Dual 2-en-1 · Terracotta Brasa', 18, 25, IMG.DUAL_CLEAN, 'Terracotta Pura', 'Terracotta Rich', 'Terracotta Intense', '#A6524B', 'Brasa Sienne Duo', 'Duo 15'],
    ['ileve-dual-recarregable-or', 'Estilet Dual 2-en-1 · Edició Recarregable Or', 21, 28, IMG.REFILLS, 'Doble Recàrrega', 'Refillable Gold', 'Rechargeable Or', '#A96660', 'Atelier Or Duo', 'Eco 01'],
    ['ileve-dual-poudre-minimal', 'Estilet Dual 2-en-1 · Seda Nude Minimal', 18, 24, IMG.SATIN_STICK, 'Natural Invisible', 'Minimalist Nude', 'Nude Minimal', '#C49288', 'Cachemire Doux', 'Min 01'],
    ['ileve-dual-oil-glaze', 'Estilet Dual 2-en-1 · Perfilador + Oli Mel', 19, 25, IMG.OIL_CLEAN, 'Contorn + Oli', 'Liner + Lip Oil', 'Crayon + Huile', '#CFA26B', 'Miel Sienne Duo', 'Oil 01'],
    ['ileve-dual-botanic-99', 'Estilet Dual 2-en-1 · 99% Cera Botànica', 17, 23, IMG.DUAL_CLEAN, '99% Natural', '99% Natural', '99% Naturel', '#B7787C', 'Rose Sauge Duo', 'Bio 01'],
    ['ileve-dual-petits-de-nit', 'Estilet Dual 2-en-1 · Edició Velvet Gala', 20, 27, IMG.DUAL_GLOW, 'Brillantor Nit', 'Evening Gala', 'Velours Gala', '#892133', 'Rubis Gala Duo', 'Gal 02'],
  ].map(([id, name, price, orig, img, finishCa, tagEn, tagFr, hex, shadeName, code]): VariantBlueprint => ({
    id: id as string,
    name: name as string,
    category: 'dual',
    price: price as number,
    originalPrice: orig as number,
    rating: 4.9,
    reviewsCount: 112,
    refillable: true,
    image: img as string,
    secondaryImage: IMG.MODEL_CARMIN,
    subname: t3('Doble Extrem en un Sol Tub: Perfilador + Color Coordinat', 'Dual-Ended Single Barrel: Coordinated Liner & Lip Color', 'Double Embout en un Seul Écrin : Crayon + Couleur Assortie'),
    description: t3(`Eina 2-en-1 (${finishCa}) amb un perfilador de fixació llarga en un extrem i barra o gloss coordinat a l'altre per maquillar-te en 20 segons.`, `Dual-ended lip stylo (${tagEn}) uniting precision liner and matched color in one pocket-ready case.`, `Stylo double embout (${tagFr}) réunissant crayon contour fixe et couleur assortie en un seul étui.`),
    detailedDescription: t3('Calibrat cromàticament al laboratori ILEVÉ perquè els dos extrems es fonguin sense talls.', 'Lab-calibrated pigments ensure both ends melt seamlessly.', 'Pigments calibrés pour un fondu parfait entre les deux embouts.'),
    finish: t3(finishCa as string, tagEn as string, tagFr as string),
    volume: t3('4.5 g (1.5g perfilador + 3.0g barra)', '4.5 g (1.5g liner + 3.0g lipstick)', '4.5 g (1.5g crayon + 3.0g rouge)'),
    tag: t3(finishCa as string, tagEn as string, tagFr as string),
    benefits: {
      ca: ['2 productes professionals en 1 sol envàs', 'Zero risc d’error entre to de perfilador i barra', 'Fórmula vegana d’alta durada'],
      en: ['2 pro lip essentials in 1 tube', 'Zero shade-matching guesswork', 'Long-wear vegan comfort'],
      fr: ['2 essentiels dans 1 seul tube', 'Accord parfait crayon et rouge garanti', 'Confort végan longue tenue'],
    },
    actives: [{ name: t3('Oli de Jojoba & Tripèptids', 'Jojoba Oil & Tripeptides', 'Huile de Jojoba & Tripeptides'), description: t3('Suavitzen i mantenen el color intacte.', 'Smooth lips and hold pigment.', 'Lissent et fixent la couleur.') }],
    shades: [{ id: `${id}-s1`, name: shadeName as string, code: code as string, hex: hex as string, finish: 'Velours Mat', undertone: 'Neutre', desc: t3('Conjunt de perfilador i barra coordinats dins del mateix estilet.', 'Coordinated liner + lip color housed together.', 'Duo crayon et couleur assortis dans un seul écrin.') }],
  })),
];

// ---------------------------------------------------------------------------
// 20 SETS & COFRES DE REGAL (set)
// ---------------------------------------------------------------------------
const SET_BLUEPRINTS: VariantBlueprint[] = [
  {
    id: 'ileve-coffret-ritual',
    name: 'Cofre Ritual Complet · La Trilogia',
    category: 'set',
    price: 25,
    originalPrice: 34,
    rating: 5.0,
    reviewsCount: 189,
    refillable: true,
    image: IMG.COFFRET_LUX,
    secondaryImage: IMG.COFFRET_TRIO,
    subname: t3('Pack 3 Peces (Barra + Perfilador + Gloss) en Cofre de Regal', '3-Piece Luxury Lip Gift Set (Lipstick + Liner + Peptide Gloss)', 'Coffret Cadeau 3 Pièces (Rouge + Crayon + Gloss Peptides)'),
    description: t3('El ritual d’arquitectura labial complet d’ILEVÉ en una caixa rígida de regal amb un estalvi immediat de 9€.', 'ILEVÉ complete three-step lip ritual presented in a keepsake gift box with €9 savings.', 'Le rituel complet en 3 étapes ILEVÉ présenté en coffret cadeau avec 9€ d’économie.'),
    detailedDescription: t3('Inclou barra en mida real (3.8g), perfilador (1.4g) i gloss amb pèptids (6.5ml).', 'Includes full-size lipstick, precision liner, and peptide lip gloss.', 'Contient rouge, crayon précision et gloss aux peptides formats vente.'),
    finish: t3('Trilogia Completa (Mat + 3D)', 'Full Trilogy (Matte + 3D)', 'Trilogie Complète'),
    volume: t3('3 productes en mida real', '3 full-size essentials', '3 formats vente'),
    tag: t3('Millor Valor Regal', 'Best Gift Value', 'Meilleur Coffret'),
    benefits: {
      ca: ['Conté 3 productes complets coordinats', 'Estalvi de 9€ respecte a compra individual', 'Empaquetat rígid de regal ILEVÉ inclòs'],
      en: ['3 coordinated full-size products', 'Save €9 compared to buying separately', 'Ready-to-gift rigid box included'],
      fr: ['3 produits coordonnés format vente', '9€ d’économie immédiate', 'Coffret cadeau rigide inclus'],
    },
    actives: [{ name: t3('Complex Tripeptide-38 & Karité', 'Tripeptide-38 & Shea', 'Tripeptide-38 & Karité'), description: t3('Color intens combinat amb hidratació contínua.', 'Rich color paired with lasting moisture.', 'Couleur intense et hydratation durable.') }],
    shades: [
      { id: 'set-01', name: 'Trilogia Terracotta Sienne', code: 'Set 01', hex: '#B35D5B', finish: 'Velours Mat', undertone: 'Càlid', desc: t3('Harmonia completa en to terracotta mediterrània.', 'Complete warm Mediterranean terracotta trio.', 'Trio complet terracotta méditerranéen.') },
      { id: 'set-02', name: 'Trilogia Rouge Carmin', code: 'Set 02', hex: '#9B1A28', finish: 'Velours Mat', undertone: 'Fred', desc: t3('Trilogia de gala en vermell clàssic.', 'Gala-ready classic red trilogy.', 'Trilogie gala rouge classique.') },
    ],
  },
  ...[
    ['ileve-pack-trio-icones', 'Cofre 3 Icòniques · Els Best-Sellers ILEVÉ', 34, 46, IMG.COFFRET_TRIO, '3 Best-Sellers', '3 Best-Sellers', '3 Cultes', '#A45A5E', 'Trio Icònic', 'Set 02'],
    ['ileve-pack-duo-2en1-gloss', 'Dúo Atelier · Estilet 2-en-1 + Gloss Pèptids', 24, 32, IMG.COFFRET_LUX, '2-en-1 + Gloss', '2-in-1 + Gloss', '2-en-1 + Gloss', '#B35D5B', 'Dúo Terracotta', 'Set 03'],
    ['ileve-pack-nude-diari', 'Cofre Nude Diari · Perfilador + Barra Seda', 19, 25, IMG.COFFRET_TRIO, 'Pack Diari 19€', 'Daily Pack €19', 'Duo Nude 19€', '#C49A8E', 'Harmonia Nude', 'Set 04'],
    ['ileve-pack-nit-bordeaux', 'Cofre Gala de Nit · Bordeaux & Vermell', 26, 35, IMG.COFFRET_LUX, 'Edició Nit', 'Night Edit', 'Édition Nuit', '#611926', 'Gala Bordeaux', 'Set 05'],
    ['ileve-pack-descoberta-minis', 'Discovery Set · 4 Estilets & Gloss Viatge', 29, 39, IMG.COFFRET_TRIO, '4 Peces Viatge', '4 Travel Sizes', '4 Formats Voyage', '#B35D5B', 'Quatre Tons', 'Set 06'],
    ['ileve-pack-eco-recarregues', 'Kit Sostenible · 1 Estoig Or + 3 Recàrregues', 36, 48, IMG.REFILLS, 'Zero Residu', '3 Refills Kit', 'Kit 3 Recharges', '#9B1A28', 'Trio Recàrregues', 'Eco 03'],
    ['ileve-pack-olis-botanics', 'Trilogia d’Olis Labials · Mel, Rosa i Figa', 29, 36, IMG.COFFRET_TRIO, '3 Olis Botànics', '3 Lip Oils', '3 Huiles Lèvres', '#DFB66F', 'Trilogia Olis', 'Oil 03'],
    ['ileve-pack-nec-lli-duo', 'Cofre Necesser Lli + Estilet 2-en-1 Signatura', 31, 42, IMG.POUCH_LINEN, 'Necesser + 2-en-1', 'Pouch + 2-in-1', 'Trousse + 2-en-1', '#B35D5B', 'Atelier Lli', 'Box 01'],
    ['ileve-pack-nec-velours-rouge', 'Cofre Festiu · Necesser Vellut + Rouge Carmin + Gloss', 39, 51, IMG.POUCH_VELVET, 'Necesser + Gala', 'Velvet Bag + Red', 'Trousse + Rouge', '#9B1A28', 'Atelier Carmin', 'Box 02'],
    ['ileve-pack-6-perfiladors', 'Coffret Professional · 6 Perfiladors Essencials', 42, 54, IMG.LINER_PURE, 'Col·lecció 6x', 'Pro 6-Liner Box', 'Coffret 6 Crayons', '#9B6F68', 'Paleta Contorn', 'Pro 06'],
    ['ileve-pack-matrimoni-rosa', 'Cofre Noces & Celebració · Rosa Empolsat + Gloss', 26, 34, IMG.COFFRET_LUX, 'Especial Esdeveniments', 'Bridal Gift Box', 'Coffret Mariage', '#BF7D84', 'Rosa Noces', 'Wed 01'],
    ['ileve-pack-vanity-colleccio', 'Gran Cofre Vanity · Necesser Estructurat + 4 Productes', 68, 88, IMG.POUCH_VANITY, 'Edició Col·leccionista', 'Collector Vanity', 'Vanity Collection', '#A76A6E', 'Gran Atelier', 'Col 01'],
    ['ileve-pack-estiu-corall', 'Kit Sol & Brillantor · Corall + Oli Mel + Pinzell', 27, 35, IMG.COFFRET_TRIO, 'Pack Estiu', 'Summer Glow', 'Kit Soleil', '#D16D60', 'Corall & Mel', 'Sun 01'],
    ['ileve-pack-hidra-nit', 'Kit Tractament Nocturn · Bàlsam + Oli + Exfoliant', 28, 36, IMG.COFFRET_LUX, 'Cura Nocturna', 'Overnight Repair', 'Soin Nuit', '#E0B5B8', 'Reparació Total', 'Care 01'],
    ['ileve-pack-duet-square', 'Dúo Arquitectònic · 2 Barres Quadrades + Perfilador', 33, 44, IMG.SQUARE_MATTE, 'Alta Costura', 'Architectural Duo', 'Duo Carré', '#961C2C', 'Duo Escultural', 'Arc 01'],
    ['ileve-pack-atelier-paris-barcelona', 'Cofre Pont París–Barcelona · 5 Icones d’Autor', 54, 72, IMG.COFFRET_LUX, 'Edició Limitada', 'Paris-BCN Box', 'Coffret Paris-BCN', '#9B1A28', 'Cinc Icones', 'Ltd 05'],
    ['ileve-pack-pouch-boucle-set', 'Cofre Benvinguda · Necesser Bouclé + 2-en-1 + Oli', 45, 58, IMG.POUCH_BOUCLE, 'Pack Benvinguda', 'Welcome Box', 'Coffret Bienvenue', '#A76A6E', 'Atelier Bouclé', 'Wel 01'],
    ['ileve-pack-tintas-aquarella', 'Trio Tintes Aquarel·la · Efecte Llavis Rosats', 28, 36, IMG.VELVET_TINT, '3 Tintes Lleugeres', '3 Lip Stains', '3 Encres Douces', '#A32D49', 'Trio Aquarel·la', 'Tin 03'],
    ['ileve-pack-regal-corporatiu', 'Cofre Regal Corporatiu · Personalitzable (2-en-1 + Lli)', 32, 42, IMG.COFFRET_LUX, 'Regal d’Empresa', 'Corporate Gift Box', 'Coffret Entreprise', '#B35D5B', 'Edició Corporate', 'B2B 01'],
  ].map(([id, name, price, orig, img, finishCa, tagEn, tagFr, hex, shadeName, code]): VariantBlueprint => ({
    id: id as string,
    name: name as string,
    category: 'set',
    price: price as number,
    originalPrice: orig as number,
    rating: 4.9,
    reviewsCount: 92,
    refillable: false,
    image: img as string,
    secondaryImage: IMG.MODEL_GLOSS,
    subname: t3(`Cofre de Regal Curat (${finishCa}) amb Empaquetat de Cortesia`, `Curated Gift Box (${tagEn}) with Keepsake Packaging`, `Coffret Cadeau Curaté (${tagFr}) avec Écrin Offert`),
    description: t3(`Selecció harmonitzada ILEVÉ en cofre especial de regal (${finishCa}) dissenyada per regalar o completar el vostre necesser amb fins a un 25% d’estalvi.`, `Harmonized ILEVÉ gift set (${tagEn}) offering complete multi-product rituals with up to 25% savings.`, `Sélection coordonnée ILEVÉ en coffret cadeau (${tagFr}) avec jusqu’à 25% d’économie.`),
    detailedDescription: t3('Inclou targeta de dedicatòria ILEVÉ i llaç de ras en estoig rígid protector.', 'Delivered inside a ribboned rigid ILEVÉ presentation box with gift note.', 'Présenté dans un écrin rigide à ruban prêt à offrir.'),
    finish: t3(finishCa as string, tagEn as string, tagFr as string),
    volume: t3('Pack múltiples unitats', 'Multi-piece gift set', 'Coffret multi-produits'),
    tag: t3(finishCa as string, tagEn as string, tagFr as string),
    benefits: {
      ca: ['Combinació de tons verificada per maquilladors', 'Estalvi exclusiu respecte a compra individual', 'Presentació premium llesta per regalar'],
      en: ['Makeup-artist calibrated shade pairings', 'Bundle savings built in', 'Ready-to-gift luxury box included'],
      fr: ['Accords de teintes vérifiés en studio', 'Économie immédiate par rapport à l’unité', 'Présentation cadeau prête à offrir'],
    },
    actives: [{ name: t3('Formulació Vegana Certificada', 'Certified Vegan Formulas', 'Formules Véganes Certifiées'), description: t3('Totes les peces són veganes i sense crueltat animal.', '100% vegan & cruelty-free curation.', 'Toutes les pièces sont 100% véganes.') }],
    shades: [{ id: `${id}-s1`, name: shadeName as string, code: code as string, hex: hex as string, finish: 'Velours Mat', undertone: 'Neutre', desc: t3(`Edició especial ${finishCa} amb estalvi en cofre.`, `Special ${tagEn} gift box curation.`, `Édition spéciale ${tagFr} en coffret.`) }],
  })),
];

const ALL_BLUEPRINTS: VariantBlueprint[] = [
  ...LIPSTICK_BLUEPRINTS,
  ...GLOSS_BLUEPRINTS,
  ...LIPLINER_BLUEPRINTS,
  ...POUCH_BLUEPRINTS,
  ...DUAL_BLUEPRINTS,
  ...SET_BLUEPRINTS,
];

export const PRODUCTS: Product[] = ALL_BLUEPRINTS.map((bp) => ({
  id: bp.id,
  name: bp.name,
  frenchSubname: bp.subname.ca,
  category: bp.category,
  price: bp.price,
  originalPrice: bp.originalPrice,
  description: bp.description.ca,
  detailedDescription: bp.detailedDescription.ca,
  image: bp.image,
  secondaryImage: bp.secondaryImage,
  shades: bp.shades.map((s) => ({
    id: s.id,
    name: s.name,
    code: s.code,
    hex: s.hex,
    finish: s.finish,
    undertone: s.undertone,
    description: s.desc.ca,
  })),
  finish: bp.finish.ca,
  benefits: bp.benefits.ca,
  keyActives: bp.actives.map((a) => ({
    name: a.name.ca,
    description: a.description.ca,
  })),
  volume: bp.volume.ca,
  rating: bp.rating,
  reviewsCount: bp.reviewsCount,
  tag: bp.tag.ca,
  refillable: bp.refillable,
}));

export const PRODUCT_TRANSLATIONS: Record<string, ProductTranslationEntry> = Object.fromEntries(
  ALL_BLUEPRINTS.map((bp) => [
    bp.id,
    {
      frenchSubname: bp.subname,
      description: bp.description,
      detailedDescription: bp.detailedDescription,
      finish: bp.finish,
      volume: bp.volume,
      tag: bp.tag,
      benefits: bp.benefits,
      keyActives: bp.actives,
      shades: Object.fromEntries(bp.shades.map((s) => [s.id, s.desc])),
    },
  ])
);

interface LocalizedShowcaseEntry {
  id: string;
  modelName: string;
  skinToneLabel: LocalizedText;
  shadeName: string;
  shadeCode: string;
  shadeHex: string;
  productUsed: string;
  finishDescription: LocalizedText;
  image: string;
  quote: LocalizedText;
}

const LOCALIZED_MODEL_SHOWCASES: LocalizedShowcaseEntry[] = [
  {
    id: 'model-1',
    modelName: 'Amara',
    skinToneLabel: t3('Pell Fosca · Subto Càlid', 'Deep Skin · Warm Undertone', 'Peau Foncée · Sous-ton Chaud'),
    shadeName: 'Rouge Carmin',
    shadeCode: 'N° 02',
    shadeHex: '#9B1A28',
    productUsed: 'Estilet Dual 2-en-1 · ILEVÉ Signatura',
    finishDescription: t3('Velours Mat', 'Velvet Matte', 'Velours Mat'),
    image: IMG.MODEL_CARMIN,
    quote: t3(
      'Pigmentació intensa en una passada sobre pell fosca sense ressecar ni quedar cendrós.',
      'Rich single-swipe payoff on deep skin with zero chalkiness or dryness.',
      'Pigmentation intense en un passage sur peau foncée sans effet terne ni dessèchement.'
    ),
  },
  {
    id: 'model-2',
    modelName: 'Clara',
    skinToneLabel: t3('Pell Clara · Subto Neutre', 'Fair Skin · Neutral Undertone', 'Peau Claire · Sous-ton Neutre'),
    shadeName: 'Bois de Rose',
    shadeCode: 'N° 03',
    shadeHex: '#A76A6E',
    productUsed: 'Barra Vellutada Suprema',
    finishDescription: t3('Setinat Lluminós', 'Luminous Satin', 'Satiné Lumineux'),
    image: IMG.MODEL_FAIR,
    quote: t3(
      'El to rosa fusta natural que porto cada dia sense haver de retocar durant hores.',
      'My effortless daily rosewood shade that wears comfortably for hours without touch-ups.',
      'La teinte bois de rose naturelle que je porte chaque jour sans retouche pendant des heures.'
    ),
  },
  {
    id: 'model-3',
    modelName: 'Sofia',
    skinToneLabel: t3('Pell Daurada · Subto Càlid', 'Golden Skin · Warm Undertone', 'Peau Dorée · Sous-ton Chaud'),
    shadeName: 'Miel Glacé',
    shadeCode: 'N° 06',
    shadeHex: '#D6A46D',
    productUsed: 'Gloss Voluminitzador amb Pèptids',
    finishDescription: t3('Vidre Mirall', 'Mirror Glass Glaze', 'Glaze Miroir'),
    image: IMG.MODEL_GLOSS,
    quote: t3(
      'Brillantor vidre espectacular zero enganxosa que hidrata tot el dia.',
      'Mirror-glass shine with zero stickiness that keeps lips hydrated all day.',
      'Brillance miroir spectaculaire non collante qui hydrate toute la journée.'
    ),
  },
  {
    id: 'model-4',
    modelName: 'Helena',
    skinToneLabel: t3('Pell Madura · Subto Fred', 'Mature Skin · Cool Undertone', 'Peau Mature · Sous-ton Froid'),
    shadeName: 'Bordeaux Minuit',
    shadeCode: 'N° 04',
    shadeHex: '#611926',
    productUsed: 'Barra Vellutada Suprema',
    finishDescription: t3('Velours Mat', 'Velvet Matte', 'Velours Mat'),
    image: IMG.MODEL_SILVER,
    quote: t3(
      'No migra cap a les línies del contorn i aporta volum i elegància immediata.',
      'Never feathers into fine lip lines and lends instant volume and elegance.',
      'Ne file pas dans les ridules du contour et apporte volume et élégance immédiate.'
    ),
  },
];

export const MODEL_SHOWCASES: ModelDiversityShowcase[] = getLocalizedModelShowcases('ca');

export function getLocalizedModelShowcases(lang: Language): ModelDiversityShowcase[] {
  return LOCALIZED_MODEL_SHOWCASES.map((m) => ({
    id: m.id,
    modelName: m.modelName,
    skinToneLabel: m.skinToneLabel[lang],
    shadeName: m.shadeName,
    shadeCode: m.shadeCode,
    shadeHex: m.shadeHex,
    productUsed: m.productUsed,
    finishDescription: m.finishDescription[lang],
    image: m.image,
    quote: m.quote[lang],
  }));
}

interface LocalizedReviewEntry {
  id: string;
  author: string;
  skinTone: LocalizedText;
  shadeUsed: string;
  rating: number;
  title: LocalizedText;
  comment: LocalizedText;
  date: LocalizedText;
  verified: boolean;
}

const LOCALIZED_REVIEWS: LocalizedReviewEntry[] = [
  {
    id: 'rev-1',
    author: 'Marta V.',
    skinTone: t3('Pell Oliva / Subto Neutre', 'Olive Skin / Neutral Undertone', 'Peau Olive / Sous-ton Neutre'),
    shadeUsed: 'Terracotta Sienne Duo',
    rating: 5,
    title: t3(
      'Portar perfilador i barra al mateix tub ho canvia tot',
      'Having lip liner and lipstick in one tube changes everything',
      'Avoir le crayon et le rouge dans un seul tube change tout'
    ),
    comment: t3(
      'No torno a portar dos llapis diferents a la bossa. El perfilat frena qualsevol taca i el color terracotta té un to espectacular per només 18€.',
      'I never carry two separate pencils in my pouch anymore. The liner stops smudging completely and the terracotta shade is stunning for just €18.',
      'Je ne transporte plus deux tubes séparés dans ma trousse. Le contour fixe parfaitement la couleur et la teinte terracotta est superbe pour seulement 18€.'
    ),
    date: t3('14 novembre 2026', '14 November 2026', '14 novembre 2026'),
    verified: true,
  },
  {
    id: 'rev-2',
    author: 'Elena G.',
    skinTone: t3('Pell Clara / Subto Fred', 'Fair Skin / Cool Undertone', 'Peau Claire / Sous-ton Froid'),
    shadeUsed: 'Bordeaux Minuit',
    rating: 5,
    title: t3(
      'El millor mat hidratant que he provat i necesser impecable',
      'The most hydrating matte I have ever tried, plus a flawless makeup bag',
      'Le meilleur mat hydratant testé, avec une trousse impeccable'
    ),
    comment: t3(
      'Sempre se m’assecaven els llavis amb els mats fins que vaig descobrir els pèptids d’ILEVÉ. També vaig comprar el necesser de lli i queda tot ordenadíssim.',
      'Matte lipsticks always dried my lips out until I found ILEVÉ’s peptide formula. I also picked up the linen makeup bag and everything stays neatly upright.',
      'Les mats me desséchaient toujours jusqu’aux peptides d’ILEVÉ. J’ai aussi commandé la trousse en lin qui garde tout parfaitement organisé.'
    ),
    date: t3('09 novembre 2026', '9 November 2026', '9 novembre 2026'),
    verified: true,
  },
  {
    id: 'rev-3',
    author: 'Aina P.',
    skinTone: t3('Pell Fosca / Subto Càlid', 'Deep Skin / Warm Undertone', 'Peau Foncée / Sous-ton Chaud'),
    shadeUsed: 'Miel Glacé & Rouge Carmin',
    rating: 5,
    title: t3(
      'Pigmentació fidel i preus absolutament justos',
      'True-to-pan pigmentation at genuinely fair atelier prices',
      'Pigmentation fidèle et prix d’atelier vraiment justes'
    ),
    comment: t3(
      'El vermell sobre el meu to de pell destaca moltíssim i el gloss dona volum real sense aquella picor molesta de menta d’altres marques.',
      'The crimson pops beautifully against deep skin, and the gloss delivers real plumpness without any harsh minty sting.',
      'Le carmin ressort magnifiquement sur ma carnation et le gloss galbe réellement sans ce picotement de menthe désagréable.'
    ),
    date: t3('02 novembre 2026', '2 November 2026', '2 novembre 2026'),
    verified: true,
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = getLocalizedCustomerReviews('ca');

export function getLocalizedCustomerReviews(lang: Language): CustomerReview[] {
  return LOCALIZED_REVIEWS.map((r) => ({
    id: r.id,
    author: r.author,
    skinTone: r.skinTone[lang],
    shadeUsed: r.shadeUsed,
    rating: r.rating,
    title: r.title[lang],
    comment: r.comment[lang],
    date: r.date[lang],
    verified: r.verified,
  }));
}

export function localizeProduct(product: Product, lang: Language): Product {
  if (lang === 'ca') return product;
  const entry = PRODUCT_TRANSLATIONS[product.id];
  if (!entry) return product;
  return {
    ...product,
    frenchSubname: entry.frenchSubname[lang],
    description: entry.description[lang],
    detailedDescription: entry.detailedDescription[lang],
    finish: entry.finish[lang],
    volume: entry.volume[lang],
    tag: entry.tag ? entry.tag[lang] : product.tag,
    benefits: entry.benefits[lang],
    keyActives: entry.keyActives.map((a) => ({
      name: a.name[lang],
      description: a.description[lang],
    })),
    shades: product.shades.map((s) => ({
      ...s,
      description: entry.shades[s.id]?.[lang] || s.description,
    })),
  };
}

export function localizeUndertone(undertone: Shade['undertone'], lang: Language): string {
  const map: Record<Shade['undertone'], LocalizedText> = {
    Càlid: t3('Càlid', 'Warm', 'Chaud'),
    Fred: t3('Fred', 'Cool', 'Froid'),
    Neutre: t3('Neutre', 'Neutral', 'Neutre'),
  };
  return map[undertone][lang];
}

export function localizeFinish(finish: Shade['finish'], lang: Language): string {
  const map: Record<Shade['finish'], LocalizedText> = {
    'Velours Mat': t3('Velours Mat', 'Velvet Matte', 'Velours Mat'),
    'Satiné Lumineux': t3('Setinat Lluminós', 'Luminous Satin', 'Satiné Lumineux'),
    'Glaze Miroir': t3('Vidre Mirall', 'Mirror Glaze', 'Glaze Miroir'),
    'Crème Contour': t3('Contorn Cremós', 'Cream Contour', 'Crème Contour'),
  };
  return map[finish][lang];
}
