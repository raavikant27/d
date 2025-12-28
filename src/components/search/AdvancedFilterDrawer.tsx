import { useState } from 'react';
import { X, SlidersHorizontal, Check, Sparkles } from 'lucide-react';

interface AdvancedFilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTopics: string[];
  selectedCountries: string[];
  selectedLevels: string[];
  selectedContentTypes: string[];
  onTopicChange: (topic: string) => void;
  onCountryChange: (country: string) => void;
  onLevelChange: (level: string) => void;
  onContentTypeChange: (type: string) => void;
  onClearAll: () => void;
}

const TOPICS = [
  { id: 'dsa', name: 'Data Structures & Algorithms', color: 'from-indigo-500 to-purple-500' },
  { id: 'system-design', name: 'System Design', color: 'from-blue-500 to-cyan-500' },
  { id: 'web-dev', name: 'Web Development', color: 'from-green-500 to-emerald-500' },
  { id: 'javascript', name: 'JavaScript', color: 'from-yellow-500 to-amber-500' },
  { id: 'react', name: 'React', color: 'from-cyan-500 to-blue-500' },
  { id: 'firebase', name: 'Firebase', color: 'from-orange-500 to-red-500' },
];

const COUNTRIES = [
  { id: 'india', name: 'India' },
  { id: 'usa', name: 'United States' },
  { id: 'uk', name: 'United Kingdom' },
  { id: 'canada', name: 'Canada' },
];

const LEVELS = [
  { id: 'beginner', name: 'Beginner', desc: 'New to the topic', color: 'from-green-500 to-emerald-500' },
  { id: 'intermediate', name: 'Intermediate', desc: 'Some experience', color: 'from-blue-500 to-indigo-500' },
  { id: 'advanced', name: 'Advanced', desc: 'Expert level', color: 'from-purple-500 to-pink-500' },
];

const CONTENT_TYPES = [
  { id: 'video', name: 'Video', color: 'from-red-500 to-pink-500' },
  { id: 'article', name: 'Article', color: 'from-blue-500 to-cyan-500' },
  { id: 'course', name: 'Course', color: 'from-purple-500 to-indigo-500' },
  { id: 'tutorial', name: 'Tutorial', color: 'from-green-500 to-teal-500' },
];

