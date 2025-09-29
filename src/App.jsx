import { useState, useMemo } from 'react';
import { Search, Sparkles, TrendingUp, BookOpen } from 'lucide-react';
import { influencers, specialties } from './data/influencerData';
import InfluencerCard from './components/InfluencerCard';
import InfluencerDetail from './components/InfluencerDetail';
import JourneyGuide from './components/JourneyGuide';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [selectedInfluencer, setSelectedInfluencer] = useState(null);
  const [showJourneyGuide, setShowJourneyGuide] = useState(false);

  const filteredInfluencers = useMemo(() => {
    let filtered = influencers;

    if (selectedSpecialty !== 'All') {
      filtered = filtered.filter(inf => inf.specialty === selectedSpecialty);
    }

    if (searchTerm) {
      filtered = filtered.filter(inf =>
        inf.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inf.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inf.specialty.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered.sort((a, b) => a.rank - b.rank).slice(0, 100);
  }, [searchTerm, selectedSpecialty]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 text-black" />
              <h1 className="text-lg sm:text-xl font-bold text-black">Influencer 100</h1>
            </div>
            <div className="flex items-center">
              <button
                onClick={() => setShowJourneyGuide(true)}
                className="flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition-colors text-xs sm:text-sm font-medium"
              >
                <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Start Your Journey</span>
                <span className="sm:hidden">Journey</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Search and Filter Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search influencers by name, bio, or specialty..."
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:border-gray-400 transition-colors"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Specialty Filter */}
            <div className="flex items-start sm:items-center sm:justify-center gap-2 overflow-x-auto pb-2 px-2 sm:px-0">
              <button
                onClick={() => setSelectedSpecialty('All')}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors flex-shrink-0 ${
                  selectedSpecialty === 'All'
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              {specialties.map((specialty) => (
                <button
                  key={specialty}
                  onClick={() => setSelectedSpecialty(specialty)}
                  className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors flex-shrink-0 ${
                    selectedSpecialty === specialty
                      ? 'bg-black text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {specialty}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="bg-gradient-to-r from-gray-900 to-gray-700 rounded-xl sm:rounded-2xl p-4 sm:p-6 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">Top 100 Influencers</h2>
              <p className="text-sm sm:text-base text-gray-300">
                Discover the leading voices in {selectedSpecialty === 'All' ? 'every specialty' : selectedSpecialty}
              </p>
            </div>
            <div className="text-left sm:text-right">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-2xl sm:text-3xl font-bold">{filteredInfluencers.length}</span>
              </div>
              <p className="text-xs sm:text-sm text-gray-300 mt-0.5 sm:mt-1">Influencers</p>
            </div>
          </div>
        </div>
      </div>

      {/* Influencer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12">
        {filteredInfluencers.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredInfluencers.map((influencer) => (
              <InfluencerCard
                key={influencer.id}
                influencer={influencer}
                onClick={setSelectedInfluencer}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-gray-400 mb-4">
              <Search className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No influencers found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* Modals */}
      {selectedInfluencer && (
        <InfluencerDetail
          influencer={selectedInfluencer}
          onClose={() => setSelectedInfluencer(null)}
        />
      )}

      {showJourneyGuide && (
        <JourneyGuide
          specialty={selectedSpecialty === 'All' ? 'Tech' : selectedSpecialty}
          onClose={() => setShowJourneyGuide(false)}
        />
      )}
    </div>
  );
}

export default App;
