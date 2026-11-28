import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import {
  AUTHENTICITY_RULES,
  NEGATIVE_PROMPT_LIST,
  SERIES_PALETTE,
  VESSEL_PROPS_GUIDE,
} from '../data/seriesBible';

export function HeritageArchiveView() {
  const [copiedNeg, setCopiedNeg] = useState(false);

  const handleCopyNegative = () => {
    navigator.clipboard?.writeText(NEGATIVE_PROMPT_LIST.join(', '));
    setCopiedNeg(true);
    setTimeout(() => setCopiedNeg(false), 1800);
  };

  return (
    <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-10 flex flex-col gap-12">
      {/* Editorial Monograph Header */}
      <div className="max-w-3xl border-b border-[#E2D9CB] pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#A84A28]">
          Production Constitution & Visual Bible
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#18241E] mt-1">
          Heritage Archive & Cinematography Standards
        </h1>
        <p className="text-base text-[#55615A] mt-3 leading-relaxed">
          Every 45-second documentary in the 64-district series follows unified grading, natural lighting, traditional vessel authenticity, and zero-invention editorial sourcing.
        </p>
      </div>

      {/* Section 1: Visual Identity Palette */}
      <section className="flex flex-col gap-5">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#18241E]">
            01. Series Color Grade & District Accents
          </h2>
          <p className="text-sm text-[#55615A] mt-1">
            Natural grading stays strictly inside these five tones, led by the district’s geographic accent.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {SERIES_PALETTE.map((swatch) => (
            <div
              key={swatch.name}
              className="bg-[#FAF6F0] border border-[#E2D9CB] rounded-xl overflow-hidden flex flex-col"
            >
              <div
                className="h-24 w-full border-b border-[#E2D9CB]"
                style={{ backgroundColor: swatch.hex }}
              />
              <div className="p-4 flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-base font-semibold text-[#18241E]">{swatch.name}</h3>
                  <span className="font-mono text-xs text-[#55615A]">{swatch.hex}</span>
                </div>
                <p className="text-xs font-semibold text-[#A84A28]">{swatch.role}</p>
                <p className="text-xs text-[#55615A] leading-relaxed mt-0.5">{swatch.districtUse}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Traditional Vessels & Props Field Guide */}
      <section className="flex flex-col gap-5">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#18241E]">
            02. Traditional Vessels & Kitchen Props
          </h2>
          <p className="text-sm text-[#55615A] mt-1">
            Select only vessels genuinely used by the district’s household or artisan kitchen—never Western plating.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {VESSEL_PROPS_GUIDE.map((vessel) => (
            <article
              key={vessel.name}
              className="bg-[#F3EDE3] border border-[#E2D9CB] rounded-xl p-5 flex flex-col gap-2"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-serif text-lg font-semibold text-[#18241E]">{vessel.name}</h3>
                <span className="text-xs font-semibold italic text-[#A84A28]">{vessel.bengaliTerm}</span>
              </div>
              <p className="text-xs text-[#55615A]">{vessel.material}</p>
              <p className="text-sm text-[#18241E] leading-relaxed mt-1">{vessel.authenticUse}</p>
              <p className="text-xs text-[#55615A] border-t border-[#E2D9CB] pt-2.5 mt-auto">
                <span className="font-semibold text-[#18241E]">Primary Regions:</span> {vessel.regionalFit}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Section 3: Authenticity Rules & Negative Prompt */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 bg-[#FAF6F0] border border-[#E2D9CB] rounded-xl p-6 flex flex-col gap-4">
          <h2 className="font-serif text-2xl font-semibold text-[#18241E]">
            03. Non-Negotiable Authenticity Rules
          </h2>
          <ol className="space-y-3 text-sm text-[#18241E] border-t border-[#E2D9CB] pt-4">
            {AUTHENTICITY_RULES.map((rule, i) => (
              <li key={i} className="flex items-start gap-3 leading-relaxed">
                <span className="font-mono text-xs font-semibold text-[#A84A28] tabular-nums mt-0.5">
                  {String(i + 1).padStart(2, '0')}.
                </span>
                <span>{rule}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="lg:col-span-5 bg-[#1E3A2F] text-[#FAF6F0] rounded-xl p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-serif text-xl font-semibold">04. Negative Prompt Guardrails</h2>
            <button
              type="button"
              onClick={handleCopyNegative}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#152A22] hover:bg-[#A84A28] text-xs font-semibold transition-colors cursor-pointer"
            >
              {copiedNeg ? <Check className="w-3.5 h-3.5 text-[#D49B27]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedNeg ? 'Copied' : 'Copy List'}</span>
            </button>
          </div>
          <p className="text-xs text-[#FAF6F0]/75 leading-relaxed">
            Append to every text-to-video and still generation pass to prevent generic AI gloss or culturally inaccurate props:
          </p>
          <p className="text-sm text-[#FAF6F0]/90 leading-relaxed border-t border-[#FAF6F0]/15 pt-4">
            {NEGATIVE_PROMPT_LIST.join(' · ')}
          </p>
        </section>
      </div>
    </div>
  );
}
