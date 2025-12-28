import { useEffect, useState } from 'react';
import { useCreatorStore } from '@/stores/useCreatorStore';
import { CreatorCard } from '@/components/creator/CreatorCard';
import { CategoryModal } from '@/components/bookmarks/CategoryModal';
import { DeleteConfirmModal } from '@/components/bookmarks/DeleteConfirmModal';
import { Plus, Edit2, Trash2, Folder, ChevronDown, ChevronRight } from 'lucide-react';

export function BookmarksPage() {
  const {
    creators,
    bookmarkedCreators,
    bookmarkCategories,
    selectedCategory,
    fetchCreators,
    isLoading,
    createCategory,
    updateCategory,
    deleteCategory,
    setSelectedCategory,
  } = useCreatorStore();

  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [deletingCategory, setDeletingCategory] = useState<{ id: string; name: string } | null>(null);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  useEffect(() => {
    if (creators.length === 0) {
      fetchCreators();
    }
  }, [creators.length, fetchCreators]);

  // Get filtered bookmarked creators based on selected category
  const getFilteredCreators = () => {
    const bookmarked = creators.filter((c) => bookmarkedCreators.includes(c.id));
    
    if (!selectedCategory) {
      return bookmarked;
    }

    if (selectedCategory === 'uncategorized') {
      const categorizedIds = new Set(
        bookmarkCategories.flatMap((cat) => cat.creatorIds)
      );
      return bookmarked.filter((c) => !categorizedIds.has(c.id));
    }

    const category = bookmarkCategories.find((cat) => cat.id === selectedCategory);
    if (!category) return bookmarked;

    return bookmarked.filter((c) => category.creatorIds.includes(c.id));
  };

  const filteredCreators = getFilteredCreators();

  const handleCreateCategory = (name: string, color: string, icon: string) => {
    createCategory(name, color, icon);
    setShowCategoryModal(false);
  };

  const handleEditCategory = (name: string, color: string, icon: string) => {
    if (editingCategory) {
      updateCategory(editingCategory, { name, color, icon });
      setEditingCategory(null);
    }
  };

  const handleDeleteCategory = (categoryId: string) => {
    const category = bookmarkCategories.find(cat => cat.id === categoryId);
    if (category) {
      setDeletingCategory({ id: categoryId, name: category.name });
    }
  };

  const handleConfirmDelete = () => {
    if (deletingCategory) {
      deleteCategory(deletingCategory.id);
      setDeletingCategory(null);
    }
  };

  const getUncategorizedCount = () => {
    const bookmarked = creators.filter((c) => bookmarkedCreators.includes(c.id));
    const categorizedIds = new Set(
      bookmarkCategories.flatMap((cat) => cat.creatorIds)
    );
    return bookmarked.filter((c) => !categorizedIds.has(c.id)).length;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="container mx-auto px-4 py-12 text-center">
          <div className="text-lg text-slate-700">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile Category Toggle Button - Fixed at bottom on mobile */}
      <button
        onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
        className="md:hidden fixed bottom-6 right-6 z-50 p-4 bg-indigo-600 text-white rounded-full shadow-2xl hover:bg-indigo-700 transition-colors"
        aria-label="Toggle categories"
      >
        <Folder className="h-6 w-6" />
      </button>

      <div className="flex flex-col md:flex-row">
        {/* Overlay for mobile sidebar */}
        {isMobileSidebarOpen && (
          <div
            className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40 animate-fade-in"
            onClick={() => setIsMobileSidebarOpen(false)}
          ></div>
        )}

        {/* Left Sidebar - Categories with Collapse */}
        <div className={`
          bg-white border-r border-slate-200 transition-all duration-300
          ${isSidebarCollapsed ? 'w-16' : 'w-80'} 
          md:sticky md:top-0 md:h-screen overflow-y-auto
          fixed md:relative z-50 
          ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
          md:translate-x-0
          left-0 top-0 h-full
        `}>
          <div className="p-4 md:p-6">
            {/* Header with Collapse Button */}
            <div className="flex items-center justify-between mb-6">
              {!isSidebarCollapsed && (
                <div className="flex items-center gap-3">
                  <div className="bg-slate-900 text-white px-4 py-2 rounded-lg font-bold text-lg shadow-md">
                    Categories
                  </div>
                  <button
                    onClick={() => setShowCategoryModal(true)}
                    className="p-2 bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors text-white shadow-md hover:shadow-lg transform hover:scale-105"
                    title="Create Category"
                  >
                    <Plus className="h-5 w-5" />
                  </button>
                </div>
              )}
              <button
                onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-700"
                title={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                {isSidebarCollapsed ? (
                  <ChevronRight className="h-5 w-5" />
                ) : (
                  <ChevronDown className="h-5 w-5" />
                )}
              </button>
            </div>

            {/* Collapsed View - Icons Only */}
            {isSidebarCollapsed ? (
              <div className="space-y-2">
                {/* All Bookmarks Icon */}
                <button
                  onClick={() => {
                    setSelectedCategory(null);
                    setIsMobileSidebarOpen(false);
                  }}
                  className={`w-full p-3 rounded-lg transition-all ${
                    selectedCategory === null
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                  title="All Bookmarks"
                >
                  <div className="flex justify-center">
                    <span className="text-2xl">📚</span>
                  </div>
                </button>

                {/* Uncategorized Icon */}
                {getUncategorizedCount() > 0 && (
                  <button
                    onClick={() => {
                      setSelectedCategory('uncategorized');
                      setIsMobileSidebarOpen(false);
                    }}
                    className={`w-full p-3 rounded-lg transition-all ${
                      selectedCategory === 'uncategorized'
                        ? 'bg-indigo-50 text-indigo-700'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                    title="Uncategorized"
                  >
                    <div className="flex justify-center">
                      <span className="text-2xl">📂</span>
                    </div>
                  </button>
                )}

                {/* Category Icons */}
                {bookmarkCategories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => {
                      setSelectedCategory(category.id);
                      setIsMobileSidebarOpen(false);
                    }}
                    className={`w-full p-3 rounded-lg transition-all ${
                      selectedCategory === category.id
                        ? 'bg-indigo-50'
                        : 'hover:bg-slate-50'
                    }`}
                    title={category.name}
                  >
                    <div className="flex justify-center">
                      <div className={`w-8 h-8 rounded-lg ${category.color} flex items-center justify-center text-lg`}>
                        {category.icon}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              /* Expanded View - Full Details */
              <>
                {/* All Bookmarks */}
                <button
                  onClick={() => {
                    setSelectedCategory(null);
                    setIsMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${
                    selectedCategory === null
                      ? 'bg-indigo-50 text-indigo-700 font-semibold'
                      : 'text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <div className="w-10 h-10 rounded-lg bg-slate-200 flex items-center justify-center text-xl">
                    📚
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-medium">All Bookmarks</div>
                    <div className="text-xs text-slate-500">{bookmarkedCreators.length} creators</div>
                  </div>
                </button>

                {/* Uncategorized */}
                {getUncategorizedCount() > 0 && (
                  <button
                    onClick={() => {
                      setSelectedCategory('uncategorized');
                      setIsMobileSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${
                      selectedCategory === 'uncategorized'
                        ? 'bg-indigo-50 text-indigo-700 font-semibold'
                        : 'text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-slate-300 flex items-center justify-center text-xl">
                      📂
                    </div>
                    <div className="flex-1 text-left">
                      <div className="font-medium">Uncategorized</div>
                      <div className="text-xs text-slate-500">{getUncategorizedCount()} creators</div>
                    </div>
                  </button>
                )}

                {/* Custom Categories */}
                <div className="space-y-2 mt-4">
                  {bookmarkCategories.length === 0 ? (
                    <div className="text-center py-8 px-4">
                      <Folder className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                      <p className="text-sm text-slate-500 mb-3">No categories yet</p>
                      <button
                        onClick={() => setShowCategoryModal(true)}
                        className="text-sm text-indigo-600 font-semibold hover:text-indigo-700"
                      >
                        Create your first category
                      </button>
                    </div>
                  ) : (
                    bookmarkCategories.map((category) => (
                      <div
                        key={category.id}
                        className={`group relative flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                          selectedCategory === category.id
                            ? 'bg-indigo-50 text-indigo-700 font-semibold'
                            : 'text-slate-900 hover:bg-slate-50'
                        }`}
                      >
                        <button
                          onClick={() => {
                            setSelectedCategory(category.id);
                            setIsMobileSidebarOpen(false);
                          }}
                          className="flex-1 flex items-center gap-3 text-left"
                        >
                          <div
                            className={`w-10 h-10 rounded-lg ${category.color} flex items-center justify-center text-xl flex-shrink-0`}
                          >
                            {category.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium truncate">{category.name}</div>
                            <div className="text-xs text-slate-500">
                              {category.creatorIds.length} creators
                            </div>
                          </div>
                        </button>

                        {/* Edit/Delete buttons */}
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditingCategory(category.id);
                            }}
                            className="p-1.5 hover:bg-slate-200 rounded transition-colors"
                            title="Edit category"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteCategory(category.id);
                            }}
                            className="p-1.5 hover:bg-red-100 text-red-600 rounded transition-colors"
                            title="Delete category"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-4 sm:p-6 md:p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  {selectedCategory === null
                    ? 'All Bookmarks'
                    : selectedCategory === 'uncategorized'
                    ? 'Uncategorized'
                    : bookmarkCategories.find((c) => c.id === selectedCategory)?.name}
                </h1>
                <p className="text-slate-600 mt-1 text-sm sm:text-base">
                  {filteredCreators.length} creator{filteredCreators.length !== 1 ? 's' : ''}
                </p>
              </div>
            </div>

            {bookmarkedCreators.length === 0 ? (
              <div className="text-center py-12 sm:py-16 px-4">
                <div className="text-5xl sm:text-6xl mb-4">🔖</div>
                <h3 className="text-xl sm:text-2xl font-bold mb-2 text-slate-900">No bookmarks yet</h3>
                <p className="text-slate-600 mb-6 text-sm sm:text-base">
                  Start bookmarking creators to build your learning path
                </p>
                <a
                  href="/search"
                  className="inline-block px-5 py-2.5 sm:px-6 sm:py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold text-sm sm:text-base"
                >
                  Browse Creators
                </a>
              </div>
            ) : filteredCreators.length === 0 ? (
              <div className="text-center py-12 sm:py-16 px-4">
                <div className="text-5xl sm:text-6xl mb-4">📂</div>
                <h3 className="text-xl sm:text-2xl font-bold mb-2 text-slate-900">No creators in this category</h3>
                <p className="text-slate-600 text-sm sm:text-base">
                  Add creators to this category from the bookmark menu
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                {filteredCreators.map((creator) => (
                  <CreatorCard key={creator.id} creator={creator} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Category Creation/Edit Modal */}
      {(showCategoryModal || editingCategory) && (
        <CategoryModal
          isOpen={showCategoryModal || !!editingCategory}
          onClose={() => {
            setShowCategoryModal(false);
            setEditingCategory(null);
          }}
          onSave={editingCategory ? handleEditCategory : handleCreateCategory}
          mode={editingCategory ? 'edit' : 'create'}
          initialName={
            editingCategory
              ? bookmarkCategories.find((c) => c.id === editingCategory)?.name
              : ''
          }
          initialColor={
            editingCategory
              ? bookmarkCategories.find((c) => c.id === editingCategory)?.color
              : 'bg-blue-500'
          }
          initialIcon={
            editingCategory
              ? bookmarkCategories.find((c) => c.id === editingCategory)?.icon
              : '📁'
          }
        />
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={!!deletingCategory}
        categoryName={deletingCategory?.name || ''}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingCategory(null)}
      />
    </div>
  );
}

