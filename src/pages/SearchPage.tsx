import { useEffect, useState } from 'react';
import { Search, SlidersHorizontal, X, Home } from 'lucide-react';
import { useCreatorStore } from '@/stores/useCreatorStore';
import { CreatorCard } from '@/components/creator/CreatorCard';
import { FilterPanel } from '@/components/search/FilterPanel';
import { Link } from 'react-router-dom';

export function SearchPage() {
  const { searchResults, searchQuery, isLoading, setSearchQuery, setFilters, clearFilters, activeFilters, fetchCreators } = useCreatorStore();
  const [query, setQuery] = useState(searchQuery);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    // Only fetch creators on initial load if we don't have any
    if (searchResults.length === 0 && !searchQuery && !isLoading) {
      fetchCreators();
    }
  }, [fetchCreators]);

  const handleSearch = (value: string) => {
    setQuery(value);
    setSearchQuery(value);
  };

  const handleClearAll = () => {
    setQuery('');
    setSearchQuery('');
    clearFilters();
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

  const handleCompanyChange = (company: string) => {
    const newCompanies = activeFilters.companies.includes(company)
      ? activeFilters.companies.filter((c) => c !== company)
      : [...activeFilters.companies, company];
    
    setFilters({ ...activeFilters, companies: newCompanies });
  };

  const totalActiveFilters = activeFilters.topics.length + activeFilters.countries.length + activeFilters.experienceLevel.length + activeFilters.contentTypes.length + activeFilters.companies.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 flex flex-col">
      {/* Header Section - Fixed */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-20 shadow-sm flex-shrink-0">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          {/* Top Bar with Count and Back to Home */}
          <div className="flex justify-between sm:justify-end items-center gap-2 sm:gap-3 mb-3">
            {/* Results Count - Hidden on mobile, shown in dedicated section below */}
            <div className="hidden sm:flex px-3 sm:px-4 py-2 bg-slate-50 dark:bg-slate-700 rounded-xl border border-slate-200 dark:border-slate-600">
              <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">
                {isLoading ? (
                  'Loading...'
                ) : (
                  <>
                    <span className="text-lg font-bold text-slate-900 dark:text-slate-100">{searchResults.length}</span> creator{searchResults.length !== 1 ? 's' : ''}
                  </>
                )}
              </p>
            </div>

            {/* Back to Home Button - Mobile Responsive */}
            <Link
              to="/"
              className="px-3 sm:px-4 py-2 bg-indigo-600 text-white rounded-xl flex items-center gap-2 hover:bg-indigo-700 transition-colors shadow-sm font-medium text-sm"
            >
              <Home className="h-4 w-4" />
              <span className="hidden sm:inline">Back to Home</span>
              <span className="sm:hidden">Home</span>
            </Link>
          </div>

          {/* Search Bar with Filter Button */}
          <div className="flex gap-3 items-center">
            <div className="relative flex-1 max-w-2xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 dark:text-slate-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search for topics, creators, technologies..."
                className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm hover:border-slate-300 dark:hover:border-slate-600 transition-all text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-800 placeholder:text-slate-400 dark:placeholder:text-slate-500"
              />
            </div>

            {/* Clear All Filters Button */}
            {totalActiveFilters > 0 && (
              <button
                onClick={handleClearAll}
                className="hidden md:flex px-4 py-3 text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-semibold items-center gap-1 transition-colors hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-xl"
              >
                <X className="h-4 w-4" />
                Clear all
              </button>
            )}
            
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="lg:hidden relative px-4 py-3 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700 hover:border-slate-300 dark:hover:border-slate-600 transition-all shadow-sm"
            >
              <SlidersHorizontal className="h-5 w-5 text-slate-700 dark:text-slate-300" />
              <span className="font-semibold text-slate-700 dark:text-slate-300">Filters</span>
              {totalActiveFilters > 0 && (
                <span className="absolute -top-2 -right-2 w-6 h-6 bg-indigo-600 text-white rounded-full text-xs flex items-center justify-center font-bold">
                  {totalActiveFilters}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Results Count */}
          <div className="md:hidden mt-3 flex items-center justify-between">
            <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">
              {isLoading ? (
                'Loading...'
              ) : (
                <>
                  <span className="text-lg font-bold text-slate-900 dark:text-slate-100">{searchResults.length}</span> creator{searchResults.length !== 1 ? 's' : ''}
                </>
              )}
            </p>
            
            {totalActiveFilters > 0 && (
              <button
                onClick={clearFilters}
                className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-semibold flex items-center gap-1 transition-colors"
              >
                <X className="h-4 w-4" />
                Clear all
              </button>
            )}
          </div>

          {/* Active Filter Pills */}
          {totalActiveFilters > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {activeFilters.topics.map((topic) => (
                <span key={topic} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-lg text-sm font-medium border border-indigo-200 dark:border-indigo-700">
                  {topic}
                  <button onClick={() => handleTopicChange(topic)} className="hover:text-indigo-900 dark:hover:text-indigo-200">
                    <X className="h-3.5 w-3.5" />
                  </button>
                </span>
              ))}
              {activeFilters.countries.map((country) => (
                <span key={country} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-lg text-sm font-medium border border-emerald-200 dark:border-emerald-700">
                  {country}
                  <button onClick={() => handleCountryChange(country)} className="hover:text-emerald-900 dark:hover:text-emerald-200">
                    <X className="h-3.5 w-3.5" />
                  </button>
                </span>
              ))}
              {activeFilters.experienceLevel.map((level) => (
                <span key={level} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-lg text-sm font-medium border border-purple-200 dark:border-purple-700 capitalize">
                  {level}
                  <button onClick={() => handleLevelChange(level)} className="hover:text-purple-900 dark:hover:text-purple-200">
                    <X className="h-3.5 w-3.5" />
                  </button>
                </span>
              ))}
              {activeFilters.contentTypes.map((type) => (
                <span key={type} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded-lg text-sm font-medium border border-amber-200 dark:border-amber-700 capitalize">
                  {type}
                  <button onClick={() => handleContentTypeChange(type)} className="hover:text-amber-900 dark:hover:text-amber-200">
                    <X className="h-3.5 w-3.5" />
                  </button>
                </span>
              ))}
              {activeFilters.companies.map((company) => (
                <span key={company} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg text-sm font-medium border border-blue-200 dark:border-blue-700">
                  {company}
                  <button onClick={() => handleCompanyChange(company)} className="hover:text-blue-900 dark:hover:text-blue-200">
                    <X className="h-3.5 w-3.5" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Content - Fixed Height with Scroll */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar - Fixed, Scrollable */}
        <aside className="hidden lg:block w-80 flex-shrink-0 border-r border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 overflow-y-auto">
          <div className="p-6">
            <FilterPanel
              selectedTopics={activeFilters.topics}
              selectedCountries={activeFilters.countries}
              selectedLevels={activeFilters.experienceLevel}
              selectedContentTypes={activeFilters.contentTypes}
              selectedCompanies={activeFilters.companies}
              onTopicChange={handleTopicChange}
              onCountryChange={handleCountryChange}
              onLevelChange={handleLevelChange}
              onContentTypeChange={handleContentTypeChange}
              onCompanyChange={handleCompanyChange}
              onClearAll={clearFilters}
            />
          </div>
        </aside>

        {/* Mobile Filters Overlay */}
        {showMobileFilters && (
          <div className="lg:hidden fixed inset-0 z-50 bg-black/50 animate-fadeIn" onClick={() => setShowMobileFilters(false)}>
            <div className="absolute left-0 top-0 bottom-0 w-full max-w-sm bg-white dark:bg-slate-800 overflow-y-auto animate-slideInRight" onClick={(e) => e.stopPropagation()}>
              <div className="p-4 sm:p-6">
                <div className="flex items-center justify-between mb-6 sticky top-0 bg-white dark:bg-slate-800 pb-4 border-b border-slate-200 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Filters</h3>
                  <button 
                    onClick={() => setShowMobileFilters(false)} 
                    className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                    aria-label="Close filters"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <FilterPanel
                  selectedTopics={activeFilters.topics}
                  selectedCountries={activeFilters.countries}
                  selectedLevels={activeFilters.experienceLevel}
                  selectedContentTypes={activeFilters.contentTypes}
                  selectedCompanies={activeFilters.companies}
                  onTopicChange={handleTopicChange}
                  onCountryChange={handleCountryChange}
                  onLevelChange={handleLevelChange}
                  onContentTypeChange={handleContentTypeChange}
                  onCompanyChange={handleCompanyChange}
                  onClearAll={clearFilters}
                />
              </div>
            </div>
          </div>
        )}

        {/* Results Grid - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 sm:p-6 lg:p-8">
            {isLoading ? (
              <div className="text-center py-12 sm:py-20">
                <div className="inline-block h-12 w-12 sm:h-16 sm:w-16 animate-spin rounded-full border-4 border-solid border-indigo-600 dark:border-indigo-400 border-r-transparent mb-4"></div>
                <div className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-medium">Loading amazing creators...</div>
              </div>
            ) : searchResults.length === 0 ? (
              <div className="text-center py-12 sm:py-20 bg-white dark:bg-slate-800 rounded-2xl border-2 border-slate-200 dark:border-slate-700 shadow-sm mx-2 sm:mx-0">
                <div className="text-6xl sm:text-8xl mb-4 sm:mb-6">🔍</div>
                <h3 className="text-2xl sm:text-3xl font-bold mb-3 text-slate-900 dark:text-slate-100 px-4">No creators found</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6 sm:mb-8 text-base sm:text-lg max-w-md mx-auto px-4">
                  Try adjusting your search terms or filters to discover more creators
                </p>
                <button
                  onClick={handleClearAll}
                  className="px-6 sm:px-8 py-2.5 sm:py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all font-semibold shadow-lg hover:shadow-xl hover:scale-105"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-6">
                {searchResults.map((creator) => (
                  <CreatorCard key={creator.id} creator={creator} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
