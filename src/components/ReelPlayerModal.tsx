import { ArrowRight, Eye, MapPin, Pause, Play, RotateCcw, Volume2, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { VERIFIED_EPISODES } from '../data/episodesData';
import { EpisodeBible } from '../types/documentary';

interface ReelPlayerModalProps {
  episode: EpisodeBible;
  isOpen: boolean;
  onClose: () => void;
  onSwitchEpisode: (ep: EpisodeBible) => void;
}

export function ReelPlayerModal({
  episode,
  isOpen,
  onClose,
  onSwitchEpisode,
}: ReelPlayerModalProps) {
  const playableEpisode =
    episode.verificationTier === 'C' || !episode.shots ? VERIFIED_EPISODES[0] : episode;

  const [currentSec, setCurrentSec] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showSafeZone, setShowSafeZone] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    setCurrentSec(0);
    setIsPlaying(true);
  }, [isOpen, playableEpisode.id]);

  useEffect(() => {
    if (!isOpen || !isPlaying) return;
    const timer = window.setInterval(() => {
      setCurrentSec((prev) => {
        if (prev >= playableEpisode.durationSeconds) {
          setIsPlaying(false);
          return playableEpisode.durationSeconds;
        }
        return Number((prev + 0.25).toFixed(2));
      });
    }, 250);
    return () => window.clearInterval(timer);
  }, [isOpen, isPlaying, playableEpisode.durationSeconds]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const activeShot = useMemo(() => {
    const shots = playableEpisode.shots || [];
    return (
      shots.find((s) => currentSec >= s.startSec && currentSec < s.endSec) ||
      shots[shots.length - 1]
    );
  }, [playableEpisode.shots, currentSec]);

  if (!isOpen) return null;

  const progressPct = Math.min(100, (currentSec / playableEpisode.durationSeconds) * 100);
  const nextEpisode =
    VERIFIED_EPISODES.find((ep) => ep.id === playableEpisode.nextDistrictId) ||
    VERIFIED_EPISODES[0];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#152A22]/90 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`9:16 Vertical Reel Preview — ${playableEpisode.district}`}
    >
      <div className="w-full max-w-4xl bg-[#FAF6F0] border border-[#E2D9CB] rounded-xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12">
        {/* Left: True 9:16 Vertical Reel Preview */}
        <div className="md:col-span-5 bg-[#152A22] flex items-center justify-center p-5">
          <div className="relative w-full max-w-[300px] aspect-[9/16] rounded-lg overflow-hidden bg-[#1E3A2F] shadow-xl">
            {playableEpisode.imageUrl && (
              <img
                src={playableEpisode.imageUrl}
                alt={playableEpisode.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-1000"
                style={{
                  transform: `scale(${1 + (progressPct / 100) * 0.06})`,
                }}
              />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-[#152A22]/90 via-[#152A22]/20 to-[#152A22]/55" />

            {/* Social Safe-Zone Overlay */}
            {showSafeZone && (
              <div className="absolute inset-x-4 top-12 bottom-16 border border-dashed border-[#D49B27]/80 pointer-events-none flex flex-col justify-between p-2">
                <span className="text-[9px] font-mono uppercase tracking-wider text-[#D49B27]">
                  Safe Zone · FB / IG / Shorts
                </span>
              </div>
            )}

            {/* Top Progress Bar */}
            <div className="absolute top-3 inset-x-3 h-1 bg-[#FAF6F0]/25 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#D49B27] transition-[width] duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Dynamic Act On-Screen Typography inside Safe Zone */}
            <div className="absolute inset-x-5 top-16 bottom-20 flex flex-col justify-between pointer-events-none text-center">
              {activeShot?.act === 1 && (
                <div className="mt-4">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-widest text-[#D49B27]">
                    <MapPin className="w-3.5 h-3.5" />
                    {playableEpisode.division} Division
                  </span>
                  <h3 className="font-serif text-3xl font-semibold text-[#FAF6F0] mt-1">
                    {playableEpisode.district}
                  </h3>
                </div>
              )}

              {(activeShot?.act === 2 || activeShot?.act === 3) && (
                <div className="mt-auto mb-4">
                  <p className="text-[11px] uppercase tracking-widest text-[#D49B27] font-semibold">
                    Act {activeShot.act} · {activeShot.actTitle}
                  </p>
                  <p className="text-xs text-[#FAF6F0]/95 mt-1 leading-relaxed">
                    {activeShot.subject}
                  </p>
                </div>
              )}

              {activeShot?.act === 4 && playableEpisode.onScreenText && (
                <div className="mt-auto mb-3">
                  <h3 className="font-serif text-2xl font-semibold text-[#FAF6F0]">
                    {playableEpisode.onScreenText.dishTitle}
                  </h3>
                  <p className="text-xs text-[#FAF6F0]/90 mt-1.5 leading-snug">
                    {playableEpisode.onScreenText.verifiedCaption12Words}
                  </p>
                </div>
              )}

              {activeShot?.act === 5 && playableEpisode.onScreenText && (
                <div className="my-auto px-2">
                  <p className="font-serif italic text-xl text-[#FAF6F0] leading-snug">
                    “{playableEpisode.onScreenText.closingLine}”
                  </p>
                  <p className="text-xs uppercase tracking-widest text-[#D49B27] font-semibold mt-3">
                    {playableEpisode.district} · {playableEpisode.dish}
                  </p>
                </div>
              )}
            </div>

            {/* Playback Controls Bar */}
            <div className="absolute bottom-3 inset-x-3 flex items-center justify-between text-[#FAF6F0]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause reel preview' : 'Play reel preview'}
                  className="w-8 h-8 rounded-full bg-[#A84A28] flex items-center justify-center cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current ml-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentSec(0);
                    setIsPlaying(true);
                  }}
                  aria-label="Restart reel preview"
                  className="w-8 h-8 rounded-full bg-[#152A22]/80 flex items-center justify-center cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <span className="font-mono text-xs tabular-nums ml-1">
                  00:{String(Math.floor(currentSec)).padStart(2, '0')} / 00:{playableEpisode.durationSeconds}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setShowSafeZone((s) => !s)}
                aria-label="Toggle social safe zone guides"
                className="p-1.5 rounded bg-[#152A22]/80 text-[#D49B27] cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Director's Live Storyboard Readout */}
        <div className="md:col-span-7 p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-start justify-between gap-4 border-b border-[#E2D9CB] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#A84A28]">
                  Episode {String(playableEpisode.episodeNumber).padStart(2, '0')} · 9:16 Storyboard Playback
                </p>
                <h2 className="font-serif text-2xl font-semibold text-[#18241E] mt-0.5">
                  {playableEpisode.district} — {playableEpisode.dish}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close reel preview"
                className="p-2 rounded-md text-[#55615A] hover:text-[#18241E] hover:bg-[#F3EDE3] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Active Shot Details */}
            {activeShot && (
              <div className="mt-5 bg-[#F3EDE3] border border-[#E2D9CB] rounded-lg p-4 flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#A84A28] font-mono tabular-nums">
                    Shot #{String(activeShot.shotNumber).padStart(2, '0')} · {activeShot.timeRange}
                  </span>
                  <span className="text-[#1E3A2F]">
                    Act {activeShot.act}: {activeShot.actTitle}
                  </span>
                </div>
                <p className="text-sm font-semibold text-[#18241E]">{activeShot.subject}</p>
                <p className="text-xs text-[#55615A]">
                  <span className="font-semibold text-[#18241E]">Camera & Light:</span> {activeShot.cameraMoveAndLens} · {activeShot.lighting}
                </p>
                <p className="text-xs text-[#55615A] inline-flex items-start gap-1.5">
                  <Volume2 className="w-3.5 h-3.5 text-[#A84A28] shrink-0 mt-0.5" />
                  <span>{activeShot.sound}</span>
                </p>
              </div>
            )}

            {/* Scrubber Buttons for All 8 Shots */}
            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#55615A] mb-2">
                Jump to Shot
              </p>
              <div className="grid grid-cols-4 gap-2">
                {(playableEpisode.shots || []).map((shot) => {
                  const isCurrent = activeShot?.shotNumber === shot.shotNumber;
                  return (
                    <button
                      key={shot.shotNumber}
                      type="button"
                      onClick={() => setCurrentSec(shot.startSec)}
                      className={`px-2.5 py-2 rounded text-left border transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-[#1E3A2F] text-[#FAF6F0] border-[#1E3A2F]'
                          : 'bg-[#FAF6F0] text-[#18241E] border-[#E2D9CB] hover:border-[#A84A28]'
                      }`}
                    >
                      <span className="font-mono text-[11px] tabular-nums block">
                        #{String(shot.shotNumber).padStart(2, '0')} · {shot.startSec}s
                      </span>
                      <span className="text-[11px] font-semibold truncate block">
                        Act {shot.act}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Seamless Act V Next District Transition */}
          <div className="border-t border-[#E2D9CB] pt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-[#55615A]">
              Act V Map Transition → <span className="font-semibold text-[#18241E]">{nextEpisode.district}</span>
            </div>
            <button
              type="button"
              onClick={() => onSwitchEpisode(nextEpisode)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#A84A28] hover:bg-[#8A3B1E] text-[#FAF6F0] text-xs font-semibold cursor-pointer"
            >
              <span>Next District: {nextEpisode.district}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
