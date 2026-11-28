import { BriefDraftInput, GateCheckResult } from '../types/documentary';

const HILL_TRACTS_DISTRICTS = ['rangamati', 'bandarban', 'khagrachhari'];

export function evaluateVerificationGate(draft: BriefDraftInput): GateCheckResult {
  const districtClean = draft.district.trim();
  const dishClean = draft.dish.trim();
  const sourceClean = draft.sourceNote.trim();
  const communityClean = draft.communityName.trim();
  const isCHT = HILL_TRACTS_DISTRICTS.includes(districtClean.toLowerCase());

  const reasons: string[] = [];
  const requiredFlags: string[] = [];

  if (draft.tier === 'C' || !dishClean) {
    if (draft.tier === 'C') {
      reasons.push('Verification Tier is C — production cannot proceed until primary field or GI/institutional sourcing confirms the dish.');
    }
    if (!dishClean) {
      reasons.push('Dish variable is blank — series rules forbid inventing or guessing a signature dish.');
    }
    if (!sourceClean) {
      reasons.push('Source Note is missing — document at least one named culinary archive, GI gazette, or community source.');
    }

    return {
      status: 'STOP',
      headline: 'STOP — Verification Gate Blocked Episode Generation',
      reasons,
      requiredFlags: [
        'Field verification required: confirm dish name, authentic vessel, and preparation sequence with local cooks.',
        'Do not synthesize historical origin claims or legends without a named reference.',
      ],
      safeFramingExample: `Research brief open for ${districtClean || 'this district'}. Pending verified dish and vessel documentation before storyboarding.`,
    };
  }

  if (isCHT && !communityClean) {
    requiredFlags.push(
      'MANDATORY: Specify the Indigenous community name (e.g., Chakma, Marma, Tripura, Bawm) — do not use "Bengali" framing.'
    );
  }
  if (isCHT) {
    requiredFlags.push(
      'MANDATORY: Flag this episode for Indigenous community consultation and consent review prior to publishing.'
    );
  }

  const lowerDish = `${dishClean} ${draft.ingredients}`.toLowerCase();
  if (lowerDish.includes('beef') || lowerDish.includes('pork') || lowerDish.includes('shutki') || lowerDish.includes('nappi') || lowerDish.includes('fermented')) {
    requiredFlags.push(
      'Dietary & Cultural Sensitivity: depict meat, offal, or fermented fish respectfully and strictly within authentic culinary context.'
    );
  }

  if (draft.tier === 'A') {
    reasons.push('Tier A (GI Registration / Institutional Record): proves official district association, though it may cover a key ingredient rather than exclusive recipe ownership.');
  } else {
    reasons.push('Tier B (Widely Associated): approved for production using non-exclusive attribution phrasing ("widely associated with").');
  }

  if (!sourceClean) {
    reasons.push('Add a named source citation in Source Note before final cut sign-off.');
    requiredFlags.push('Second Source Needed: attach named culinary record or field interview reference.');
  }

  const safeFramingExample =
    draft.tier === 'A'
      ? `${dishClean}, featuring ${districtClean}'s GI-documented heritage ingredient, cooked in ${draft.vessels || 'traditional vessels'}.`
      : `${dishClean}, widely associated with ${districtClean} and traditionally prepared in ${draft.vessels || 'regional vessels'}.`;

  const status = requiredFlags.length > 0 && (isCHT || !sourceClean) ? 'CAUTION' : 'APPROVED';

  return {
    status,
    headline:
      status === 'CAUTION'
        ? 'PROCEED WITH MANDATORY FLAGS — Review Cultural & Source Requirements'
        : 'GREENLIT — Verification Gate Cleared for 5-Act Production',
    reasons,
    requiredFlags,
    safeFramingExample,
  };
}
