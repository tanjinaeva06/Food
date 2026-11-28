import { useState } from 'react';
import { DistrictsDirectoryView } from './components/DistrictsDirectoryView';
import { FlavourMapView } from './components/FlavourMapView';
import { Header, NavTab } from './components/Header';
import { HeritageArchiveView } from './components/HeritageArchiveView';
import { ReelPlayerModal } from './components/ReelPlayerModal';
import { StoryboardView } from './components/StoryboardView';
import { ALL_64_EPISODES, VERIFIED_EPISODES } from './data/episodesData';
import { EpisodeBible } from './types/documentary';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('map');
  const [selectedEpisode, setSelectedEpisode] = useState<EpisodeBible>(ALL_64_EPISODES[0]);
  const [reelOpen, setReelOpen] = useState(false);

  const handleOpenStoryboard = (ep: EpisodeBible) => {
    setSelectedEpisode(ep);
    setActiveTab('storyboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenVerificationGate = (ep: EpisodeBible) => {
    setSelectedEpisode(ep);
    setActiveTab('districts');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOnMap = (ep: EpisodeBible) => {
    setSelectedEpisode(ep);
    setActiveTab('map');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenReelPlayer = (ep?: EpisodeBible) => {
    if (ep) {
      setSelectedEpisode(ep);
    } else if (selectedEpisode.verificationTier === 'C') {
      setSelectedEpisode(VERIFIED_EPISODES[0]);
    }
    setReelOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#18241E]">
      <Header
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenReelPlayer={() => handleOpenReelPlayer()}
      />

      <main className="flex-1 w-full">
        {activeTab === 'map' && (
          <FlavourMapView
            selectedEpisode={selectedEpisode}
            onSelectEpisode={setSelectedEpisode}
            onExploreStoryboard={handleOpenStoryboard}
            onOpenReelPlayer={handleOpenReelPlayer}
            onOpenVerificationGate={handleOpenVerificationGate}
          />
        )}

        {activeTab === 'districts' && (
          <DistrictsDirectoryView
            selectedEpisode={selectedEpisode}
            onSelectForStoryboard={handleOpenStoryboard}
            onSelectOnMap={handleSelectOnMap}
          />
        )}

        {activeTab === 'storyboard' && (
          <StoryboardView
            episode={selectedEpisode}
            onSelectEpisode={setSelectedEpisode}
            onOpenReelPlayer={handleOpenReelPlayer}
          />
        )}

        {activeTab === 'archive' && <HeritageArchiveView />}
      </main>

      <footer className="w-full bg-[#F3EDE3] border-t border-[#E2D9CB] py-10 mt-auto">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-serif text-lg font-semibold text-[#18241E]">
              The Flavour Map of Bangladesh
            </p>
            <p className="text-sm text-[#55615A] mt-0.5">
              64 Districts. 64 Stories. One Culinary Heritage.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-semibold text-[#55615A]">
            <button
              type="button"
              onClick={() => setActiveTab('map')}
              className="hover:text-[#18241E] transition-colors cursor-pointer"
            >
              Flavour Map
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('districts')}
              className="hover:text-[#18241E] transition-colors cursor-pointer"
            >
              64 Districts
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('storyboard')}
              className="hover:text-[#18241E] transition-colors cursor-pointer"
            >
              5-Act Storyboard
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('archive')}
              className="hover:text-[#18241E] transition-colors cursor-pointer"
            >
              Heritage Archive
            </button>
          </div>
        </div>
      </footer>

      <ReelPlayerModal
        episode={selectedEpisode}
        isOpen={reelOpen}
        onClose={() => setReelOpen(false)}
        onSwitchEpisode={(nextEp) => setSelectedEpisode(nextEp)}
      />
    </div>
  );
}
