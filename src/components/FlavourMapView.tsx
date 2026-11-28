import { ArrowRight, Eye, Play, Search, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ALL_64_EPISODES, DIVISIONS } from '../data/episodesData';
import { ACCENT_STYLES } from '../data/seriesBible';
import { DivisionName, EpisodeBible } from '../types/documentary';

interface FlavourMapViewProps {
  selectedEpisode: EpisodeBible;
  onSelectEpisode: (ep: EpisodeBible) => void;
  onExploreStoryboard: (ep: EpisodeBible) => void;
  onOpenReelPlayer: (ep: EpisodeBible) => void;
  onOpenVerificationGate: (ep: EpisodeBible) => void;
}

export function FlavourMapView({
  selectedEpisode,
  onSelectEpisode,
  onExploreStoryboard,
  onOpenReelPlayer,
  onOpenVerificationGate,
}: FlavourMapViewProps) {
  const [activeDivision, setActiveDivision] = useState<DivisionName | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredEpisode, setHoveredEpisode] = useState<EpisodeBible | null>(null);
  const [showSafeZone, setShowSafeZone] = useState(false);
  const [imgError, setImgError] = useState(false);

  const filteredDistricts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_64_EPISODES.filter((ep) => {
      const matchesDivision = activeDivision === 'All' || ep.division === activeDivision;
      if (!matchesDivision) return false;
      if (!q) return true;
      return (
        ep.district.toLowerCase().includes(q) ||
        ep.division.toLowerCase().includes(q) ||
        (ep.dish && ep.dish.toLowerCase().includes(q)) ||
        ep.localIngredients.some((ing) => ing.toLowerCase().includes(q))
      );
    });
  }, [activeDivision, searchQuery]);

  const filteredIds = useMemo(() => new Set(filteredDistricts.map((d) => d.id)), [filteredDistricts]);

  const handleDivisionChange = (div: DivisionName | 'All') => {
    setActiveDivision(div);
    if (div !== 'All') {
      const firstMatch = ALL_64_EPISODES.find(
        (ep) => ep.division === div && ep.verificationTier !== 'C'
      ) || ALL_64_EPISODES.find((ep) => ep.division === div);
      if (firstMatch) {
        setImgError(false);
        onSelectEpisode(firstMatch);
      }
    }
  };

  const handleSelectMarker = (ep: EpisodeBible) => {
    setImgError(false);
    onSelectEpisode(ep);
  };

  const tierLabel =
    selectedEpisode.verificationTier === 'A'
      ? 'Tier A · GI Registered'
      : selectedEpisode.verificationTier === 'B'
        ? 'Tier B · Widely Associated'
        : 'Tier C · Research Gate Active';

  const accentStyle = ACCENT_STYLES[selectedEpisode.paletteAccent];

  return (
    <div className="w-full">
      {/* Editorial Control Strip: Series Lead + Search + Division Filter Tabs */}
      <section className="w-full bg-[#F3EDE3] border-b border-[#E2D9CB]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-7 flex flex-col gap-5">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#A84A28] uppercase">
                64-Episode Culinary Documentary Series · 9:16 Vertical 4K
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#18241E] mt-1 leading-tight">
                64 Districts. 64 Stories. One Culinary Heritage.
              </h1>
              <p className="text-base text-[#55615A] mt-2 leading-relaxed">
                Food is the main character, the district is the story, and cooking is the experience. Select any district marker across the delta to inspect its verified production brief.
              </p>
            </div>

            {/* Search Input */}
            <div className="w-full lg:w-80 shrink-0">
              <label htmlFor="district-map-search" className="sr-only">
                Search districts, dishes, or ingredients
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#55615A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="district-map-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSearchQuery(val);
                    const q = val.trim().toLowerCase();
                    if (q) {
                      const hit = ALL_64_EPISODES.find(
                        (ep) =>
                          ep.district.toLowerCase().includes(q) ||
                          (ep.dish && ep.dish.toLowerCase().includes(q))
                      );
                      if (hit) {
                        setImgError(false);
                        onSelectEpisode(hit);
                      }
                    }
                  }}
                  placeholder="Search district, dish, or ingredient..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-md bg-[#FAF6F0] border border-[#E2D9CB] text-sm text-[#18241E] placeholder:text-[#55615A]/75 focus:outline-none focus:border-[#A84A28]"
                />
              </div>
            </div>
          </div>

          {/* Interactive Division Filter Controls */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1" role="group" aria-label="Filter by division">
            <button
              type="button"
              onClick={() => handleDivisionChange('All')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                activeDivision === 'All'
                  ? 'bg-[#1E3A2F] text-[#FAF6F0]'
                  : 'bg-[#FAF6F0] text-[#55615A] border border-[#E2D9CB] hover:text-[#18241E]'
              }`}
            >
              All 64 Districts
            </button>
            {DIVISIONS.map((division) => (
              <button
                key={division}
                type="button"
                onClick={() => handleDivisionChange(division)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                  activeDivision === division
                    ? 'bg-[#1E3A2F] text-[#FAF6F0]'
                    : 'bg-[#FAF6F0] text-[#55615A] border border-[#E2D9CB] hover:text-[#18241E]'
                }`}
              >
                {division}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Split Editorial Map Canvas + Right Featured District Panel */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left/Center Cartography Canvas */}
          <div className="lg:col-span-7 xl:col-span-8 bg-[#F3EDE3] border border-[#E2D9CB] rounded-xl p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2D9CB]">
              <div className="text-xs font-medium text-[#55615A]">
                Showing <span className="font-semibold text-[#18241E] tabular-nums">{filteredDistricts.length}</span> of 64 districts
                <span aria-hidden="true" className="mx-2">·</span>
                <span>Click any marker to inspect episode</span>
              </div>
              <div className="font-mono text-xs text-[#A84A28] tabular-nums">
                {selectedEpisode.coordinates.latLng}
              </div>
            </div>

            {/* Interactive SVG Map of Bangladesh */}
            <div className="relative w-full aspect-[4/4.5] max-h-[660px] mx-auto flex items-center justify-center mt-4">
              <svg
                aria-label="Interactive 64-District Flavour Map of Bangladesh"
                viewBox="0 0 500 580"
                className="w-full h-full"
              >
                {/* Topographic contour guides */}
                <g fill="none" stroke="#1E3A2F" strokeOpacity="0.1" strokeWidth="1">
                  <ellipse cx="242" cy="282" rx="212" ry="248" strokeDasharray="4 6" />
                  <ellipse cx="242" cy="282" rx="162" ry="194" strokeDasharray="2 4" />
                  <ellipse cx="242" cy="282" rx="112" ry="140" />
                </g>

                {/* Geographic silhouette of Bangladesh */}
                <path
                  d="M112,42 L155,48 L190,62 L222,74 L252,115 L292,132 L348,136 L396,144 L415,172 L378,214 L352,258 L382,304 L418,334 L442,388 L434,458 L414,504 L394,462 L374,404 L344,376 L312,386 L284,432 L252,462 L212,468 L174,454 L144,424 L132,356 L108,282 L122,226 L94,182 L116,134 L94,88 Z"
                  fill="#FAF6F0"
                  stroke="#1E3A2F"
                  strokeOpacity="0.28"
                  strokeWidth="1.5"
                />

                {/* Major River Systems: Jamuna, Padma, Meghna, Surma, Karnaphuli */}
                <g fill="none" stroke="#1E3A2F" strokeOpacity="0.22" strokeLinecap="round" strokeWidth="2.2">
                  {/* Jamuna */}
                  <path d="M214,72 Q204,158 206,238 T222,302" />
                  {/* Padma */}
                  <path d="M124,224 Q178,266 222,302 T284,412" />
                  {/* Meghna */}
                  <path d="M364,156 Q312,232 276,306 T288,432" />
                  {/* Surma */}
                  <path d="M396,154 Q360,168 326,162" />
                  {/* Karnaphuli */}
                  <path d="M428,354 Q404,374 378,386" />
                </g>

                {/* All 64 District Markers */}
                {ALL_64_EPISODES.map((ep) => {
                  const isVisible = filteredIds.has(ep.id);
                  const isSelected = ep.id === selectedEpisode.id;
                  const isVerified = ep.verificationTier !== 'C';
                  const hasFullBible = Boolean(ep.shots && ep.shots.length > 0 && ep.episodeNumber <= 10);

                  if (!isVisible) return null;

                  return (
                    <g
                      key={ep.id}
                      transform={`translate(${ep.coordinates.x}, ${ep.coordinates.y})`}
                      onClick={() => handleSelectMarker(ep)}
                      onMouseEnter={() => setHoveredEpisode(ep)}
                      onMouseLeave={() => setHoveredEpisode(null)}
                      className="cursor-pointer group"
                      role="button"
                      tabIndex={0}
                      aria-label={`${ep.district} — ${ep.dish || 'Research pending'}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectMarker(ep);
                        }
                      }}
                    >
                      {/* Invisible larger hit target */}
                      <circle r="13" fill="transparent" />

                      {isSelected && (
                        <>
                          <circle r="15" fill="#A84A28" fillOpacity="0.18" />
                          <circle r="11" fill="none" stroke="#A84A28" strokeWidth="1.5" />
                        </>
                      )}

                      <circle
                        r={isSelected ? 7.5 : hasFullBible ? 6 : isVerified ? 4.5 : 3.2}
                        fill={
                          isSelected
                            ? '#A84A28'
                            : isVerified
                              ? '#D49B27'
                              : '#FAF6F0'
                        }
                        stroke={isSelected ? '#FAF6F0' : '#1E3A2F'}
                        strokeOpacity={isSelected ? 1 : isVerified ? 0.75 : 0.45}
                        strokeWidth={isVerified ? 1.5 : 1.2}
                      />

                      {(isSelected || hasFullBible) && (
                        <text
                          x={ep.coordinates.x > 360 ? -10 : 10}
                          y={3.5}
                          textAnchor={ep.coordinates.x > 360 ? 'end' : 'start'}
                          className={`text-[10.5px] font-sans select-none pointer-events-none ${
                            isSelected ? 'font-bold fill-[#A84A28]' : 'font-semibold fill-[#18241E]'
                          }`}
                        >
                          {ep.district}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Map Legend (clean unboxed bottom-right) */}
              <div className="absolute bottom-2 right-2 bg-[#FAF6F0]/95 border border-[#E2D9CB] rounded-md px-3 py-2 text-[11px] text-[#55615A] flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#A84A28] inline-block" />
                  Selected
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D49B27] border border-[#1E3A2F]/60 inline-block" />
                  Verified (Tier A/B)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#FAF6F0] border border-[#1E3A2F]/60 inline-block" />
                  Tier C Gate
                </span>
              </div>

              {/* Hover District Card */}
              {hoveredEpisode && (
                <div className="absolute bottom-2 left-2 bg-[#1E3A2F] text-[#FAF6F0] px-3.5 py-2.5 rounded-md shadow-md pointer-events-none max-w-[230px]">
                  <p className="text-[11px] uppercase tracking-wider text-[#D49B27] font-semibold">
                    {hoveredEpisode.district} · {hoveredEpisode.division}
                  </p>
                  <p className="font-serif text-sm font-semibold mt-0.5 leading-snug">
                    {hoveredEpisode.dish || 'Verification Gate: Research Needed'}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Featured District Panel (Deep Forest Green #1E3A2F) */}
          <aside className="lg:col-span-5 xl:col-span-4 bg-[#1E3A2F] text-[#FAF6F0] rounded-xl p-6 shadow-sm flex flex-col gap-5">
            {/* 9:16 Vertical Documentary Preview Frame */}
            <div className="relative w-full aspect-[9/12] rounded-lg overflow-hidden bg-[#152A22] group">
              {selectedEpisode.imageUrl && !imgError ? (
                <img
                  src={selectedEpisode.imageUrl}
                  alt={selectedEpisode.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#1E3A2F] to-[#152A22]">
                  <ShieldAlert className="w-8 h-8 text-[#D49B27] mb-3" />
                  <p className="font-serif text-xl text-[#FAF6F0]">
                    {selectedEpisode.district}
                  </p>
                  <p className="text-xs text-[#FAF6F0]/75 mt-2 max-w-[220px] leading-relaxed">
                    Verification Gate Active (Tier C). Primary field sourcing is required before visual production begins.
                  </p>
                </div>
              )}

              {/* Contrast Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#152A22]/90 via-transparent to-[#152A22]/35 pointer-events-none" />

              {/* Top Overlay Metadata (Clean unboxed text) */}
              <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between text-xs font-semibold text-[#FAF6F0]">
                <span>
                  Ep. {String(selectedEpisode.episodeNumber).padStart(2, '0')} · {selectedEpisode.division}
                </span>
                <span className="font-mono tabular-nums text-[#D49B27]">
                  9:16 · 4K · {selectedEpisode.durationSeconds}s
                </span>
              </div>

              {/* Optional 9:16 Reels/Shorts Central Safe Zone Guide */}
              {showSafeZone && (
                <div
                  aria-label="Social Reels central safe zone boundary"
                  className="absolute inset-x-6 top-14 bottom-20 border border-dashed border-[#D49B27] bg-[#D49B27]/5 pointer-events-none flex items-start justify-center pt-2"
                >
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#D49B27] bg-[#152A22]/85 px-2 py-0.5 rounded">
                    9:16 Central Safe Zone
                  </span>
                </div>
              )}

              {/* Play Reel Trigger (for Tier A/B episodes) */}
              {selectedEpisode.verificationTier !== 'C' && selectedEpisode.shots && (
                <button
                  type="button"
                  onClick={() => onOpenReelPlayer(selectedEpisode)}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D49B27]"
                  aria-label={`Play 45-second storyboard reel for ${selectedEpisode.district}`}
                >
                  <span className="w-14 h-14 rounded-full bg-[#A84A28] text-[#FAF6F0] flex items-center justify-center shadow-lg transition-transform duration-150 group-hover:scale-105">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </span>
                </button>
              )}

              {/* Safe Zone Toggle Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowSafeZone((prev) => !prev);
                }}
                className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#152A22]/85 hover:bg-[#152A22] text-[11px] font-medium text-[#FAF6F0] cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-[#D49B27]" />
                <span>{showSafeZone ? 'Hide Safe Zone' : 'Safe Zone'}</span>
              </button>
            </div>

            {/* Verification Summary Line (Zero-Pill Unboxed Text) */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 text-[#D49B27]">
                {selectedEpisode.verificationTier === 'C' ? (
                  <ShieldAlert className="w-3.5 h-3.5 text-[#C83228]" />
                ) : (
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D49B27]" />
                )}
                <span>{tierLabel}</span>
              </span>
              <span aria-hidden="true" className="text-[#FAF6F0]/40">·</span>
              <span className="text-[#FAF6F0]/80">{selectedEpisode.district} District</span>
              {selectedEpisode.communityName && (
                <>
                  <span aria-hidden="true" className="text-[#FAF6F0]/40">·</span>
                  <span className="text-[#D49B27]">{selectedEpisode.communityName}</span>
                </>
              )}
            </div>

            {/* Dish Title & Cultural Intro */}
            <div>
              <h2 className="font-serif text-2xl sm:text-[26px] font-semibold text-[#FAF6F0] leading-snug">
                {selectedEpisode.dish || `${selectedEpisode.district} — Verification Needed`}
              </h2>
              <p className="text-sm text-[#FAF6F0]/85 mt-2 leading-relaxed">
                {selectedEpisode.culturalIntro}
              </p>
            </div>

            {/* Tier C Research Checklist OR Ingredients & Vessels */}
            {selectedEpisode.verificationTier === 'C' && selectedEpisode.researchNeeded ? (
              <div className="border-t border-[#FAF6F0]/15 pt-4 flex flex-col gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D49B27]">
                  Research Required Before Production
                </p>
                <ul className="text-xs text-[#FAF6F0]/85 space-y-1.5 list-disc pl-4">
                  {selectedEpisode.researchNeeded.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="border-t border-[#FAF6F0]/15 pt-4 flex flex-col gap-3 text-sm">
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#D49B27] font-semibold block">
                    Local Ingredients
                  </span>
                  <p className="text-sm text-[#FAF6F0]/90 mt-0.5">
                    {selectedEpisode.localIngredients.join(' · ')}
                  </p>
                </div>

                <div className="flex items-baseline justify-between gap-4 border-t border-[#FAF6F0]/10 pt-2.5">
                  <span className="text-xs uppercase tracking-wider text-[#D49B27] font-semibold shrink-0">
                    Vessels
                  </span>
                  <span className="text-sm text-[#FAF6F0] text-right">
                    {selectedEpisode.vessels.join(', ')}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-4 border-t border-[#FAF6F0]/10 pt-2.5">
                  <span className="text-xs uppercase tracking-wider text-[#D49B27] font-semibold shrink-0">
                    Lead Accent
                  </span>
                  <span className="text-sm text-[#FAF6F0] inline-flex items-center gap-2 text-right">
                    <span className={`w-2.5 h-2.5 rounded-full ${accentStyle.dotClass} border border-[#FAF6F0]/40 inline-block`} />
                    {selectedEpisode.paletteAccentLabel}
                  </span>
                </div>
              </div>
            )}

            {/* Primary Action Button */}
            {selectedEpisode.verificationTier === 'C' ? (
              <button
                type="button"
                onClick={() => onOpenVerificationGate(selectedEpisode)}
                className="w-full py-3 px-4 rounded-md bg-[#C83228] hover:bg-[#A62820] text-[#FAF6F0] text-sm font-semibold transition-colors duration-150 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Open Verification Gate Brief</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onExploreStoryboard(selectedEpisode)}
                className="w-full py-3 px-4 rounded-md bg-[#A84A28] hover:bg-[#8A3B1E] text-[#FAF6F0] text-sm font-semibold transition-colors duration-150 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Explore 5-Act Storyboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </aside>
        </div>
      </section>

      {/* Bottom Editorial Quote Bar */}
      <section className="w-full bg-[#F3EDE3] border-t border-[#E2D9CB] py-10">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8 text-center">
          <blockquote className="font-serif text-xl sm:text-2xl italic text-[#18241E] leading-relaxed">
            “One District. One Heritage. One Unforgettable Taste.”
          </blockquote>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#55615A] mt-2">
            Series Cultural Signature · 41–45s Closing Frame
          </p>
        </div>
      </section>
    </div>
  );
}