export function AdvancedFilterDrawer({
  isOpen,
  onClose,
  selectedTopics,
  selectedCountries,
  selectedLevels,
  selectedContentTypes,
  onTopicChange,
  onCountryChange,
  onLevelChange,
  onContentTypeChange,
  onClearAll,
}: AdvancedFilterDrawerProps) {
  const [activeTab, setActiveTab] = useState<'topics' | 'location' | 'level' | 'content'>('topics');

  const totalFilters = selectedTopics.length + selectedCountries.length + selectedLevels.length + selectedContentTypes.length;

  if (!isOpen) return null;

  return (
    <>
      {/* Minimal Transparent Overlay - Users can see the page */}
      <div 
        className="fixed inset-0 bg-black/10 backdrop-blur-[2px] z-40 animate-fade-in"
        onClick={onClose}
      />

      {/* Drawer - Modern Glass Morphism Style */}
      <div className="fixed inset-y-0 right-0 w-full md:w-[450px] bg-white/95 backdrop-blur-xl shadow-2xl z-50 flex flex-col animate-slide-in-right border-l-4 border-slate-900">
        {/* Header - Black Design */}
        <div className="relative px-6 py-6 bg-slate-900 text-white overflow-hidden">
          {/* Animated background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')]"></div>
          </div>
          
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-white/20 backdrop-blur-sm rounded-xl">
                <SlidersHorizontal className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  Smart Filters
                  <Sparkles className="h-5 w-5 animate-pulse" />
                </h2>
                {totalFilters > 0 && (
                  <p className="text-sm text-white/90 mt-0.5 font-medium">
                    {totalFilters} active • Live results
                  </p>
                )}
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 bg-white/20 hover:bg-white/30 rounded-xl transition-all hover:rotate-90 duration-300"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Tabs - Modern Pill Style */}
        <div className="flex gap-2 p-4 bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200">
          {[
            { id: 'topics', label: 'Topics', count: selectedTopics.length },
            { id: 'location', label: 'Location', count: selectedCountries.length },
            { id: 'level', label: 'Level', count: selectedLevels.length },
            { id: 'content', label: 'Type', count: selectedContentTypes.length },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`relative flex-1 px-3 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-slate-900 text-white shadow-lg scale-105'
                  : 'bg-white text-slate-600 hover:text-slate-900 hover:shadow-md'
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className={`absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs flex items-center justify-center font-bold ${
                  activeTab === tab.id ? 'bg-white text-slate-900' : 'bg-slate-900 text-white'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Content - Scrollable with Better Spacing */}
        <div className="flex-1 overflow-y-auto p-5 bg-gradient-to-b from-white to-slate-50">
          {/* Topics Tab */}
          {activeTab === 'topics' && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 mb-4 text-sm text-slate-600 bg-blue-50 px-4 py-2 rounded-lg border border-blue-200">
                <span className="font-medium">Select topics to see creators instantly</span>
              </div>
              {TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => onTopicChange(topic.name)}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left group relative overflow-hidden ${
                    selectedTopics.includes(topic.name)
                      ? 'border-transparent bg-gradient-to-r ' + topic.color + ' text-white shadow-lg scale-[1.02]'
                      : 'border-slate-200 bg-white hover:border-indigo-300 hover:shadow-md hover:scale-[1.01]'
                  }`}
                >
                  <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-3">
                      <span className={`font-bold ${selectedTopics.includes(topic.name) ? 'text-white' : 'text-slate-900'}`}>
                        {topic.name}
                      </span>
                    </div>
                    {selectedTopics.includes(topic.name) && (
                      <div className="w-7 h-7 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center animate-bounce-slow">
                        <Check className="h-5 w-5 text-white stroke-[3]" />
                      </div>
                    )}
                  </div>
                  {selectedTopics.includes(topic.name) && (
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 animate-shimmer"></div>
                  )}
                </button>
              ))}
            </div>
          )}

          {/* Location Tab */}
          {activeTab === 'location' && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 mb-4 text-sm text-slate-600 bg-emerald-50 px-4 py-2 rounded-lg border border-emerald-200">
                <span className="font-medium">Filter by creator location</span>
              </div>
              {COUNTRIES.map((country) => (
                <button
                  key={country.id}
                  onClick={() => onCountryChange(country.name)}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left group ${
                    selectedCountries.includes(country.name)
                      ? 'border-transparent bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg scale-[1.02]'
                      : 'border-slate-200 bg-white hover:border-indigo-300 hover:shadow-md hover:scale-[1.01]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`font-bold ${selectedCountries.includes(country.name) ? 'text-white' : 'text-slate-900'}`}>
                        {country.name}
                      </span>
                    </div>
                    {selectedCountries.includes(country.name) && (
                      <div className="w-7 h-7 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center animate-bounce-slow">
                        <Check className="h-5 w-5 text-white stroke-[3]" />
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Level Tab */}
          {activeTab === 'level' && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 mb-4 text-sm text-slate-600 bg-purple-50 px-4 py-2 rounded-lg border border-purple-200">
                <span className="font-medium">Choose your expertise level</span>
              </div>
              {LEVELS.map((level) => (
                <button
                  key={level.id}
                  onClick={() => onLevelChange(level.id)}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left group ${
                    selectedLevels.includes(level.id)
                      ? 'border-transparent bg-gradient-to-r ' + level.color + ' text-white shadow-lg scale-[1.02]'
                      : 'border-slate-200 bg-white hover:border-indigo-300 hover:shadow-md hover:scale-[1.01]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div>
                        <div className={`font-bold ${selectedLevels.includes(level.id) ? 'text-white' : 'text-slate-900'}`}>
                          {level.name}
                        </div>
                        <div className={`text-sm ${selectedLevels.includes(level.id) ? 'text-white/90' : 'text-slate-600'}`}>
                          {level.desc}
                        </div>
                      </div>
                    </div>
                    {selectedLevels.includes(level.id) && (
                      <div className="w-7 h-7 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center animate-bounce-slow">
                        <Check className="h-5 w-5 text-white stroke-[3]" />
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Content Type Tab */}
          {activeTab === 'content' && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 mb-4 text-sm text-slate-600 bg-amber-50 px-4 py-2 rounded-lg border border-amber-200">
                <span className="font-medium">Select preferred content formats</span>
              </div>
              {CONTENT_TYPES.map((type) => (
                <button
                  key={type.id}
                  onClick={() => onContentTypeChange(type.id)}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left group ${
                    selectedContentTypes.includes(type.id)
                      ? 'border-transparent bg-gradient-to-r ' + type.color + ' text-white shadow-lg scale-[1.02]'
                      : 'border-slate-200 bg-white hover:border-indigo-300 hover:shadow-md hover:scale-[1.01]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`font-bold ${selectedContentTypes.includes(type.id) ? 'text-white' : 'text-slate-900'}`}>
                        {type.name}
                      </span>
                    </div>
                    {selectedContentTypes.includes(type.id) && (
                      <div className="w-7 h-7 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center animate-bounce-slow">
                        <Check className="h-5 w-5 text-white stroke-[3]" />
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer - Action Buttons */}
        <div className="p-5 bg-gradient-to-r from-slate-50 to-slate-100 border-t-2 border-slate-200">
          <div className="flex gap-3">
            <button
              onClick={onClearAll}
              className="flex-1 px-5 py-3.5 border-2 border-slate-300 text-slate-700 font-bold rounded-xl hover:bg-white transition-all hover:shadow-md hover:scale-105 active:scale-95"
            >
              Clear All
            </button>
            <button
              onClick={onClose}
              className="flex-1 px-5 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
            >
              Done
            </button>
          </div>
          {totalFilters > 0 && (
            <p className="text-center text-xs text-slate-600 mt-3 font-medium">
              Filters applied • Results update automatically
            </p>
          )}
        </div>
      </div>
    </>
  );
}
