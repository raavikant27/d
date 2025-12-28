import { create } from 'zustand';
import type { Creator, FilterState } from '@/types/creator';

export interface BookmarkCategory {
  id: string;
  name: string;
  color: string;
  icon: string;
  creatorIds: string[];
  createdAt: string;
}

interface CreatorStore {
  creators: Creator[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  activeFilters: FilterState;
  searchResults: Creator[];
  bookmarkedCreators: string[];
  bookmarkCategories: BookmarkCategory[];
  selectedCategory: string | null;

  // Actions
  setCreators: (creators: Creator[]) => void;
  setSearchQuery: (query: string) => void;
  setFilters: (filters: FilterState) => void;
  toggleBookmark: (creatorId: string, categoryId?: string) => void;
  clearFilters: () => void;
  fetchCreators: () => Promise<void>;
  searchCreators: (query: string) => Creator[];
  
  // Category actions
  createCategory: (name: string, color: string, icon: string) => void;
  updateCategory: (categoryId: string, updates: Partial<BookmarkCategory>) => void;
  deleteCategory: (categoryId: string) => void;
  addToCategory: (creatorId: string, categoryId: string) => void;
  removeFromCategory: (creatorId: string, categoryId: string) => void;
  setSelectedCategory: (categoryId: string | null) => void;
}

export const useCreatorStore = create<CreatorStore>((set, get) => ({
  creators: [],
  isLoading: false,
  error: null,
  searchQuery: '',
  activeFilters: {
    topics: [],
    experienceLevel: [],
    contentTypes: [],
    platforms: [],
    countries: [],
    languages: [],
    companies: [],
    priceRange: [0, 1000],
    rating: 0,
    isVerified: false,
  },
  searchResults: [],
  bookmarkedCreators: JSON.parse(localStorage.getItem('bookmarks') || '[]'),
  bookmarkCategories: JSON.parse(localStorage.getItem('bookmarkCategories') || '[]'),
  selectedCategory: null,

  setCreators: (creators) => set({ creators }),

  setSearchQuery: (query) => {
    set({ searchQuery: query });
    const results = get().searchCreators(query);
    set({ searchResults: results });
  },

  setFilters: (filters) => {
    set({ activeFilters: filters });
    const results = get().searchCreators(get().searchQuery);
    set({ searchResults: results });
  },

  toggleBookmark: (creatorId, categoryId) => {
    const bookmarks = get().bookmarkedCreators;
    const isBookmarked = bookmarks.includes(creatorId);
    
    if (isBookmarked) {
      // Remove from all categories and bookmarks
      const newBookmarks = bookmarks.filter((id) => id !== creatorId);
      const categories = get().bookmarkCategories.map(cat => ({
        ...cat,
        creatorIds: cat.creatorIds.filter(id => id !== creatorId)
      }));
      
      set({ bookmarkedCreators: newBookmarks, bookmarkCategories: categories });
      localStorage.setItem('bookmarks', JSON.stringify(newBookmarks));
      localStorage.setItem('bookmarkCategories', JSON.stringify(categories));
    } else {
      // Add to bookmarks and optionally to a category
      const newBookmarks = [...bookmarks, creatorId];
      set({ bookmarkedCreators: newBookmarks });
      localStorage.setItem('bookmarks', JSON.stringify(newBookmarks));
      
      if (categoryId) {
        get().addToCategory(creatorId, categoryId);
      }
    }
  },

  createCategory: (name, color, icon) => {
    const newCategory: BookmarkCategory = {
      id: `category_${Date.now()}`,
      name,
      color,
      icon,
      creatorIds: [],
      createdAt: new Date().toISOString(),
    };
    
    const categories = [...get().bookmarkCategories, newCategory];
    set({ bookmarkCategories: categories });
    localStorage.setItem('bookmarkCategories', JSON.stringify(categories));
  },

  updateCategory: (categoryId, updates) => {
    const categories = get().bookmarkCategories.map(cat =>
      cat.id === categoryId ? { ...cat, ...updates } : cat
    );
    set({ bookmarkCategories: categories });
    localStorage.setItem('bookmarkCategories', JSON.stringify(categories));
  },

  deleteCategory: (categoryId) => {
    const categories = get().bookmarkCategories.filter(cat => cat.id !== categoryId);
    set({ bookmarkCategories: categories, selectedCategory: null });
    localStorage.setItem('bookmarkCategories', JSON.stringify(categories));
  },

  addToCategory: (creatorId, categoryId) => {
    const categories = get().bookmarkCategories.map(cat => {
      if (cat.id === categoryId && !cat.creatorIds.includes(creatorId)) {
        return { ...cat, creatorIds: [...cat.creatorIds, creatorId] };
      }
      return cat;
    });
    set({ bookmarkCategories: categories });
    localStorage.setItem('bookmarkCategories', JSON.stringify(categories));
  },

  removeFromCategory: (creatorId, categoryId) => {
    const categories = get().bookmarkCategories.map(cat => {
      if (cat.id === categoryId) {
        return { ...cat, creatorIds: cat.creatorIds.filter(id => id !== creatorId) };
      }
      return cat;
    });
    set({ bookmarkCategories: categories });
    localStorage.setItem('bookmarkCategories', JSON.stringify(categories));
  },

  setSelectedCategory: (categoryId) => {
    set({ selectedCategory: categoryId });
  },

  clearFilters: () => {
    set({
      activeFilters: {
        topics: [],
        experienceLevel: [],
        contentTypes: [],
        platforms: [],
        countries: [],
        languages: [],
        companies: [],
        priceRange: [0, 1000],
        rating: 0,
        isVerified: false,
      },
    });
    const results = get().searchCreators(get().searchQuery);
    set({ searchResults: results });
  },

  fetchCreators: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch('/data/creators.json');
      const data = await response.json();
      set({ creators: data.creators, searchResults: data.creators, isLoading: false });
    } catch (error) {
      set({ error: 'Failed to load creators', isLoading: false });
    }
  },

  searchCreators: (query: string) => {
    const { creators, activeFilters } = get();
    
    let results = creators;

    // Text search
    if (query) {
      const lowerQuery = query.toLowerCase();
      results = results.filter(
        (creator) =>
          creator.name.toLowerCase().includes(lowerQuery) ||
          creator.headline.toLowerCase().includes(lowerQuery) ||
          creator.tags.some((tag) => tag.toLowerCase().includes(lowerQuery)) ||
          creator.topics.some((topic) => topic.name.toLowerCase().includes(lowerQuery))
      );
    }

    // Apply topic filters
    if (activeFilters.topics.length > 0) {
      results = results.filter((creator) =>
        creator.topics.some((t) => activeFilters.topics.includes(t.name))
      );
    }

    // Apply country filters
    if (activeFilters.countries.length > 0) {
      results = results.filter((creator) =>
        activeFilters.countries.includes(creator.country)
      );
    }

    // Apply experience level filters
    if (activeFilters.experienceLevel.length > 0) {
      results = results.filter((creator) =>
        creator.experienceLevel.some((level) => activeFilters.experienceLevel.includes(level))
      );
    }

    // Apply content type filters
    if (activeFilters.contentTypes.length > 0) {
      results = results.filter((creator) =>
        creator.contentTypes.some((type) => activeFilters.contentTypes.includes(type))
      );
    }

    // Apply company filters
    if (activeFilters.companies.length > 0) {
      results = results.filter((creator) =>
        creator.company && creator.company.some((comp) => activeFilters.companies.includes(comp))
      );
    }

    // Apply verification filter
    if (activeFilters.isVerified) {
      results = results.filter((creator) => creator.verification.isVerified);
    }

    // Apply rating filter
    if (activeFilters.rating > 0) {
      results = results.filter((creator) => creator.stats.averageRating >= activeFilters.rating);
    }

    return results;
  },
}));

