import { Check, Copy, Film, Play, ShieldAlert, ShieldCheck, Volume2 } from 'lucide-react';
import { useState } from 'react';
import { VERIFIED_EPISODES } from '../data/episodesData';
import { ACT_TEMPLATES, NEGATIVE_PROMPT_LIST } from '../data/seriesBible';
import { ActNumber, EpisodeBible } from '../types/documentary';

interface StoryboardViewProps {
  episode: EpisodeBible;
  onSelectEpisode: (ep: EpisodeBible) => void;
  onOpenReelPlayer: (ep: EpisodeBible) => void;
}

export function StoryboardView({ episode, onSelectEpisode, onOpenReelPlayer }: StoryboardViewProps) {
  const activeEpisode =
    episode.verificationTier === 'C' || !episode.shots ? VERIFIED_EPISODES[0] : episode;

  const [selectedAct, setSelectedAct] = useState<ActNumber | 'All'>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const shots = activeEpisode.shots || [];
  const filteredShots = selectedAct === 'All' ? shots : shots.filter((s) => s.act === selectedAct);

  return (
    <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-10 flex flex-col gap-10">
      {/* Episode Switcher & Production Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#E2D9CB] pb-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#A84A28]">
            Episode {String(activeEpisode.episodeNumber).padStart(2, '0')} · {activeEpisode.division} Division · 9:16 4K (45s)
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#18241E] mt-1">
            {activeEpisode.district} — {activeEpisode.dish}
          </h1>
          <p className="text-base text-[#55615A] mt-2 leading-relaxed">
            {activeEpisode.culturalIntro}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <select
            aria-label="Select verified episode storyboard"
            value={activeEpisode.id}
            onChange={(e) => {
              const found = VERIFIED_EPISODES.find((item) => item.id === e.target.value);
              if (found) onSelectEpisode(found);
            }}
            className="px-3.5 py-2.5 rounded-md bg-[#F3EDE3] border border-[#E2D9CB] text-sm font-semibold text-[#18241E] cursor-pointer"
          >
            {VERIFIED_EPISODES.map((ep) => (
              <option key={ep.id} value={ep.id}>
                Ep. {String(ep.episodeNumber).padStart(2, '0')} — {ep.district} ({ep.dish})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => onOpenReelPlayer(activeEpisode)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#A84A28] hover:bg-[#8A3B1E] text-[#FAF6F0] text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Preview 9:16 Reel</span>
          </button>
        </div>
      </div>

      {/* Deliverable 1 & Deliverable 8: Verification Summary + Risk Flags */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-[#F3EDE3] border border-[#E2D9CB] rounded-xl p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-semibold text-[#18241E]">
              01. Verification Summary
            </h2>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3A2F]">
              <ShieldCheck className="w-4 h-4" />
              Tier {activeEpisode.verificationTier} Verified
            </span>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-t border-[#E2D9CB] pt-4">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#55615A]">Source Note</dt>
              <dd className="text-[#18241E] mt-1 leading-relaxed">{activeEpisode.sourceNote}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#55615A]">Safe On-Screen Framing</dt>
              <dd className="text-[#18241E] mt-1 leading-relaxed">{activeEpisode.safeToSay}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#55615A]">Authentic Technique</dt>
              <dd className="text-[#18241E] mt-1 leading-relaxed">{activeEpisode.technique}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#55615A]">Vessels & Setting</dt>
              <dd className="text-[#18241E] mt-1 leading-relaxed">
                {activeEpisode.vessels.join(', ')} — {activeEpisode.landscapeSetting}
              </dd>
            </div>
          </dl>
        </section>

        <section className="lg:col-span-5 bg-[#FAF6F0] border border-[#E2D9CB] rounded-xl p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-semibold text-[#18241E]">
              08. Risk & Cultural Flags
            </h2>
            <ShieldAlert className="w-4 h-4 text-[#C83228]" />
          </div>

          <div className="flex flex-col gap-3 border-t border-[#E2D9CB] pt-4">
            {activeEpisode.riskFlags.map((flag, index) => (
              <div key={index} className="pb-3 border-b border-[#E2D9CB] last:border-b-0 last:pb-0">
                <p
                  className={`text-xs font-bold uppercase tracking-wider ${
                    flag.severity === 'mandatory' ? 'text-[#C83228]' : 'text-[#A84A28]'
                  }`}
                >
                  {flag.category} · {flag.severity === 'mandatory' ? 'Mandatory Gate' : 'Editorial Guidance'}
                </p>
                <p className="text-sm text-[#18241E] mt-1 leading-relaxed">{flag.note}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Deliverable 2: 5-Act Timeline Filter + Shot List Table */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#18241E]">
              02. Five-Act Documentary Shot List (45s)
            </h2>
            <p className="text-sm text-[#55615A] mt-1">
              Restrained pacing from regional landscape discovery to traditional serving.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F3EDE3] border border-[#E2D9CB] rounded-md">
            <button
              type="button"
              onClick={() => setSelectedAct('All')}
              className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
                selectedAct === 'All'
                  ? 'bg-[#1E3A2F] text-[#FAF6F0]'
                  : 'text-[#55615A] hover:text-[#18241E]'
              }`}
            >
              All 5 Acts
            </button>
            {ACT_TEMPLATES.map((act) => (
              <button
                key={act.act}
                type="button"
                onClick={() => setSelectedAct(act.act)}
                className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                  selectedAct === act.act
                    ? 'bg-[#1E3A2F] text-[#FAF6F0]'
                    : 'text-[#55615A] hover:text-[#18241E]'
                }`}
              >
                Act {act.act} ({act.window})
              </button>
            ))}
          </div>
        </div>

        {/* 5-Act Structural Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {ACT_TEMPLATES.map((item) => {
            const isActive = selectedAct === item.act;
            return (
              <button
                key={item.act}
                type="button"
                onClick={() => setSelectedAct(isActive ? 'All' : item.act)}
                className={`text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#1E3A2F] text-[#FAF6F0] border-[#1E3A2F]'
                    : 'bg-[#F3EDE3] text-[#18241E] border-[#E2D9CB] hover:border-[#A84A28]'
                }`}
              >
                <span className={`font-mono text-xs tabular-nums block ${isActive ? 'text-[#D49B27]' : 'text-[#A84A28]'}`}>
                  {item.window}
                </span>
                <span className="font-serif text-base font-semibold block mt-0.5">{item.label}</span>
                <span className={`text-xs mt-1.5 block leading-relaxed ${isActive ? 'text-[#FAF6F0]/80' : 'text-[#55615A]'}`}>
                  {item.focus}
                </span>
              </button>
            );
          })}
        </div>

        {/* Shot List Table */}
        <div className="overflow-x-auto border border-[#E2D9CB] rounded-xl bg-[#FAF6F0]">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="bg-[#F3EDE3] border-b border-[#E2D9CB] text-xs font-semibold uppercase tracking-wider text-[#55615A]">
                <th className="py-3.5 px-4">Shot</th>
                <th className="py-3.5 px-4">Time</th>
                <th className="py-3.5 px-4">Act</th>
                <th className="py-3.5 px-4">Camera & Lens</th>
                <th className="py-3.5 px-4">Subject</th>
                <th className="py-3.5 px-4">Natural Light</th>
                <th className="py-3.5 px-4">Sound Layer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2D9CB] text-sm">
              {filteredShots.map((shot) => (
                <tr key={shot.shotNumber} className="hover:bg-[#F3EDE3]/60 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-semibold text-[#18241E] tabular-nums">
                    #{String(shot.shotNumber).padStart(2, '0')}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs text-[#A84A28] tabular-nums whitespace-nowrap">
                    {shot.timeRange}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-[#1E3A2F] whitespace-nowrap">
                    Act {shot.act} · {shot.actTitle}
                  </td>
                  <td className="py-3.5 px-4 text-[#18241E]">{shot.cameraMoveAndLens}</td>
                  <td className="py-3.5 px-4 text-[#18241E]">{shot.subject}</td>
                  <td className="py-3.5 px-4 text-[#55615A]">{shot.lighting}</td>
                  <td className="py-3.5 px-4 text-[#55615A]">{shot.sound}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Deliverable 3: Text-to-Video Generation Prompts */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#18241E]">
              03. Text-to-Video Generation Prompts
            </h2>
            <p className="text-sm text-[#55615A] mt-1">
              One 9:16 4K generation prompt per shot, styled for documentary naturalism and authentic Bangladeshi textures.
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleCopy(NEGATIVE_PROMPT_LIST.join(', '), 'neg-prompt')}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#F3EDE3] border border-[#E2D9CB] hover:border-[#A84A28] text-xs font-semibold text-[#18241E] cursor-pointer shrink-0"
          >
            {copiedId === 'neg-prompt' ? <Check className="w-3.5 h-3.5 text-[#1E3A2F]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedId === 'neg-prompt' ? 'Copied Negative Prompt' : 'Copy Series Negative Prompt'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredShots.map((shot) => {
            const copyKey = `shot-${shot.shotNumber}`;
            return (
              <div
                key={shot.shotNumber}
                className="bg-[#F3EDE3] border border-[#E2D9CB] rounded-lg p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-[#55615A] mb-2">
                    <span className="font-mono text-[#A84A28] tabular-nums">
                      Shot #{String(shot.shotNumber).padStart(2, '0')} · {shot.timeRange} · Act {shot.act}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(shot.t2vPrompt, copyKey)}
                      className="inline-flex items-center gap-1 text-[#18241E] hover:text-[#A84A28] cursor-pointer"
                    >
                      {copiedId === copyKey ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#1E3A2F]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-sm text-[#18241E] leading-relaxed">{shot.t2vPrompt}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Deliverables 4, 5, 6, 7 Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 04. On-Screen Text */}
        {activeEpisode.onScreenText && (
          <section className="bg-[#1E3A2F] text-[#FAF6F0] rounded-xl p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-semibold">
                04. On-Screen Text & Safe-Zone Typography
              </h2>
              <Film className="w-4 h-4 text-[#D49B27]" />
            </div>

            <div className="border-t border-[#FAF6F0]/15 pt-4 space-y-4 text-sm">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#D49B27] font-semibold block">
                  Act I Title (Playfair Display)
                </span>
                <p className="font-serif text-2xl mt-1">{activeEpisode.onScreenText.districtName}</p>
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-[#D49B27] font-semibold block">
                  Act IV Dish Title
                </span>
                <p className="font-serif text-xl mt-1">{activeEpisode.onScreenText.dishTitle}</p>
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-[#D49B27] font-semibold block">
                  Verified Fact Caption (≤ 12 words)
                </span>
                <p className="mt-1 text-[#FAF6F0]/90">
                  “{activeEpisode.onScreenText.verifiedCaption12Words}”
                </p>
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-[#D49B27] font-semibold block">
                  Act V Closing Signature (41–45s)
                </span>
                <p className="font-serif italic text-lg mt-1 text-[#FAF6F0]">
                  {activeEpisode.onScreenText.closingLine}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* 05. Audio Brief */}
        {activeEpisode.audioBrief && (
          <section className="bg-[#F3EDE3] border border-[#E2D9CB] rounded-xl p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-semibold text-[#18241E]">
                05. Audio Brief & ASMR Layering
              </h2>
              <Volume2 className="w-4 h-4 text-[#A84A28]" />
            </div>

            <dl className="border-t border-[#E2D9CB] pt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#55615A]">Original Score Lead</dt>
                <dd className="text-[#18241E] mt-0.5">{activeEpisode.audioBrief.melodicLead}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#55615A]">Folk Percussion</dt>
                <dd className="text-[#18241E] mt-0.5">{activeEpisode.audioBrief.percussion}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#55615A]">Kitchen ASMR Foreground</dt>
                <dd className="text-[#18241E] mt-0.5">{activeEpisode.audioBrief.kitchenAsmr.join(' · ')}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#55615A]">Regional Ambience & Mix</dt>
                <dd className="text-[#55615A] mt-0.5">
                  {activeEpisode.audioBrief.ambience} — {activeEpisode.audioBrief.mixNotes}
                </dd>
              </div>
            </dl>
          </section>
        )}

        {/* 06. Hero Still Prompt */}
        {activeEpisode.heroStillPrompt && (
          <section className="bg-[#FAF6F0] border border-[#E2D9CB] rounded-xl p-6 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-semibold text-[#18241E]">
                06. Hero Still Cover Prompt
              </h2>
              <button
                type="button"
                onClick={() => handleCopy(activeEpisode.heroStillPrompt || '', 'hero-still')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#A84A28] hover:underline cursor-pointer"
              >
                {copiedId === 'hero-still' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedId === 'hero-still' ? 'Copied' : 'Copy Prompt'}</span>
              </button>
            </div>
            <p className="text-sm text-[#18241E] leading-relaxed border-t border-[#E2D9CB] pt-3">
              {activeEpisode.heroStillPrompt}
            </p>
          </section>
        )}

        {/* 07. Social Caption & Hashtags */}
        {activeEpisode.socialCaption && (
          <section className="bg-[#FAF6F0] border border-[#E2D9CB] rounded-xl p-6 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-semibold text-[#18241E]">
                07. Verified Social Caption & Hashtags
              </h2>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    `${activeEpisode.socialCaption}\n\n${(activeEpisode.hashtags || []).join(' ')}`,
                    'social-caption'
                  )
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#A84A28] hover:underline cursor-pointer"
              >
                {copiedId === 'social-caption' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedId === 'social-caption' ? 'Copied' : 'Copy Caption'}</span>
              </button>
            </div>
            <p className="text-sm text-[#18241E] leading-relaxed border-t border-[#E2D9CB] pt-3">
              {activeEpisode.socialCaption}
            </p>
            {activeEpisode.hashtags && (
              <p className="text-xs font-semibold text-[#A84A28]">
                {activeEpisode.hashtags.join(' ')}
              </p>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
