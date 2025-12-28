import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Bookmark, 
  Star, 
  Users, 
  Eye, 
  CheckCircle, 
  Globe, 
  Linkedin, 
  Twitter, 
  Instagram,
  MessageCircle,
  Link as LinkIcon,
  MapPin,
  Languages,
  Briefcase,
  Award,
  TrendingUp,
  Share2,
  User as UserIcon
} from 'lucide-react';
import { useCreatorStore } from '@/stores/useCreatorStore';

export function CreatorProfilePage() {
  const { slug } = useParams<{ slug: string }>();
  const { creators, fetchCreators, bookmarkedCreators, toggleBookmark } = useCreatorStore();
  
  const creator = creators.find((c) => c.slug === slug);
  const isBookmarked = creator ? bookmarkedCreators.includes(creator.id) : false;

  useEffect(() => {
    if (creators.length === 0) {
      fetchCreators();
    }
  }, [creators.length, fetchCreators]);

  if (!creator) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        <div className="container mx-auto px-4 py-12 text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-bold mb-2 text-slate-900 dark:text-slate-100">Creator not found</h2>
          <Link to="/" className="text-indigo-600 dark:text-indigo-400 hover:underline">
            Return to home
          </Link>
        </div>
      </div>
    );
  }

  // Get proficiency level color
  const getProficiencyColor = (level: string) => {
    switch (level) {
      case 'expert':
        return 'bg-gradient-to-r from-purple-500 to-pink-500 text-white';
      case 'advanced':
        return 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white';
      case 'intermediate':
        return 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white';
      default:
        return 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white';
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${creator.name} - CreatorHub`,
        text: `Check out ${creator.name} on CreatorHub`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-7xl">
        {/* Back Button */}
        <Link
          to="/search"
          className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 mb-6 sm:mb-8 transition-colors text-sm sm:text-base font-medium group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Back to search
        </Link>

        {/* Hero Section with Gradient Background */}
        <div className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 rounded-3xl shadow-2xl overflow-hidden mb-8">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-grid-white/10 bg-[length:20px_20px] opacity-50"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          
          <div className="relative p-6 sm:p-8 lg:p-12">
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start lg:items-center">
              {/* Profile Image with Glow Effect */}
              <div className="relative mx-auto lg:mx-0">
                <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-white/10 rounded-full blur-2xl"></div>
                <div className="absolute inset-0 bg-white/20 rounded-full blur-xl"></div>
                <div className="relative">
                  <img
                    src={creator.profileImage}
                    alt={creator.name}
                    className="w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 rounded-full object-cover border-4 border-white/30 shadow-2xl"
                  />
                  {creator.verification.isVerified && (
                    <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white rounded-full p-2 shadow-xl border-4 border-white">
                      <CheckCircle className="h-6 w-6" />
                    </div>
                  )}
                </div>
              </div>
              
              {/* Profile Info */}
              <div className="flex-1 text-center lg:text-left">
                <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center justify-center lg:justify-start gap-3 mb-3">
                      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white drop-shadow-lg">
                        {creator.name}
                      </h1>
                    </div>
                    <p className="text-lg sm:text-xl text-white/90 mb-4 font-medium">
                      {creator.headline}
                    </p>
                    
                    {/* Quick Stats in Hero */}
                    <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-4">
                      <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                        <Star className="h-5 w-5 text-yellow-300 fill-yellow-300" />
                        <span className="font-bold text-white">{creator.stats.averageRating}</span>
                        <span className="text-white/80 text-sm">({creator.stats.reviewCount})</span>
                      </div>
                      <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                        <Users className="h-5 w-5 text-white" />
                        <span className="font-bold text-white">{creator.stats.totalBookmarks.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                        <Eye className="h-5 w-5 text-white" />
                        <span className="font-bold text-white">{(creator.stats.totalViews / 1000000).toFixed(1)}M</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 justify-center lg:justify-end">
                    <button
                      onClick={() => toggleBookmark(creator.id)}
                      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center gap-2 shadow-lg ${
                        isBookmarked
                          ? 'bg-white text-indigo-600 hover:bg-white/90'
                          : 'bg-white/20 backdrop-blur-sm text-white border-2 border-white/30 hover:bg-white/30'
                      }`}
                    >
                      <Bookmark className={`h-5 w-5 ${isBookmarked ? 'fill-indigo-600' : ''}`} />
                      {isBookmarked ? 'Saved' : 'Save'}
                    </button>
                    <button
                      onClick={handleShare}
                      className="px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-xl font-semibold hover:bg-white/30 transition-all duration-200 flex items-center gap-2 border-2 border-white/30 shadow-lg"
                    >
                      <Share2 className="h-5 w-5" />
                      <span className="hidden sm:inline">Share</span>
                    </button>
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                  {creator.platforms.linkedin && (
                    <a
                      href={creator.platforms.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-all duration-200 border border-white/30 hover:scale-110 transform shadow-lg"
                      title="LinkedIn"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                  )}
                  {creator.platforms.youtube && (
                    <a
                      href={creator.platforms.youtube.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-all duration-200 border border-white/30 hover:scale-110 transform shadow-lg"
                      title="YouTube"
                    >
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                      </svg>
                    </a>
                  )}
                  {creator.platforms.twitter && (
                    <a
                      href={creator.platforms.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-all duration-200 border border-white/30 hover:scale-110 transform shadow-lg"
                      title="Twitter/X"
                    >
                      <Twitter className="h-5 w-5" />
                    </a>
                  )}
                  {creator.platforms.instagram && (
                    <a
                      href={creator.platforms.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-all duration-200 border border-white/30 hover:scale-110 transform shadow-lg"
                      title="Instagram"
                    >
                      <Instagram className="h-5 w-5" />
                    </a>
                  )}
                  {creator.platforms.github && (
                    <a
                      href={creator.platforms.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-all duration-200 border border-white/30 hover:scale-110 transform shadow-lg"
                      title="GitHub"
                    >
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/>
                      </svg>
                    </a>
                  )}
                  {creator.platforms.website && (
                    <a
                      href={creator.platforms.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-all duration-200 border border-white/30 hover:scale-110 transform shadow-lg"
                      title="Website"
                    >
                      <Globe className="h-5 w-5" />
                    </a>
                  )}
                  {creator.platforms.discord && (
                    <a
                      href={creator.platforms.discord}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-all duration-200 border border-white/30 hover:scale-110 transform shadow-lg"
                      title="Discord"
                    >
                      <MessageCircle className="h-5 w-5" />
                    </a>
                  )}
                  {creator.platforms.linktree && (
                    <a
                      href={creator.platforms.linktree}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-all duration-200 border border-white/30 hover:scale-110 transform shadow-lg"
                      title="Linktree"
                    >
                      <LinkIcon className="h-5 w-5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 shadow-xl text-white">
            <div className="flex items-center justify-between mb-2">
              <Star className="h-8 w-8 text-yellow-300 fill-yellow-300" />
              <TrendingUp className="h-5 w-5 opacity-80" />
            </div>
            <div className="text-3xl font-bold mb-1">{creator.stats.averageRating}</div>
            <div className="text-sm opacity-90">Average Rating</div>
            <div className="text-xs opacity-75 mt-1">{creator.stats.reviewCount} reviews</div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 shadow-xl text-white">
            <div className="flex items-center justify-between mb-2">
              <Users className="h-8 w-8" />
              <TrendingUp className="h-5 w-5 opacity-80" />
            </div>
            <div className="text-3xl font-bold mb-1">{creator.stats.totalBookmarks.toLocaleString()}</div>
            <div className="text-sm opacity-90">Total Bookmarks</div>
            <div className="text-xs opacity-75 mt-1">Saved by users</div>
          </div>
          
          <div className="bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl p-6 shadow-xl text-white">
            <div className="flex items-center justify-between mb-2">
              <Eye className="h-8 w-8" />
              <TrendingUp className="h-5 w-5 opacity-80" />
            </div>
            <div className="text-3xl font-bold mb-1">{(creator.stats.totalViews / 1000000).toFixed(1)}M</div>
            <div className="text-sm opacity-90">Total Views</div>
            <div className="text-xs opacity-75 mt-1">Across all content</div>
          </div>
          
          <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 shadow-xl text-white">
            <div className="flex items-center justify-between mb-2">
              <Award className="h-8 w-8" />
              {creator.isPremium && (
                <div className="px-2 py-1 bg-white/20 rounded-full text-xs font-semibold">PRO</div>
              )}
            </div>
            <div className="text-3xl font-bold mb-1">{creator.topics.length}</div>
            <div className="text-sm opacity-90">Topics Covered</div>
            <div className="text-xs opacity-75 mt-1">Expertise areas</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Featured Video Section */}
            {creator.featuredVideo && (
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
                    <Eye className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Featured Content</h2>
                </div>
                <div className="relative w-full rounded-xl overflow-hidden shadow-lg" style={{ paddingBottom: '56.25%' }}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${creator.featuredVideo}?autoplay=0&mute=0`}
                    title="Featured Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {/* About Section */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
                  <UserIcon className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">About</h2>
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg mb-8">{creator.bio}</p>

              {/* Topics Section */}
              <div>
                <h3 className="text-xl font-semibold mb-4 text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Award className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                  Expertise Topics
                </h3>
                <div className="flex flex-wrap gap-3">
                  {creator.topics.map((topic) => (
                    <div
                      key={topic.id}
                      className="group relative"
                    >
                      <span
                        className={`inline-block px-4 py-2 ${getProficiencyColor(topic.proficiencyLevel)} rounded-xl font-semibold text-sm shadow-lg hover:scale-105 transition-transform cursor-default`}
                      >
                        {topic.name}
                      </span>
                      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        <div className="bg-slate-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                          {topic.proficiencyLevel.charAt(0).toUpperCase() + topic.proficiencyLevel.slice(1)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Content Types Section */}
            {creator.contentTypes && creator.contentTypes.length > 0 && (
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
                    <Briefcase className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Content Types</h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  {creator.contentTypes.map((type, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 text-indigo-700 dark:text-indigo-300 rounded-xl font-semibold text-sm border border-indigo-200 dark:border-indigo-700"
                    >
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Location & Language */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 border border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-semibold mb-4 text-slate-900 dark:text-slate-100">Details</h3>
              <div className="space-y-4">
                {creator.country && (
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-100 dark:bg-slate-700 rounded-lg">
                      <MapPin className="h-5 w-5 text-slate-600 dark:text-slate-400" />
                    </div>
                    <div>
                      <div className="text-sm text-slate-500 dark:text-slate-400">Location</div>
                      <div className="font-semibold text-slate-900 dark:text-slate-100">{creator.country}</div>
                    </div>
                  </div>
                )}
                
                {creator.language && creator.language.length > 0 && (
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-slate-100 dark:bg-slate-700 rounded-lg">
                      <Languages className="h-5 w-5 text-slate-600 dark:text-slate-400" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-slate-500 dark:text-slate-400 mb-2">Languages</div>
                      <div className="flex flex-wrap gap-2">
                        {creator.language.map((lang, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-lg text-sm font-medium border border-indigo-200 dark:border-indigo-700"
                          >
                            {lang}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {creator.company && creator.company.length > 0 && (
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-slate-100 dark:bg-slate-700 rounded-lg">
                      <Briefcase className="h-5 w-5 text-slate-600 dark:text-slate-400" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-slate-500 dark:text-slate-400 mb-2">Companies</div>
                      <div className="flex flex-wrap gap-2">
                        {creator.company.map((comp, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-lg text-sm font-medium border border-emerald-200 dark:border-emerald-700"
                          >
                            {comp}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {creator.experienceLevel && creator.experienceLevel.length > 0 && (
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-slate-100 dark:bg-slate-700 rounded-lg">
                      <TrendingUp className="h-5 w-5 text-slate-600 dark:text-slate-400" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-slate-500 dark:text-slate-400 mb-2">Experience Level</div>
                      <div className="flex flex-wrap gap-2">
                        {creator.experienceLevel.map((level, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded-lg text-sm font-medium border border-amber-200 dark:border-amber-700"
                          >
                            {level.charAt(0).toUpperCase() + level.slice(1)}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Premium Badge */}
            {creator.isPremium && (
              <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl shadow-xl p-6 text-white">
                <div className="flex items-center gap-3 mb-3">
                  <Award className="h-8 w-8" />
                  <div className="font-bold text-xl">Premium Creator</div>
                </div>
                <p className="text-sm opacity-90">Verified expert with premium content and exclusive resources.</p>
              </div>
            )}

            {/* Featured Badge */}
            {creator.isFeatured && (
              <div className="bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl shadow-xl p-6 text-white">
                <div className="flex items-center gap-3 mb-3">
                  <Star className="h-8 w-8 fill-white" />
                  <div className="font-bold text-xl">Featured Creator</div>
                </div>
                <p className="text-sm opacity-90">Top-rated creator recognized for outstanding content quality.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
