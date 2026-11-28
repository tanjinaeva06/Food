export type DivisionName =
  | 'Dhaka'
  | 'Sylhet'
  | 'Chattogram'
  | 'Rajshahi'
  | 'Khulna'
  | 'Barishal'
  | 'Rangpur'
  | 'Mymensingh';

export type VerificationTier = 'A' | 'B' | 'C';

export type PaletteAccentKey = 'forest' | 'mustard' | 'terracotta' | 'chili';

export type ActNumber = 1 | 2 | 3 | 4 | 5;

export interface ShotItem {
  shotNumber: number;
  timeRange: string;
  startSec: number;
  endSec: number;
  act: ActNumber;
  actTitle: string;
  cameraMoveAndLens: string;
  subject: string;
  lighting: string;
  sound: string;
  t2vPrompt: string;
}

export interface AudioBrief {
  melodicLead: string;
  percussion: string;
  kitchenAsmr: string[];
  ambience: string;
  mixNotes: string;
}

export interface OnScreenTextSpec {
  districtName: string;
  dishTitle: string;
  closingLine: string;
  verifiedCaption12Words: string;
}

export interface RiskFlagItem {
  category: 'Community Consultation' | 'Dietary & Cultural Sensitivity' | 'Second Source Needed' | 'Terminology Rule';
  severity: 'mandatory' | 'advisory';
  note: string;
}

export interface EpisodeBible {
  id: string;
  episodeNumber: number;
  district: string;
  division: DivisionName;
  coordinates: {
    x: number;
    y: number;
    latLng: string;
  };
  dish: string | null;
  localIngredients: string[];
  technique: string;
  vessels: string[];
  landscapeSetting: string;
  verificationTier: VerificationTier;
  sourceNote: string;
  safeToSay: string;
  researchNeeded?: string[];
  paletteAccent: PaletteAccentKey;
  paletteAccentLabel: string;
  durationSeconds: number;
  imageUrl?: string;
  imageAlt: string;
  isHillTractsIndigenous?: boolean;
  communityName?: string;
  nextDistrictId?: string;
  culturalIntro: string;
  shots?: ShotItem[];
  onScreenText?: OnScreenTextSpec;
  audioBrief?: AudioBrief;
  heroStillPrompt?: string;
  socialCaption?: string;
  hashtags?: string[];
  riskFlags: RiskFlagItem[];
}

export interface BriefDraftInput {
  district: string;
  division: DivisionName;
  dish: string;
  ingredients: string;
  technique: string;
  vessels: string;
  landscape: string;
  tier: VerificationTier;
  sourceNote: string;
  paletteAccent: PaletteAccentKey;
  communityName: string;
}

export interface GateCheckResult {
  status: 'APPROVED' | 'CAUTION' | 'STOP';
  headline: string;
  reasons: string[];
  requiredFlags: string[];
  safeFramingExample: string;
}
