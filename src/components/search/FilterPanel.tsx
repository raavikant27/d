import { useState } from 'react';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';

interface FilterPanelProps {
  selectedTopics: string[];
  selectedCountries: string[];
  selectedLevels: string[];
  selectedContentTypes: string[];
  selectedCompanies: string[];
  onTopicChange: (topic: string) => void;
  onCountryChange: (country: string) => void;
  onLevelChange: (level: string) => void;
  onContentTypeChange: (type: string) => void;
  onCompanyChange: (company: string) => void;
  onClearAll: () => void;
}

const TOPICS = [
  { id: 'dsa', name: 'Data Structures & Algorithms' },
  { id: 'system-design', name: 'System Design' },
  { id: 'web-dev', name: 'Web Development' },
  { id: 'javascript', name: 'JavaScript' },
  { id: 'react', name: 'React' },
  { id: 'firebase', name: 'Firebase' },
  { id: 'distributed-systems', name: 'Distributed Systems' },
  { id: 'leetcode', name: 'LeetCode Problems' },
  { id: 'competitive', name: 'Competitive Programming' },
  { id: 'interview', name: 'Interview Preparation' },
];

const COUNTRIES = [
  { name: 'India', code: 'IN' },
  { name: 'United States', code: 'US' },
  { name: 'United Kingdom', code: 'GB' },
  { name: 'Canada', code: 'CA' },
];

const LEVELS = [
  { id: 'beginner', name: 'Beginner', desc: 'Just starting out' },
  { id: 'intermediate', name: 'Intermediate', desc: 'Some experience' },
  { id: 'advanced', name: 'Advanced', desc: 'Expert level' },
];

const CONTENT_TYPES = [
  { id: 'video', name: 'Video' },
  { id: 'article', name: 'Article' },
  { id: 'course', name: 'Course' },
  { id: 'tutorial', name: 'Tutorial' },
];

const COMPANIES = [
  { id: 'google', name: 'Google' },
  { id: 'microsoft', name: 'Microsoft' },
  { id: 'amazon', name: 'Amazon' },
  { id: 'meta', name: 'Meta' },
  { id: 'apple', name: 'Apple' },
  { id: 'netflix', name: 'Netflix' },
  { id: 'uber', name: 'Uber' },
  { id: 'media-net', name: 'Media.net' },
];

