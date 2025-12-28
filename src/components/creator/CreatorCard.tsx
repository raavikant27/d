import { Link } from 'react-router-dom';
import { Star, Users, Eye, Bookmark, CheckCircle, FolderPlus } from 'lucide-react';
import type { Creator } from '@/types/creator';
import { useCreatorStore } from '@/stores/useCreatorStore';
import { CategorySelector } from '@/components/bookmarks/CategorySelector';
import { UnbookmarkConfirmModal } from '@/components/bookmarks/UnbookmarkConfirmModal';
import { showToast } from '@/components/common/Toast';
import { useState, useRef, useEffect } from 'react';

interface CreatorCardProps {
  creator: Creator;
}

export function CreatorCard({ creator }: CreatorCardProps) {
  const { bookmarkedCreators, bookmarkCategories, toggleBookmark } = useCreatorStore();
  const isBookmarked = bookmarkedCreators.includes(creator.id);
  const [showCategorySelector, setShowCategorySelector] = useState(false);
  const [showUnbookmarkModal, setShowUnbookmarkModal] = useState(false);
  const [justBookmarked, setJustBookmarked] = useState(false);
  const [pendingCategoryOpen, setPendingCategoryOpen] = useState(false);
  const categoryButtonRef = useRef<HTMLButtonElement>(null);

  // Open category selector after button is rendered
  useEffect(() => {
    if (pendingCategoryOpen && categoryButtonRef.current) {
      setShowCategorySelector(true);
      setPendingCategoryOpen(false);
    }
  }, [pendingCategoryOpen]);

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isBookmarked) {
      // Check if creator is in any categories
      const categoriesWithCreator = bookmarkCategories.filter(cat => 
        cat.creatorIds.includes(creator.id)
      );

      if (categoriesWithCreator.length > 0) {
        // Show modal instantly
        setShowUnbookmarkModal(true);
      } else {
        // No categories, just remove bookmark
        toggleBookmark(creator.id);
        setJustBookmarked(false);
        showToast(`${creator.name} has been removed from bookmarks`, 'success');
      }
    } else {
      // If not bookmarked, add bookmark and show category selector
      toggleBookmark(creator.id);
      setJustBookmarked(true);
      showToast(`${creator.name} has been added to bookmarks`, 'success');
      
      // Set flag to open category selector once button renders
      setPendingCategoryOpen(true);
    }
  };

  const handleConfirmUnbookmark = () => {
    toggleBookmark(creator.id);
    setShowUnbookmarkModal(false);
    
    // Show success toast
    showToast(`${creator.name} has been removed from bookmarks`, 'success');
  };

  const getCategoriesWithCreator = () => {
    return bookmarkCategories.filter(cat => cat.creatorIds.includes(creator.id));
  };

  const handleCategorySelectorClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // First ensure the creator is bookmarked
    if (!isBookmarked && !justBookmarked) {
      toggleBookmark(creator.id);
      setJustBookmarked(true);
      showToast(`${creator.name} has been added to bookmarks`, 'success');
      setPendingCategoryOpen(true);
    } else {
      setShowCategorySelector(!showCategorySelector);
    }
  };

  const handleCategoryButtonHover = () => {
    // Open category selector on hover
    if (isBookmarked || justBookmarked) {
      setShowCategorySelector(true);
    }
  };

  return (
    <>
    <Link 
      to={`/creator/${creator.slug}`}
      className="group relative flex flex-col h-full min-h-[380px] max-h-[380px] p-5 border-2 border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 hover:shadow-xl hover:border-indigo-300 dark:hover:border-indigo-600 transition-all duration-300 hover:-translate-y-1"
    >
      {/* Verification Badge - Fixed Position */}
      {creator.verification.isVerified && (
        <div className="absolute top-3 right-3 bg-emerald-500 text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1 font-semibold shadow-md z-10">
          <CheckCircle className="h-3 w-3" />
          Verified
        </div>
      )}

      {/* Profile Section - Fixed Height */}
      <div className="flex flex-col items-center mb-4">
        <div className="relative mb-3">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full blur-md opacity-20 group-hover:opacity-40 transition-opacity"></div>
          <img
            src={creator.profileImage}
            alt={creator.name}
            className="relative w-20 h-20 rounded-full object-cover border-3 border-white shadow-md"
          />
        </div>
        <h3 className="font-bold text-lg text-center group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors text-slate-900 dark:text-slate-100 mb-2 line-clamp-1 w-full px-2">
          {creator.name}
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-400 text-center line-clamp-2 leading-relaxed h-9 w-full px-2">
          {creator.headline}
        </p>
      </div>

      {/* Topic Tags - Fixed Height */}
      <div className="flex flex-wrap gap-1.5 justify-center mb-4 min-h-[28px]">
        {creator.topics.slice(0, 2).map((topic) => (
          <span
            key={topic.id}
            className="text-xs bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-2.5 py-1 rounded-full font-medium border border-indigo-200 dark:border-indigo-700 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors"
          >
            {topic.name}
          </span>
        ))}
        {creator.topics.length > 2 && (
          <span className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 px-2.5 py-1 rounded-full font-medium border border-slate-200 dark:border-slate-600">
            +{creator.topics.length - 2}
          </span>
        )}
      </div>

      {/* Stats Bar - Fixed Height & Spacing */}
      <div className="grid grid-cols-3 gap-2 text-center mb-4 py-3 border-y border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 rounded-lg">
        <div className="flex flex-col items-center justify-center">
          <div className="flex items-center gap-1 mb-0.5">
            <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
            <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">{creator.stats.averageRating}</span>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Rating</span>
        </div>
        <div className="flex flex-col items-center justify-center border-x border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-1 mb-0.5">
            <Users className="h-3.5 w-3.5 text-indigo-500" />
            <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">{(creator.stats.totalBookmarks / 1000).toFixed(1)}K</span>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Followers</span>
        </div>
        <div className="flex flex-col items-center justify-center">
          <div className="flex items-center gap-1 mb-0.5">
            <Eye className="h-3.5 w-3.5 text-purple-500" />
            <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">{(creator.stats.totalViews / 1000000).toFixed(1)}M</span>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Views</span>
        </div>
      </div>

      {/* Actions - Fixed at Bottom */}
      <div className="mt-auto flex gap-2">
        <div className="flex-1 text-center px-3 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all font-semibold text-sm shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95">
          View Profile
        </div>
        
        <div className="relative flex gap-2">
          <button
            onClick={handleBookmarkClick}
            className={`px-3 py-2.5 rounded-lg border-2 transition-all shadow-sm hover:shadow-md transform hover:scale-105 active:scale-95 ${
              isBookmarked
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-indigo-600'
                : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-600 hover:border-indigo-600 dark:hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30'
            }`}
            title={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
          >
            <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-white' : ''}`} />
          </button>

          {/* Category Selector Button - Show if bookmarked OR just bookmarked OR selector is open */}
          {(isBookmarked || justBookmarked || showCategorySelector) && (
            <>
              <button
                ref={categoryButtonRef}
                onClick={handleCategorySelectorClick}
                onMouseEnter={handleCategoryButtonHover}
                className="px-3 py-2.5 rounded-lg border-2 bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 border-indigo-300 dark:border-indigo-600 hover:border-indigo-600 dark:hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-all shadow-sm hover:shadow-md transform hover:scale-105 active:scale-95"
                title="Add to category"
              >
                <FolderPlus className="h-4 w-4" />
              </button>

              <CategorySelector
                creatorId={creator.id}
                isOpen={showCategorySelector}
                onClose={() => setShowCategorySelector(false)}
                buttonRef={categoryButtonRef.current}
              />
            </>
          )}
        </div>
      </div>
    </Link>
    
    {/* Unbookmark Confirmation Modal - Outside Link, uses Portal */}
    <UnbookmarkConfirmModal
      isOpen={showUnbookmarkModal}
      creatorName={creator.name}
      categories={getCategoriesWithCreator()}
      onConfirm={handleConfirmUnbookmark}
      onCancel={() => setShowUnbookmarkModal(false)}
    />
    </>
  );
}
