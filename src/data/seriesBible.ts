import { PaletteAccentKey } from '../types/documentary';

export interface PaletteSwatch {
  key: PaletteAccentKey | 'ivory';
  name: string;
  hex: string;
  role: string;
  districtUse: string;
}

export const SERIES_PALETTE: PaletteSwatch[] = [
  {
    key: 'ivory',
    name: 'Warm Ivory',
    hex: '#FAF6F0',
    role: 'Primary editorial canvas & archival paper base',
    districtUse: 'Series-wide neutral ground ensuring high-contrast legibility under natural grade',
  },
  {
    key: 'forest',
    name: 'Deep Forest Green',
    hex: '#1E3A2F',
    role: 'Primary structural dark surface & river-delta anchor',
    districtUse: 'Leads in riverine, haor, Sundarbans, and hill-valley episodes',
  },
  {
    key: 'terracotta',
    name: 'Terracotta Brown',
    hex: '#A84A28',
    role: 'Primary action accent & earthenware clay tone',
    districtUse: 'Leads in clay-pot craft, slow-caramelized dairy, and orchard districts',
  },
  {
    key: 'mustard',
    name: 'Mustard Gold',
    hex: '#D49B27',
    role: 'Warm highlight, brass reflection & spice oil accent',
    districtUse: 'Leads in mustard-paste river fish, saffron rice, and festive feast episodes',
  },
  {
    key: 'chili',
    name: 'Chili Red',
    hex: '#C83228',
    role: 'Spice intensity & verification gate alert accent',
    districtUse: 'Leads in high-heat spice districts and Tier C / consultation flags',
  },
];

export const ACCENT_STYLES: Record<
  PaletteAccentKey,
  { hex: string; label: string; badgeClass: string; dotClass: string }
> = {
  forest: {
    hex: '#1E3A2F',
    label: 'Deep Forest Green',
    badgeClass: 'text-[#1E3A2F]',
    dotClass: 'bg-[#1E3A2F]',
  },
  terracotta: {
    hex: '#A84A28',
    label: 'Terracotta Brown',
    badgeClass: 'text-[#A84A28]',
    dotClass: 'bg-[#A84A28]',
  },
  mustard: {
    hex: '#D49B27',
    label: 'Mustard Gold',
    badgeClass: 'text-[#9A6E12]',
    dotClass: 'bg-[#D49B27]',
  },
  chili: {
    hex: '#C83228',
    label: 'Chili Red',
    badgeClass: 'text-[#C83228]',
    dotClass: 'bg-[#C83228]',
  },
};

export interface VesselGuideItem {
  name: string;
  bengaliTerm: string;
  material: string;
  authenticUse: string;
  regionalFit: string;
}

export const VESSEL_PROPS_GUIDE: VesselGuideItem[] = [
  {
    name: 'Clay Pot / Handi',
    bengaliTerm: 'Matir Hari / Handi',
    material: 'Hand-thrown riverine terracotta clay',
    authenticUse: 'Slow braising beef over wood embers or setting caramelized curd',
    regionalFit: 'Bogura, Sylhet, Khulna, Rajshahi',
  },
  {
    name: 'Hammered Brass Plate',
    bengaliTerm: 'Kansar Thala',
    material: 'Traditional bell-metal / brass alloy',
    authenticUse: 'Ceremonial and heritage serving of rice, fish, and feast dishes',
    regionalFit: 'Sylhet, Dhaka, Tangail, Dhamrai craft zones',
  },
  {
    name: 'Banana Leaf',
    bengaliTerm: 'Kola Pata',
    material: 'Fresh green plantain leaf',
    authenticUse: 'Steaming river fish parcels (paturi) over clay tawa or serving coastal meals',
    regionalFit: 'Barishal, Patuakhali, Rangamati, Cox’s Bazar',
  },
  {
    name: 'Flat Stone Grinder',
    bengaliTerm: 'Sil-Nora',
    material: 'Carved basalt grinding slab & cylindrical roller',
    authenticUse: 'Hand-grinding wet mustard paste, chilies, garlic, and dried fish bhorta',
    regionalFit: 'Universal rural Bangladesh kitchens',
  },
  {
    name: 'Earthen Stove',
    bengaliTerm: 'Matir Chula',
    material: 'Sun-dried mud & straw hearth',
    authenticUse: 'Controlled wood-and-husk fire heat for clay pots and cast-iron cauldrons',
    regionalFit: 'Village & homestead kitchens across 64 districts',
  },
  {
    name: 'Green Bamboo Hollow',
    bengaliTerm: 'Basher Chonga',
    material: 'Freshly harvested thick hill bamboo node',
    authenticUse: 'Steaming bamboo-shoot curries and glutinous rice over wood coals',
    regionalFit: 'Rangamati, Bandarban, Khagrachhari (Indigenous Hill Tracts)',
  },
];

export const AUTHENTICITY_RULES: string[] = [
  'Follow the exact culinary sequence for the stated dish: authentic order of oil tempering, aromatics, protein, and heat.',
  'Omit any unverified preparation step rather than inventing or interpolating generic techniques.',
  'Match tableware, woven textiles, courtyard architecture, and vegetation strictly to the district’s real geography.',
  'Render hands, tools, and food portions naturally—no impossible spice mountains or glossy synthetic sauces.',
  'Show beef, pork, offal, and fermented fish (shutki / nappi / sidol) respectfully and strictly where the dish genuinely uses them.',
  'For Chittagong Hill Tracts districts (Rangamati, Bandarban, Khagrachhari), name the specific Indigenous community and never apply "Bengali" framing.',
];

export const NEGATIVE_PROMPT_LIST: string[] = [
  'generic AI food look',
  'plastic or glossy-wet sauces',
  'neon or oversaturated colour',
  'impossible steam',
  'floating food',
  'extra fingers',
  'warped utensils',
  'Western plating',
  'stock-photo smiles',
  'random Indian or Pakistani visual cues (turbans, wrong architecture, wrong dress)',
  'fake or garbled text',
  'watermarks and logos',
  'invented historical imagery',
];

export const ACT_TEMPLATES = [
  { act: 1 as const, label: 'Act I — The Discovery', window: '00–07s', focus: 'Aerial/wide district landscape, animated map pin, Playfair title, transition to local ingredient.' },
  { act: 2 as const, label: 'Act II — The Heritage', window: '07–17s', focus: 'Hands harvesting, cleaning, chopping, and grinding on sil-nora using authentic tools.' },
  { act: 3 as const, label: 'Act III — The Transformation', window: '17–32s', focus: 'Macro spices blooming in hot oil, slow bubbling inside clay pot, natural rising steam.' },
  { act: 4 as const, label: 'Act IV — The Masterpiece', window: '32–41s', focus: 'Hero finished dish plated in traditional vessels, glistening natural texture, warm light.' },
  { act: 5 as const, label: 'Act V — The Cultural Signature', window: '41–45s', focus: '"One District. One Heritage. One Unforgettable Taste." + map sweep to next district.' },
];
