import { ArrowRight, CheckCircle2, Search, ShieldAlert, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ALL_64_EPISODES, DIVISIONS } from '../data/episodesData';
import { ACCENT_STYLES } from '../data/seriesBible';
import { BriefDraftInput, DivisionName, EpisodeBible, PaletteAccentKey, VerificationTier } from '../types/documentary';
import { evaluateVerificationGate } from '../utils/verificationGate';

interface DistrictsDirectoryViewProps {
  selectedEpisode: EpisodeBible;
  onSelectForStoryboard: (ep: EpisodeBible) => void;
  onSelectOnMap: (ep: EpisodeBible) => void;
}

export function DistrictsDirectoryView({
  selectedEpisode,
  onSelectForStoryboard,
  onSelectOnMap,
}: DistrictsDirectoryViewProps) {
  const [divisionFilter, setDivisionFilter] = useState<DivisionName | 'All'>('All');
  const [tierFilter, setTierFilter] = useState<VerificationTier | 'All'>('All');
  const [search, setSearch] = useState('');
  const [gateOpen, setGateOpen] = useState(selectedEpisode.verificationTier === 'C');

  const [draft, setDraft] = useState<BriefDraftInput>({
    district: selectedEpisode.district,
    division: selectedEpisode.division,
    dish: selectedEpisode.dish || '',
    ingredients: selectedEpisode.localIngredients.join(', '),
    technique: selectedEpisode.technique,
    vessels: selectedEpisode.vessels.join(', '),
    landscape: selectedEpisode.landscapeSetting,
    tier: selectedEpisode.verificationTier,
    sourceNote: selectedEpisode.sourceNote,
    paletteAccent: selectedEpisode.paletteAccent,
    communityName: selectedEpisode.communityName || '',
  });

  useEffect(() => {
    setDraft({
      district: selectedEpisode.district,
      division: selectedEpisode.division,
      dish: selectedEpisode.dish || '',
      ingredients: selectedEpisode.localIngredients.join(', '),
      technique: selectedEpisode.technique,
      vessels: selectedEpisode.vessels.join(', '),
      landscape: selectedEpisode.landscapeSetting,
      tier: selectedEpisode.verificationTier,
      sourceNote: selectedEpisode.sourceNote,
      paletteAccent: selectedEpisode.paletteAccent,
      communityName: selectedEpisode.communityName || '',
    });
  }, [selectedEpisode]);

  const gateResult = useMemo(() => evaluateVerificationGate(draft), [draft]);

  const counts = useMemo(() => {
    const a = ALL_64_EPISODES.filter((e) => e.verificationTier === 'A').length;
    const b = ALL_64_EPISODES.filter((e) => e.verificationTier === 'B').length;
    const c = ALL_64_EPISODES.filter((e) => e.verificationTier === 'C').length;
    return { total: ALL_64_EPISODES.length, a, b, c };
  }, []);

  const filteredEpisodes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_64_EPISODES.filter((ep) => {
      if (divisionFilter !== 'All' && ep.division !== divisionFilter) return false;
      if (tierFilter !== 'All' && ep.verificationTier !== tierFilter) return false;
      if (!q) return true;
      return (
        ep.district.toLowerCase().includes(q) ||
        ep.division.toLowerCase().includes(q) ||
        (ep.dish && ep.dish.toLowerCase().includes(q)) ||
        ep.landscapeSetting.toLowerCase().includes(q)
      );
    });
  }, [divisionFilter, tierFilter, search]);

  const loadEpisodeIntoGate = (ep: EpisodeBible) => {
    setDraft({
      district: ep.district,
      division: ep.division,
      dish: ep.dish || '',
      ingredients: ep.localIngredients.join(', '),
      technique: ep.technique,
      vessels: ep.vessels.join(', '),
      landscape: ep.landscapeSetting,
      tier: ep.verificationTier,
      sourceNote: ep.sourceNote,
      paletteAccent: ep.paletteAccent,
      communityName: ep.communityName || '',
    });
    setGateOpen(true);
  };

  return (
    <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-10 flex flex-col gap-10">
      {/* Header & Summary Strip */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#E2D9CB] pb-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#A84A28]">
            64-District Production Registry
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#18241E] mt-1">
            District Index & Verification Gate
          </h1>
          <p className="text-base text-[#55615A] mt-2 leading-relaxed">
            Every episode across Bangladesh’s eight divisions passes a strict Verification Gate before filming. Tier C entries halt automatically without inventing dishes or unverified origin stories.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm">
          <div>
            <span className="text-xs uppercase tracking-wider text-[#55615A] block">Total</span>
            <span className="font-serif text-2xl font-semibold text-[#18241E] tabular-nums">{counts.total}</span>
          </div>
          <div className="h-8 w-px bg-[#E2D9CB]" aria-hidden="true" />
          <div>
            <span className="text-xs uppercase tracking-wider text-[#55615A] block">Tier A (GI)</span>
            <span className="font-serif text-2xl font-semibold text-[#1E3A2F] tabular-nums">{counts.a}</span>
          </div>
          <div className="h-8 w-px bg-[#E2D9CB]" aria-hidden="true" />
          <div>
            <span className="text-xs uppercase tracking-wider text-[#55615A] block">Tier B</span>
            <span className="font-serif text-2xl font-semibold text-[#A84A28] tabular-nums">{counts.b}</span>
          </div>
          <div className="h-8 w-px bg-[#E2D9CB]" aria-hidden="true" />
          <div>
            <span className="text-xs uppercase tracking-wider text-[#55615A] block">Tier C (Gate)</span>
            <span className="font-serif text-2xl font-semibold text-[#C83228] tabular-nums">{counts.c}</span>
          </div>
        </div>
      </div>

      {/* Interactive Verification Gate Studio Toggle & Panel */}
      <section className="bg-[#F3EDE3] border border-[#E2D9CB] rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl font-semibold text-[#18241E]">
              Episode Variable & Verification Gate Studio
            </h2>
            <p className="text-sm text-[#55615A] mt-0.5">
              Test episode variables against series editorial rules (Tier C blocks, GI scoping, and Hill Tracts consultation).
            </p>
          </div>
          <button
            type="button"
            onClick={() => setGateOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#1E3A2F] text-[#FAF6F0] hover:bg-[#152A22] text-xs font-semibold transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{gateOpen ? 'Collapse Gate Studio' : 'Open Gate Studio'}</span>
          </button>
        </div>

        {gateOpen && (
          <div className="mt-6 pt-6 border-t border-[#E2D9CB] grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Variable Form */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#18241E] mb-1">District</label>
                <input
                  type="text"
                  value={draft.district}
                  onChange={(e) => setDraft({ ...draft, district: e.target.value })}
                  className="w-full px-3 py-2 rounded-md bg-[#FAF6F0] border border-[#E2D9CB] text-sm text-[#18241E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#18241E] mb-1">Division</label>
                <select
                  value={draft.division}
                  onChange={(e) => setDraft({ ...draft, division: e.target.value as DivisionName })}
                  className="w-full px-3 py-2 rounded-md bg-[#FAF6F0] border border-[#E2D9CB] text-sm text-[#18241E]"
                >
                  {DIVISIONS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#18241E] mb-1">
                  Dish (leave blank to trigger STOP gate)
                </label>
                <input
                  type="text"
                  value={draft.dish}
                  onChange={(e) => setDraft({ ...draft, dish: e.target.value })}
                  placeholder="Verified dish name..."
                  className="w-full px-3 py-2 rounded-md bg-[#FAF6F0] border border-[#E2D9CB] text-sm text-[#18241E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#18241E] mb-1">Verification Tier</label>
                <select
                  value={draft.tier}
                  onChange={(e) => setDraft({ ...draft, tier: e.target.value as VerificationTier })}
                  className="w-full px-3 py-2 rounded-md bg-[#FAF6F0] border border-[#E2D9CB] text-sm text-[#18241E]"
                >
                  <option value="A">Tier A — GI Registered / Institutional</option>
                  <option value="B">Tier B — Widely Associated</option>
                  <option value="C">Tier C — Unverified / Research Needed</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#18241E] mb-1">Traditional Vessels</label>
                <input
                  type="text"
                  value={draft.vessels}
                  onChange={(e) => setDraft({ ...draft, vessels: e.target.value })}
                  placeholder="Clay pot, brass plate, banana leaf..."
                  className="w-full px-3 py-2 rounded-md bg-[#FAF6F0] border border-[#E2D9CB] text-sm text-[#18241E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#18241E] mb-1">District Palette Accent</label>
                <select
                  value={draft.paletteAccent}
                  onChange={(e) => setDraft({ ...draft, paletteAccent: e.target.value as PaletteAccentKey })}
                  className="w-full px-3 py-2 rounded-md bg-[#FAF6F0] border border-[#E2D9CB] text-sm text-[#18241E]"
                >
                  <option value="forest">Deep Forest Green (#1E3A2F)</option>
                  <option value="mustard">Mustard Gold (#D49B27)</option>
                  <option value="terracotta">Terracotta Brown (#A84A28)</option>
                  <option value="chili">Chili Red (#C83228)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#18241E] mb-1">
                  Community Name (required for Rangamati / Bandarban / Khagrachhari)
                </label>
                <input
                  type="text"
                  value={draft.communityName}
                  onChange={(e) => setDraft({ ...draft, communityName: e.target.value })}
                  placeholder="e.g., Chakma community, Marma community (leave empty for plains districts)"
                  className="w-full px-3 py-2 rounded-md bg-[#FAF6F0] border border-[#E2D9CB] text-sm text-[#18241E]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#18241E] mb-1">Source Note (from research workbook)</label>
                <textarea
                  rows={2}
                  value={draft.sourceNote}
                  onChange={(e) => setDraft({ ...draft, sourceNote: e.target.value })}
                  className="w-full px-3 py-2 rounded-md bg-[#FAF6F0] border border-[#E2D9CB] text-sm text-[#18241E]"
                />
              </div>
            </div>

            {/* Live Verification Gate Evaluation */}
            <div className="lg:col-span-5 bg-[#FAF6F0] border border-[#E2D9CB] rounded-lg p-5 flex flex-col gap-4">
              <div className="flex items-start gap-3">
                {gateResult.status === 'STOP' ? (
                  <ShieldAlert className="w-5 h-5 text-[#C83228] shrink-0 mt-0.5" />
                ) : gateResult.status === 'CAUTION' ? (
                  <ShieldAlert className="w-5 h-5 text-[#D49B27] shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-5 h-5 text-[#1E3A2F] shrink-0 mt-0.5" />
                )}
                <div>
                  <span
                    className={`text-xs font-bold uppercase tracking-wider ${
                      gateResult.status === 'STOP'
                        ? 'text-[#C83228]'
                        : gateResult.status === 'CAUTION'
                          ? 'text-[#9A6E12]'
                          : 'text-[#1E3A2F]'
                    }`}
                  >
                    Gate Status: {gateResult.status}
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-[#18241E] mt-0.5">
                    {gateResult.headline}
                  </h3>
                </div>
              </div>

              <div className="space-y-2 text-sm text-[#18241E]">
                {gateResult.reasons.map((r, idx) => (
                  <p key={idx} className="leading-relaxed">
                    {r}
                  </p>
                ))}
              </div>

              {gateResult.requiredFlags.length > 0 && (
                <div className="border-t border-[#E2D9CB] pt-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C83228] mb-1.5">
                    Mandatory Compliance Flags
                  </p>
                  <ul className="text-xs text-[#18241E] space-y-1.5 list-disc pl-4">
                    {gateResult.requiredFlags.map((flag, i) => (
                      <li key={i}>{flag}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="border-t border-[#E2D9CB] pt-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#55615A] mb-1">
                  Safe On-Screen Attribution
                </p>
                <p className="text-sm italic text-[#18241E]">“{gateResult.safeFramingExample}”</p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Filter Controls for 64 Districts */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter by division"
            value={divisionFilter}
            onChange={(e) => setDivisionFilter(e.target.value as DivisionName | 'All')}
            className="px-3.5 py-2 rounded-md bg-[#F3EDE3] border border-[#E2D9CB] text-sm font-semibold text-[#18241E] cursor-pointer"
          >
            <option value="All">All 8 Divisions (64)</option>
            {DIVISIONS.map((div) => (
              <option key={div} value={div}>
                {div} Division
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 p-1 bg-[#F3EDE3] border border-[#E2D9CB] rounded-md">
            {(['All', 'A', 'B', 'C'] as const).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setTierFilter(tier)}
                className={`px-3 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                  tierFilter === tier
                    ? 'bg-[#1E3A2F] text-[#FAF6F0]'
                    : 'text-[#55615A] hover:text-[#18241E]'
                }`}
              >
                {tier === 'All' ? 'All Tiers' : `Tier ${tier}`}
              </button>
            ))}
          </div>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#55615A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter districts or dishes..."
            className="w-full pl-9 pr-3 py-2 rounded-md bg-[#FAF6F0] border border-[#E2D9CB] text-sm text-[#18241E] focus:outline-none focus:border-[#A84A28]"
          />
        </div>
      </div>

      {/* 64-District Catalog Grid */}
      {filteredEpisodes.length === 0 ? (
        <div className="py-12 text-center border border-[#E2D9CB] rounded-xl bg-[#F3EDE3]">
          <p className="font-serif text-xl text-[#18241E]">No matching districts found</p>
          <p className="text-sm text-[#55615A] mt-1">Adjust your division, tier, or search query.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredEpisodes.map((ep) => {
            const accent = ACCENT_STYLES[ep.paletteAccent];
            const isTierC = ep.verificationTier === 'C';

            return (
              <article
                key={ep.id}
                className="bg-[#FAF6F0] border border-[#E2D9CB] rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-[#A84A28]/60 transition-colors"
              >
                <div className="flex flex-col gap-2.5">
                  {/* Unboxed Metadata Line */}
                  <div className="flex items-center justify-between text-xs text-[#55615A]">
                    <span className="font-semibold text-[#18241E] tabular-nums">
                      Ep. {String(ep.episodeNumber).padStart(2, '0')} · {ep.division}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        isTierC
                          ? 'text-[#C83228]'
                          : ep.verificationTier === 'A'
                            ? 'text-[#1E3A2F]'
                            : 'text-[#A84A28]'
                      }`}
                    >
                      {isTierC ? (
                        <ShieldAlert className="w-3.5 h-3.5" />
                      ) : (
                        <ShieldCheck className="w-3.5 h-3.5" />
                      )}
                      Tier {ep.verificationTier}
                    </span>
                  </div>

                  {/* District + Dish */}
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#18241E]">
                      {ep.district}
                    </h3>
                    <p className={`text-sm font-semibold mt-0.5 ${isTierC ? 'text-[#C83228]' : 'text-[#A84A28]'}`}>
                      {ep.dish || 'Research Needed — Dish Not Invented'}
                    </p>
                  </div>

                  <p className="text-sm text-[#55615A] leading-relaxed line-clamp-3">
                    {ep.culturalIntro}
                  </p>

                  {/* Landscape & Vessels */}
                  <div className="pt-2 border-t border-[#E2D9CB] text-xs text-[#55615A] space-y-1">
                    <p>
                      <span className="font-semibold text-[#18241E]">Setting:</span> {ep.landscapeSetting}
                    </p>
                    <p>
                      <span className="font-semibold text-[#18241E]">Vessels:</span> {ep.vessels.join(', ')}
                    </p>
                    <p className="inline-flex items-center gap-1.5">
                      <span className="font-semibold text-[#18241E]">Accent:</span>
                      <span className={`w-2 h-2 rounded-full ${accent.dotClass} inline-block`} />
                      <span>{accent.label}</span>
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-3 border-t border-[#E2D9CB] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectOnMap(ep)}
                    className="text-xs font-semibold text-[#55615A] hover:text-[#18241E] transition-colors cursor-pointer"
                  >
                    Locate on Map
                  </button>

                  {isTierC ? (
                    <button
                      type="button"
                      onClick={() => loadEpisodeIntoGate(ep)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C83228] hover:underline cursor-pointer"
                    >
                      <span>Inspect Research Gate</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectForStoryboard(ep)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A84A28] hover:underline cursor-pointer"
                    >
                      <span>Open 5-Act Bible</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
