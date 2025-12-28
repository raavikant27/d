import { AlertTriangle } from 'lucide-react';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  categoryName: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteConfirmModal({
  isOpen,
  categoryName,
  onConfirm,
  onCancel,
}: DeleteConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
      <div 
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative animate-in fade-in zoom-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Warning Icon */}
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6 mx-auto">
          <AlertTriangle className="h-9 w-9 text-red-600" />
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-slate-900 mb-4 text-center">
          Delete Category?
        </h2>

        {/* Message */}
        <p className="text-slate-600 text-center mb-6 text-base leading-relaxed">
          Are you sure you want to delete <span className="font-semibold text-slate-900">"{categoryName}"</span>?
        </p>

        {/* Warning Box */}
        <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 mb-8">
          <p className="text-sm text-red-900 text-center leading-relaxed">
            <span className="font-bold">⚠️ This action cannot be undone.</span>
            <br />
            Creators in this category will remain bookmarked but will be uncategorized.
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
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

