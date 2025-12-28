import { useRef, useEffect } from 'react';
import { Check } from 'lucide-react';
import { useCreatorStore, type BookmarkCategory } from '@/stores/useCreatorStore';

interface CategorySelectorProps {
  creatorId: string;
  isOpen: boolean;
  onClose: () => void;
  buttonRef: HTMLButtonElement | null;
}

export function CategorySelector({ creatorId, isOpen, onClose, buttonRef }: CategorySelectorProps) {
  const { bookmarkCategories, addToCategory, removeFromCategory } = useCreatorStore();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        buttonRef &&
        !buttonRef.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose, buttonRef]);

  if (!isOpen) return null;

  const isInCategory = (category: BookmarkCategory) => {
    return category.creatorIds.includes(creatorId);
  };

  const handleToggleCategory = (categoryId: string) => {
    const category = bookmarkCategories.find(cat => cat.id === categoryId);
    if (!category) return;

    if (isInCategory(category)) {
      removeFromCategory(creatorId, categoryId);
    } else {
      addToCategory(creatorId, categoryId);
    }
  };

  return (
    <div
      ref={dropdownRef}
      className="absolute bottom-full right-0 mb-2 w-64 bg-white rounded-lg shadow-xl border border-slate-200 z-50 py-2"
    >
      <div className="px-3 py-2 border-b border-slate-200">
        <p className="text-xs font-semibold text-slate-500 uppercase">Add to Category</p>
      </div>

      <div className="max-h-64 overflow-y-auto py-1">
        {bookmarkCategories.length === 0 ? (
          <div className="px-3 py-4 text-center text-sm text-slate-500">
            No categories yet. Create one!
          </div>
        ) : (
          bookmarkCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleToggleCategory(category.id)}
              className="w-full px-3 py-2 flex items-center gap-3 hover:bg-slate-50 transition-colors text-left"
            >
              <div className={`w-8 h-8 rounded-lg ${category.color} flex items-center justify-center text-lg flex-shrink-0`}>
                {category.icon}
              </div>
              <span className="flex-1 font-medium text-slate-900 text-sm truncate">
                {category.name}
              </span>
              {isInCategory(category) && (
                <Check className="h-4 w-4 text-indigo-600 flex-shrink-0" />
              )}
            </button>
          ))
        )}
      </div>

      <div className="border-t border-slate-200 mt-1 pt-1 px-3 py-2">
        <p className="text-xs text-center text-slate-400">
          Manage categories in Bookmarks page
        </p>
      </div>
    </div>
  );
}

