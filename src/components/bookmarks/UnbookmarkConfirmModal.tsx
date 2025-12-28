import { AlertTriangle, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import type { BookmarkCategory } from '@/stores/useCreatorStore';

interface UnbookmarkConfirmModalProps {
  isOpen: boolean;
  creatorName: string;
  categories: BookmarkCategory[];
  onConfirm: () => void;
  onCancel: () => void;
}

export function UnbookmarkConfirmModal({
  isOpen,
  creatorName,
  categories,
  onConfirm,
  onCancel,
}: UnbookmarkConfirmModalProps) {
  if (!isOpen) return null;

  return createPortal(
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex items-center justify-center p-4"
      onClick={onCancel}
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl w-full max-w-xl p-8 relative animate-in fade-in zoom-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onCancel}
          className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-lg transition-colors"
          aria-label="Close"
        >
          <X className="h-6 w-6 text-slate-600" />
        </button>

        {/* Warning Icon */}
        <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-5 mx-auto">
          <AlertTriangle className="h-9 w-9 text-amber-600" />
        </div>

        {/* Title */}
        <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
          Remove Bookmark?
        </h2>

        {/* Message */}
        <p className="text-slate-600 text-center text-lg mb-6">
          <span className="font-semibold text-slate-900">{creatorName}</span> is currently in{' '}
          <span className="font-semibold text-indigo-600">
            {categories.length} {categories.length === 1 ? 'category' : 'categories'}
          </span>
        </p>

        {/* Categories List */}
        <div className="bg-slate-50 rounded-xl p-5 mb-6 border-2 border-slate-200">
          <p className="text-sm font-semibold text-slate-500 uppercase mb-4 tracking-wide">
            Will be removed from:
          </p>
          <div className="space-y-3">
            {categories.map((category) => (
              <div 
                key={category.id} 
                className="flex items-center gap-3 bg-white p-3 rounded-lg border border-slate-200"
              >
                <div
                  className={`w-10 h-10 rounded-lg ${category.color} flex items-center justify-center text-xl flex-shrink-0 shadow-sm`}
                >
                  {category.icon}
                </div>
                <span className="text-base font-semibold text-slate-700">
                  {category.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Warning Message */}
        <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-4 mb-7">
          <p className="text-sm text-amber-900 text-center leading-relaxed">
            <span className="font-bold">⚠️ This action cannot be undone.</span>
            <br />
            You'll need to re-add this creator to categories if you bookmark them again.
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <button
            onClick={onCancel}
            className="flex-1 px-6 py-4 border-2 border-slate-300 text-slate-700 font-bold text-lg rounded-xl hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-6 py-4 bg-red-600 text-white font-bold text-lg rounded-xl hover:bg-red-700 transition-colors shadow-lg"
          >
            Remove Bookmark
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