export function FilterPanel({
  selectedTopics,
  selectedCountries,
  selectedLevels,
  selectedContentTypes,
  selectedCompanies,
  onTopicChange,
  onCountryChange,
  onLevelChange,
  onContentTypeChange,
  onCompanyChange,
  onClearAll,
}: FilterPanelProps) {
  const [expandedSections, setExpandedSections] = useState({
    topics: true,
    countries: true,
    levels: true,
    contentTypes: true,
    companies: true,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const hasActiveFilters =
    selectedTopics.length > 0 ||
    selectedCountries.length > 0 ||
    selectedLevels.length > 0 ||
    selectedContentTypes.length > 0 ||
    selectedCompanies.length > 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-lg -mx-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">
            Filters
          </h3>
          {hasActiveFilters && (
            <button
              onClick={onClearAll}
              className="text-sm bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg font-semibold transition-all"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* Topics */}
      <div>
        <button
          onClick={() => toggleSection('topics')}
          className="w-full flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg transition-colors group"
        >
          <h4 className="font-bold text-slate-900 flex items-center gap-2 text-base">
            Topics
            {selectedTopics.length > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-full">
                {selectedTopics.length}
              </span>
            )}
          </h4>
          {expandedSections.topics ? (
            <ChevronUp className="h-5 w-5 text-slate-600 group-hover:text-indigo-600 transition-colors" />
          ) : (
            <ChevronDown className="h-5 w-5 text-slate-600 group-hover:text-indigo-600 transition-colors" />
          )}
        </button>
        
        {expandedSections.topics && (
          <div className="mt-3 space-y-2 animate-slide-down">
            {TOPICS.map((topic) => (
              <button
                key={topic.id}
                onClick={() => onTopicChange(topic.name)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all text-left ${
                  selectedTopics.includes(topic.name)
                    ? 'bg-indigo-50 border-2 border-indigo-500 shadow-sm'
                    : 'bg-slate-50 border-2 border-transparent hover:border-slate-300 hover:shadow-sm'
                }`}
              >
                <span className={`flex-1 text-sm font-medium ${
                  selectedTopics.includes(topic.name) ? 'text-indigo-900' : 'text-slate-700'
                }`}>
                  {topic.name}
                </span>
                {selectedTopics.includes(topic.name) && (
                  <div className="w-5 h-5 bg-indigo-600 rounded-full flex items-center justify-center">
                    <Check className="h-3 w-3 text-white stroke-[3]" />
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="border-t-2 border-slate-200"></div>

      {/* Countries */}
      <div>
        <button
          onClick={() => toggleSection('countries')}
          className="w-full flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg transition-colors group"
        >
          <h4 className="font-bold text-slate-900 flex items-center gap-2 text-base">
            Country
            {selectedCountries.length > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full">
                {selectedCountries.length}
              </span>
            )}
          </h4>
          {expandedSections.countries ? (
            <ChevronUp className="h-5 w-5 text-slate-600 group-hover:text-emerald-600 transition-colors" />
          ) : (
            <ChevronDown className="h-5 w-5 text-slate-600 group-hover:text-emerald-600 transition-colors" />
          )}
        </button>

        {expandedSections.countries && (
          <div className="mt-3 space-y-2 animate-slide-down">
            {COUNTRIES.map((country) => (
              <button
                key={country.name}
                onClick={() => onCountryChange(country.name)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all text-left ${
                  selectedCountries.includes(country.name)
                    ? 'bg-emerald-50 border-2 border-emerald-500 shadow-sm'
                    : 'bg-slate-50 border-2 border-transparent hover:border-slate-300 hover:shadow-sm'
                }`}
              >
                <span className={`flex-1 text-sm font-medium ${
                  selectedCountries.includes(country.name) ? 'text-emerald-900' : 'text-slate-700'
                }`}>
                  {country.name}
                </span>
                {selectedCountries.includes(country.name) && (
                  <div className="w-5 h-5 bg-emerald-600 rounded-full flex items-center justify-center">
                    <Check className="h-3 w-3 text-white stroke-[3]" />
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="border-t-2 border-slate-200"></div>

      {/* Experience Level */}
      <div>
        <button
          onClick={() => toggleSection('levels')}
          className="w-full flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg transition-colors group"
        >
          <h4 className="font-bold text-slate-900 flex items-center gap-2 text-base">
            Experience Level
            {selectedLevels.length > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-purple-100 text-purple-700 text-xs font-bold rounded-full">
                {selectedLevels.length}
              </span>
            )}
          </h4>
          {expandedSections.levels ? (
            <ChevronUp className="h-5 w-5 text-slate-600 group-hover:text-purple-600 transition-colors" />
          ) : (
            <ChevronDown className="h-5 w-5 text-slate-600 group-hover:text-purple-600 transition-colors" />
          )}
        </button>

        {expandedSections.levels && (
          <div className="mt-3 space-y-2 animate-slide-down">
            {LEVELS.map((level) => (
              <button
                key={level.id}
                onClick={() => onLevelChange(level.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all text-left ${
                  selectedLevels.includes(level.id)
                    ? 'bg-purple-50 border-2 border-purple-500 shadow-sm'
                    : 'bg-slate-50 border-2 border-transparent hover:border-slate-300 hover:shadow-sm'
                }`}
              >
                <div className="flex-1">
                  <div className={`text-sm font-semibold ${
                    selectedLevels.includes(level.id) ? 'text-purple-900' : 'text-slate-900'
                  }`}>
                    {level.name}
                  </div>
                  <div className={`text-xs ${
                    selectedLevels.includes(level.id) ? 'text-purple-700' : 'text-slate-600'
                  }`}>
                    {level.desc}
                  </div>
                </div>
                {selectedLevels.includes(level.id) && (
                  <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center">
                    <Check className="h-3 w-3 text-white stroke-[3]" />
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="border-t-2 border-slate-200"></div>

      {/* Content Type */}
      <div>
        <button
          onClick={() => toggleSection('contentTypes')}
          className="w-full flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg transition-colors group"
        >
          <h4 className="font-bold text-slate-900 flex items-center gap-2 text-base">
            Content Type
            {selectedContentTypes.length > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-bold rounded-full">
                {selectedContentTypes.length}
              </span>
            )}
          </h4>
          {expandedSections.contentTypes ? (
            <ChevronUp className="h-5 w-5 text-slate-600 group-hover:text-amber-600 transition-colors" />
          ) : (
            <ChevronDown className="h-5 w-5 text-slate-600 group-hover:text-amber-600 transition-colors" />
          )}
        </button>

        {expandedSections.contentTypes && (
          <div className="mt-3 space-y-2 animate-slide-down">
            {CONTENT_TYPES.map((type) => (
              <button
                key={type.id}
                onClick={() => onContentTypeChange(type.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all text-left ${
                  selectedContentTypes.includes(type.id)
                    ? 'bg-amber-50 border-2 border-amber-500 shadow-sm'
                    : 'bg-slate-50 border-2 border-transparent hover:border-slate-300 hover:shadow-sm'
                }`}
              >
                <span className={`flex-1 text-sm font-medium ${
                  selectedContentTypes.includes(type.id) ? 'text-amber-900' : 'text-slate-700'
                }`}>
                  {type.name}
                </span>
                {selectedContentTypes.includes(type.id) && (
                  <div className="w-5 h-5 bg-amber-600 rounded-full flex items-center justify-center">
                    <Check className="h-3 w-3 text-white stroke-[3]" />
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Companies */}
      <div>
        <button
          onClick={() => toggleSection('companies')}
          className="w-full flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg transition-colors group"
        >
          <h4 className="font-bold text-slate-900 flex items-center gap-2 text-base">
            Company
            {selectedCompanies.length > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                {selectedCompanies.length}
              </span>
            )}
          </h4>
          {expandedSections.companies ? (
            <ChevronUp className="h-5 w-5 text-slate-600 group-hover:text-blue-600 transition-colors" />
          ) : (
            <ChevronDown className="h-5 w-5 text-slate-600 group-hover:text-blue-600 transition-colors" />
          )}
        </button>

        {expandedSections.companies && (
          <div className="mt-3 space-y-2 animate-slide-down">
            {COMPANIES.map((company) => (
              <button
                key={company.id}
                onClick={() => onCompanyChange(company.name)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all text-left ${
                  selectedCompanies.includes(company.name)
                    ? 'bg-blue-50 border-2 border-blue-500 shadow-sm'
                    : 'bg-slate-50 border-2 border-transparent hover:border-slate-300 hover:shadow-sm'
                }`}
              >
                <span className={`flex-1 text-sm font-medium ${
                  selectedCompanies.includes(company.name) ? 'text-blue-900' : 'text-slate-700'
                }`}>
                  {company.name}
                </span>
                {selectedCompanies.includes(company.name) && (
                  <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                    <Check className="h-3 w-3 text-white stroke-[3]" />
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
