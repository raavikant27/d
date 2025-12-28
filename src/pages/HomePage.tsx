import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, TrendingUp, Shield, Target, Filter, X } from 'lucide-react';
import { useCreatorStore } from '@/stores/useCreatorStore';
import { CreatorCard } from '@/components/creator/CreatorCard';
import { AdvancedFilterDrawer } from '@/components/search/AdvancedFilterDrawer';

export function HomePage() {
  const navigate = useNavigate();
  const { creators, isLoading, fetchCreators, setSearchQuery, setFilters, activeFilters, searchResults, clearFilters } = useCreatorStore();
  const [query, setQuery] = useState('');
  const [showFilterDrawer, setShowFilterDrawer] = useState(false);
  const [liveSearchResults, setLiveSearchResults] = useState<typeof creators>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  
  // Rotating featured creators state
  const [displayedCreators, setDisplayedCreators] = useState<typeof creators>([]);
  const [rotationIndex, setRotationIndex] = useState(0);
  const [fadingOutIndex, setFadingOutIndex] = useState<number | null>(null);

  useEffect(() => {
    fetchCreators();
  }, [fetchCreators]);

  // Initialize displayed creators and set up rotation
  useEffect(() => {
    if (creators.length > 0) {
      const featured = creators.filter((c) => c.isFeatured);
      setDisplayedCreators(featured.slice(0, 6));
      
      // Rotate one card every 10 seconds with smooth fade
      const interval = setInterval(() => {
        const allFeatured = creators.filter((c) => c.isFeatured);
        if (allFeatured.length <= 6) return; // Not enough creators to rotate
        
        setDisplayedCreators((prev) => {
          // Pick a random position (0-5) to replace
          const randomPos = Math.floor(Math.random() * 6);
          
          // Find creators NOT currently displayed
          const currentIds = prev.map(c => c.id);
          const availableCreators = allFeatured.filter(
            (creator) => !currentIds.includes(creator.id)
          );
          
          if (availableCreators.length === 0) {
            return prev; // No other creators available
          }
          
          // Start fade out
          setFadingOutIndex(randomPos);
          
          // After fade out, swap the card
          setTimeout(() => {
            // Pick a random new creator
            const randomCreator = availableCreators[Math.floor(Math.random() * availableCreators.length)];
            
            // Replace the creator at randomPos
            const newDisplayed = [...prev];
            newDisplayed[randomPos] = randomCreator;
            
            setDisplayedCreators(newDisplayed);
            
            // Clear fade state to trigger fade in
            setTimeout(() => {
              setFadingOutIndex(null);
            }, 50);
          }, 800);
          
          return prev;
        });
        
        setRotationIndex((prev) => prev + 1);
      }, 10000); // Every 10 seconds
      
      return () => clearInterval(interval);
    }
  }, [creators]);

  // Live search as user types
  useEffect(() => {
    if (query.trim().length > 0) {
      const searchTerm = query.toLowerCase();
      const filtered = creators.filter((creator) => {
        // Search in name
        if (creator.name.toLowerCase().includes(searchTerm)) return true;
        // Search in headline
        if (creator.headline.toLowerCase().includes(searchTerm)) return true;
        // Search in topics
        if (creator.topics.some(topic => topic.name.toLowerCase().includes(searchTerm))) return true;
        // Search in tags
        if (creator.tags?.some(tag => tag.toLowerCase().includes(searchTerm))) return true;
        return false;
      });
      setLiveSearchResults(filtered);
      setShowSearchResults(true);
    } else {
      setLiveSearchResults([]);
      setShowSearchResults(false);
    }
  }, [query, creators]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Keep results on home page, don't navigate
    if (query.trim()) {
      setSearchQuery(query);
      setShowSearchResults(true);
    }
  };

  const clearSearch = () => {
    setQuery('');
    setLiveSearchResults([]);
    setShowSearchResults(false);
    setSearchQuery('');
  };

  const handleTopicChange = (topic: string) => {
    const newTopics = activeFilters.topics.includes(topic)
      ? activeFilters.topics.filter((t) => t !== topic)
      : [...activeFilters.topics, topic];
    setFilters({ ...activeFilters, topics: newTopics });
  };

  const handleCountryChange = (country: string) => {
    const newCountries = activeFilters.countries.includes(country)
      ? activeFilters.countries.filter((c) => c !== country)
      : [...activeFilters.countries, country];
    setFilters({ ...activeFilters, countries: newCountries });
  };

  const handleLevelChange = (level: string) => {
    const newLevels = activeFilters.experienceLevel.includes(level)
      ? activeFilters.experienceLevel.filter((l) => l !== level)
      : [...activeFilters.experienceLevel, level];
    setFilters({ ...activeFilters, experienceLevel: newLevels });
  };

  const handleContentTypeChange = (type: string) => {
    const newTypes = activeFilters.contentTypes.includes(type)
      ? activeFilters.contentTypes.filter((t) => t !== type)
      : [...activeFilters.contentTypes, type];
    setFilters({ ...activeFilters, contentTypes: newTypes });
  };

  // Show filtered results if filters are active, otherwise show featured
  const displayCreators = showSearchResults 
    ? liveSearchResults
    : (activeFilters.topics.length > 0 || 
       activeFilters.countries.length > 0 || 
       activeFilters.experienceLevel.length > 0 || 
       activeFilters.contentTypes.length > 0)
    ? searchResults
    : displayedCreators;

  const totalActiveFilters = activeFilters.topics.length + 
                             activeFilters.countries.length + 
                             activeFilters.experienceLevel.length + 
                             activeFilters.contentTypes.length;

  const hasActiveFilters = totalActiveFilters > 0 || showSearchResults;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        <div className="text-center">
          <div className="inline-block h-16 w-16 animate-spin rounded-full border-4 border-solid border-indigo-600 dark:border-indigo-400 border-r-transparent mb-4"></div>
          <p className="text-lg text-slate-600 dark:text-slate-300 font-medium">Loading amazing creators...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Animated Creator Cards - Left Side (Scrolling Up) - FIXED TO VIEWPORT */}
      <div 
        className="hidden xl:block fixed left-2 w-80 h-[75vh] max-h-[750px] pointer-events-none rounded-3xl bg-gradient-to-b from-slate-100/50 dark:from-slate-800/50 via-white/30 dark:via-slate-900/30 to-slate-100/50 dark:to-slate-800/50 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 shadow-2xl"
        style={{ 
          top: '12.5vh',
          zIndex: 10,
          position: 'fixed'
        }}
      >
        {/* Gradient fade masks to keep content in frame */}
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-white dark:from-slate-900 to-transparent z-10 pointer-events-none rounded-t-3xl"></div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white dark:from-slate-900 to-transparent z-10 pointer-events-none rounded-b-3xl"></div>
        
        <div className="h-full overflow-hidden">
          <div 
            className="flex flex-col will-change-transform py-4"
            style={{
              animation: 'scrollUp 30s linear infinite'
            }}
          >
          {/* Duplicate creators 2 times for seamless infinite loop */}
          {[...creators, ...creators].map((creator, idx) => (
            <div key={`left-${idx}`} className="mb-4 px-4 opacity-95 hover:opacity-100 transition-opacity pointer-events-auto flex-shrink-0">
              <div 
                onClick={() => navigate(`/creator/${creator.slug}`)}
                className="bg-white dark:bg-slate-800 rounded-xl border-2 border-slate-300 dark:border-slate-700 shadow-md hover:shadow-xl transition-all p-4 cursor-pointer hover:scale-105 active:scale-95 hover:border-indigo-400 dark:hover:border-indigo-500"
              >
                <div className="flex items-center gap-3 mb-3">
                  <img 
                    src={creator.profileImage} 
                    alt={creator.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-indigo-200 dark:border-indigo-700"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-base text-slate-900 dark:text-slate-100 truncate">{creator.name}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 truncate">{creator.headline.split('|')[0].trim()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  {creator.topics.slice(0, 2).map((topic, i) => (
                    <span key={i} className="text-xs px-2.5 py-1.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-lg font-medium">
                      {topic.name.length > 15 ? topic.name.substring(0, 15) + '...' : topic.name}
                    </span>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <span className="text-yellow-500 text-base">⭐</span>
                    {creator.stats.averageRating}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="text-base">👥</span>
                    {(creator.stats.totalBookmarks / 1000).toFixed(1)}K
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>

      {/* Animated Creator Cards - Right Side (Scrolling Down) - FIXED TO VIEWPORT */}
      <div 
        className="hidden xl:block fixed right-2 w-80 h-[75vh] max-h-[750px] pointer-events-none rounded-3xl bg-gradient-to-b from-slate-100/50 dark:from-slate-800/50 via-white/30 dark:via-slate-900/30 to-slate-100/50 dark:to-slate-800/50 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 shadow-2xl"
        style={{ 
          top: '12.5vh',
          zIndex: 10,
          position: 'fixed'
        }}
      >
        {/* Gradient fade masks to keep content in frame */}
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-white dark:from-slate-900 to-transparent z-10 pointer-events-none rounded-t-3xl"></div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white dark:from-slate-900 to-transparent z-10 pointer-events-none rounded-b-3xl"></div>
        
        <div className="h-full overflow-hidden">
          <div 
            className="flex flex-col will-change-transform py-4"
            style={{
              animation: 'scrollDown 30s linear infinite'
            }}
          >
          {/* Duplicate creators 2 times for seamless infinite loop */}
          {[...creators, ...creators].map((creator, idx) => (
            <div key={`right-${idx}`} className="mb-4 px-4 opacity-95 hover:opacity-100 transition-opacity pointer-events-auto flex-shrink-0">
              <div 
                onClick={() => navigate(`/creator/${creator.slug}`)}
                className="bg-white dark:bg-slate-800 rounded-xl border-2 border-slate-300 dark:border-slate-700 shadow-md hover:shadow-xl transition-all p-4 cursor-pointer hover:scale-105 active:scale-95 hover:border-purple-400 dark:hover:border-purple-500"
              >
                <div className="flex items-center gap-3 mb-3">
                  <img 
                    src={creator.profileImage} 
                    alt={creator.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-purple-200 dark:border-purple-700"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-base text-slate-900 dark:text-slate-100 truncate">{creator.name}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 truncate">{creator.headline.split('|')[0].trim()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  {creator.topics.slice(0, 2).map((topic, i) => (
                    <span key={i} className="text-xs px-2.5 py-1.5 bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-lg font-medium">
                      {topic.name.length > 15 ? topic.name.substring(0, 15) + '...' : topic.name}
                    </span>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <span className="text-yellow-500 text-base">⭐</span>
                    {creator.stats.averageRating}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="text-base">👥</span>
                    {(creator.stats.totalBookmarks / 1000).toFixed(1)}K
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>

      {/* Main Content - Scrollable */}
      <div className="min-h-screen bg-white dark:bg-slate-900 relative">
      {/* Hero Section - Professional Gradient with Map Cards */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 text-white relative overflow-hidden">
        {/* Animated background pattern */}
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
        
        <div className="relative w-full px-4 sm:px-6 lg:px-96 py-12 sm:py-20 lg:py-28">
          <div className="max-w-7xl mx-auto relative">
            {/* Card 1: Verified Experts - Extreme Left Top */}
            <div className="hidden xl:block absolute top-0 -left-32 w-72 group z-20">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative p-5 bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm border-2 border-white/20 dark:border-slate-700/50 rounded-2xl hover:shadow-2xl transition-all hover:-translate-y-1">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-xl mb-3 group-hover:scale-110 transition-transform shadow-lg">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-slate-900 dark:text-slate-100">Verified Experts</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  All creators are rigorously verified for quality, authenticity, and proven teaching excellence.
                </p>
              </div>
            </div>

            {/* Card 2: Smart Discovery - Extreme Left Bottom */}
            <div className="hidden xl:block absolute bottom-0 -left-32 w-72 group z-20">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative p-5 bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm border-2 border-white/20 dark:border-slate-700/50 rounded-2xl hover:shadow-2xl transition-all hover:-translate-y-1">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl mb-3 group-hover:scale-110 transition-transform shadow-lg">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-slate-900 dark:text-slate-100">Smart Discovery</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Find creators by topic, expertise, platform, and more with intelligent filtering powered by advanced algorithms.
                </p>
              </div>
            </div>

            {/* Card 3: Curated Content - Extreme Right Top */}
            <div className="hidden xl:block absolute top-4 -right-32 w-72 group z-20">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-pink-600 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative p-5 bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm border-2 border-white/20 dark:border-slate-700/50 rounded-2xl hover:shadow-2xl transition-all hover:-translate-y-1">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-violet-600 to-pink-600 rounded-xl mb-3 group-hover:scale-110 transition-transform shadow-lg">
                  <Target className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-slate-900 dark:text-slate-100">Curated Content</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Hand-picked educators who excel in their fields and consistently deliver exceptional results.
                </p>
              </div>
            </div>

            {/* Connecting Arrows - Flowing Curved Style */}
            <svg className="hidden xl:block absolute inset-0 w-full h-full pointer-events-none z-10" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 400">
              {/* Arrow from Left Top to Center */}
              <path
                d="M 100 80 Q 250 100, 400 180"
                stroke="#fbbf24"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
                className="opacity-50"
              />
              <circle cx="400" cy="180" r="4" fill="#fbbf24" className="opacity-50" />
              
              {/* Arrow from Right Top to Center */}
              <path
                d="M 900 80 Q 750 100, 600 180"
                stroke="#fbbf24"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
                className="opacity-50"
              />
              <circle cx="600" cy="180" r="4" fill="#fbbf24" className="opacity-50" />
              
              {/* Arrow from Bottom Left to Search Bar */}
              <path
                d="M 100 320 Q 250 280, 400 240"
                stroke="#f97316"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
                className="opacity-50"
              />
              <circle cx="400" cy="240" r="4" fill="#f97316" className="opacity-50" />
              
              {/* Decorative Circle at Top Left - Verified Experts */}
              <circle cx="80" cy="60" r="30" stroke="#ef4444" strokeWidth="2.5" fill="none" className="opacity-40" />
              
              {/* Decorative Circle at Top Right - Curated Content */}
              <circle cx="920" cy="60" r="30" stroke="#ef4444" strokeWidth="2.5" fill="none" className="opacity-40" />
              
              {/* Decorative Circle at Bottom Left - Smart Discovery */}
              <circle cx="80" cy="340" r="30" stroke="#ef4444" strokeWidth="2.5" fill="none" className="opacity-40" />
            </svg>

            {/* Center Content */}
            <div className="text-center max-w-3xl mx-auto relative z-30">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-500/20 backdrop-blur-sm rounded-full mb-4 sm:mb-4 border border-indigo-400/30">
                <span className="text-indigo-300 text-xs sm:text-sm font-semibold">🚀 Discover World-Class Educators</span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in leading-tight tracking-tight px-2">
                Find the <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Perfect Educator</span>
                <br className="hidden sm:block" /><span className="sm:hidden"> </span>for Any Topic
              </h1>
              
              <p className="text-sm sm:text-base md:text-lg text-slate-300 mb-6 sm:mb-8 leading-relaxed max-w-2xl mx-auto px-4">
                Curated, verified content creators across programming, design, business, and more.
              </p>

              {/* Search Bar */}
              <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto px-2">
                <div className="relative group">
                  <Search className="absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for DSA, System Design..."
                    className="w-full pl-11 sm:pl-14 pr-24 sm:pr-28 py-3 sm:py-3.5 text-sm sm:text-base border-0 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-500/50 shadow-xl text-slate-900 bg-white placeholder:text-slate-400 transition-all"
                  />
                  {query && (
                    <div className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 sm:gap-2">
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">
                        {liveSearchResults.length} found
                      </span>
                      <button
                        type="button"
                        onClick={clearSearch}
                        className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors"
                        aria-label="Clear search"
                      >
                        <X className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300" />
                      </button>
                    </div>
                  )}
                </div>
                {!showSearchResults && (
                  <button
                    type="submit"
                    className="mt-4 px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-indigo-500/50 hover:scale-105 active:scale-95"
                  >
                    Search Creators
                  </button>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full px-4 sm:px-6 lg:px-96 py-12 sm:py-16">
        
        {/* Active Filters Display */}
        {hasActiveFilters && (
          <div className="max-w-7xl mx-auto mb-8">
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-2xl p-6 border-2 border-indigo-200 dark:border-indigo-800">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Active Filters:</span>
                  
                  {activeFilters.topics.map((topic) => (
                    <span key={topic} className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 rounded-xl border border-indigo-300 dark:border-indigo-700 text-sm font-medium text-slate-900 dark:text-slate-100 shadow-sm">
                      📚 {topic}
                      <button onClick={() => handleTopicChange(topic)} className="text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300">
                        <X className="h-4 w-4" />
                      </button>
                    </span>
                  ))}
                  
                  {activeFilters.countries.map((country) => (
                    <span key={country} className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 rounded-xl border border-indigo-300 dark:border-indigo-700 text-sm font-medium text-slate-900 dark:text-slate-100 shadow-sm">
                      🌍 {country}
                      <button onClick={() => handleCountryChange(country)} className="text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300">
                        <X className="h-4 w-4" />
                      </button>
                    </span>
                  ))}
                  
                  {activeFilters.experienceLevel.map((level) => (
                    <span key={level} className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 rounded-xl border border-indigo-300 dark:border-indigo-700 text-sm font-medium text-slate-900 dark:text-slate-100 shadow-sm capitalize">
                      📊 {level}
                      <button onClick={() => handleLevelChange(level)} className="text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300">
                        <X className="h-4 w-4" />
                      </button>
                    </span>
                  ))}
                  
                  {activeFilters.contentTypes.map((type) => (
                    <span key={type} className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 rounded-xl border border-indigo-300 dark:border-indigo-700 text-sm font-medium text-slate-900 dark:text-slate-100 shadow-sm capitalize">
                      🎬 {type}
                      <button onClick={() => handleContentTypeChange(type)} className="text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300">
                        <X className="h-4 w-4" />
                      </button>
                    </span>
                  ))}
                  {showSearchResults && (
                    <span key="search-query" className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 rounded-xl border border-indigo-300 dark:border-indigo-700 text-sm font-medium text-slate-900 dark:text-slate-100 shadow-sm">
                      🔍 "{query}"
                      <button onClick={clearSearch} className="text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300">
                        <X className="h-4 w-4" />
                      </button>
                    </span>
                  )}
                </div>
                
                <button
                  onClick={() => {
                    clearFilters();
                    clearSearch();
                  }}
                  className="px-6 py-2 bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm"
                >
                  Clear All
                </button>
              </div>
              
              <div className="mt-4 pt-4 border-t border-indigo-200 dark:border-indigo-800">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Showing <span className="font-bold text-indigo-600 dark:text-indigo-400 text-lg">{displayCreators.length}</span> 
                  {showSearchResults ? ' search results' : ' creators matching your filters'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Featured/Filtered Creators */}
        {displayCreators.length > 0 && (
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-slate-100">
                {showSearchResults ? 'Search Results' : hasActiveFilters ? 'Filtered Results' : 'Featured Creators'}
              </h2>
              {!hasActiveFilters && (
                <a 
                  href="/search" 
                  className="text-sm sm:text-base lg:text-lg text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-semibold flex items-center gap-1 sm:gap-2 group"
                >
                  <span className="hidden sm:inline">View All</span>
                  <span className="sm:hidden">All</span>
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {displayCreators.map((creator, index) => (
                <div 
                  key={`${creator.id}-${rotationIndex}`} 
                  className={`relative group transition-all duration-800 ease-in-out ${
                    fadingOutIndex === index ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
                  }`}
                >
                  {/* Animated border effect */}
                  <div className="absolute inset-0 rounded-2xl animate-border-rotate opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Card wrapper */}
                  <div className="relative">
                    <CreatorCard creator={creator} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {hasActiveFilters && displayCreators.length === 0 && (
          <div className="max-w-7xl mx-auto text-center py-20 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-700">
            <div className="text-8xl mb-6">🔍</div>
            <h3 className="text-3xl font-bold mb-3 text-slate-900 dark:text-slate-100">No creators found</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-8 text-lg">
              Try adjusting your filters or search terms
            </p>
            <button
              onClick={clearFilters}
              className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl hover:from-indigo-700 hover:to-purple-700 transition-all font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      {/* Floating Filter Button - Modern Design */}
      <div className="fixed bottom-8 right-8 z-30">
        <button
          onClick={() => setShowFilterDrawer(true)}
          className="group relative"
        >
          {/* Glow effect */}
          <div className="absolute inset-0 bg-slate-900 rounded-2xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity"></div>
          
          {/* Main button */}
          <div className="relative flex items-center gap-3 px-6 py-4 bg-slate-900 dark:bg-slate-800 text-white rounded-2xl shadow-2xl hover:bg-slate-800 dark:hover:bg-slate-700 transition-all hover:scale-110 active:scale-95">
            <Filter className="h-6 w-6" />
            <span className="font-bold text-lg">Filters</span>
            {totalActiveFilters > 0 && (
              <span className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg animate-bounce">
                {totalActiveFilters}
              </span>
            )}
          </div>
        </button>
      </div>

      {/* Advanced Filter Drawer */}
      <AdvancedFilterDrawer
        isOpen={showFilterDrawer}
        onClose={() => setShowFilterDrawer(false)}
        selectedTopics={activeFilters.topics}
        selectedCountries={activeFilters.countries}
        selectedLevels={activeFilters.experienceLevel}
        selectedContentTypes={activeFilters.contentTypes}
        onTopicChange={handleTopicChange}
        onCountryChange={handleCountryChange}
        onLevelChange={handleLevelChange}
        onContentTypeChange={handleContentTypeChange}
        onClearAll={clearFilters}
      />

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
          from { 
            opacity: 0; 
            transform: translateY(20px) scale(0.95); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0) scale(1); 
          }
        }
        @keyframes border-rotate {
          0% {
            background: linear-gradient(0deg, #6366f1, #8b5cf6, #6366f1);
            box-shadow: 0 0 20px rgba(99, 102, 241, 0.5);
          }
          25% {
            background: linear-gradient(90deg, #6366f1, #8b5cf6, #6366f1);
            box-shadow: 0 0 20px rgba(139, 92, 246, 0.5);
          }
          50% {
            background: linear-gradient(180deg, #6366f1, #8b5cf6, #6366f1);
            box-shadow: 0 0 20px rgba(99, 102, 241, 0.5);
          }
          75% {
            background: linear-gradient(270deg, #6366f1, #8b5cf6, #6366f1);
            box-shadow: 0 0 20px rgba(139, 92, 246, 0.5);
          }
          100% {
            background: linear-gradient(360deg, #6366f1, #8b5cf6, #6366f1);
            box-shadow: 0 0 20px rgba(99, 102, 241, 0.5);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out backwards;
        }
        .animate-border-rotate {
          animation: border-rotate 3s linear infinite;
          border-radius: 1rem;
          padding: 3px;
        }
        .bg-grid-white\\/\\[0\\.05\\] {
          background-image: linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px);
        }
        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-408px * 3));
          }
        }
        .animate-scroll-left {
          animation: scroll-left 30s linear infinite;
        }
        .animate-scroll-left:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
    </>
  );
}
