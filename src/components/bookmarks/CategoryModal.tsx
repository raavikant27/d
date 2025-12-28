import { useState } from 'react';
import { X } from 'lucide-react';

interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string, color: string, icon: string) => void;
  initialName?: string;
  initialColor?: string;
  initialIcon?: string;
  mode: 'create' | 'edit';
}

const CATEGORY_COLORS = [
  { name: 'Blue', value: 'bg-blue-500', hover: 'hover:bg-blue-600' },
  { name: 'Green', value: 'bg-green-500', hover: 'hover:bg-green-600' },
  { name: 'Red', value: 'bg-red-500', hover: 'hover:bg-red-600' },
  { name: 'Purple', value: 'bg-purple-500', hover: 'hover:bg-purple-600' },
  { name: 'Yellow', value: 'bg-yellow-500', hover: 'hover:bg-yellow-600' },
  { name: 'Pink', value: 'bg-pink-500', hover: 'hover:bg-pink-600' },
  { name: 'Indigo', value: 'bg-indigo-500', hover: 'hover:bg-indigo-600' },
  { name: 'Teal', value: 'bg-teal-500', hover: 'hover:bg-teal-600' },
  { name: 'Orange', value: 'bg-orange-500', hover: 'hover:bg-orange-600' },
  { name: 'Cyan', value: 'bg-cyan-500', hover: 'hover:bg-cyan-600' },
];

const CATEGORY_ICONS = ['📁', '⭐', '💼', '🎓', '🚀', '💡', '🎯', '📚', '🔥', '✨'];

export function CategoryModal({
  isOpen,
  onClose,
  onSave,
  initialName = '',
  initialColor = 'bg-blue-500',
  initialIcon = '📁',
  mode,
}: CategoryModalProps) {
  const [name, setName] = useState(initialName);
  const [selectedColor, setSelectedColor] = useState(initialColor);
  const [selectedIcon, setSelectedIcon] = useState(initialIcon);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSave(name.trim(), selectedColor, selectedIcon);
      handleClose();
    }
  };

  const handleClose = () => {
    setName('');
    setSelectedColor('bg-blue-500');
    setSelectedIcon('📁');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-4 sm:p-6 md:p-8 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <X className="h-5 w-5 sm:h-6 sm:w-6 text-slate-600" />
        </button>

        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6 sm:mb-8 pr-8">
          {mode === 'create' ? 'Create Category' : 'Edit Category'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
          {/* Category Name */}
          <div>
            <label className="block text-base font-semibold text-slate-900 mb-3">
              Category Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter category name..."
              className="w-full px-4 py-3 text-base border-2 border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              autoFocus
            />
          </div>

          {/* Icon Selection */}
          <div>
            <label className="block text-base font-semibold text-slate-900 mb-4">
              Select Icon
            </label>
            <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2 sm:gap-3">
              {CATEGORY_ICONS.map((icon) => (
                <button
                  key={icon}
                  type="button"
                  onClick={() => setSelectedIcon(icon)}
                  className={`p-3 sm:p-4 text-2xl sm:text-3xl rounded-xl border-2 transition-all hover:scale-105 ${
                    selectedIcon === icon
                      ? 'border-indigo-500 bg-indigo-50 scale-110 shadow-md'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Color Selection */}
          <div>
            <label className="block text-base font-semibold text-slate-900 mb-4">
              Select Color
            </label>
            <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2 sm:gap-3">
              {CATEGORY_COLORS.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  onClick={() => setSelectedColor(color.value)}
                  className={`h-10 sm:h-12 rounded-xl ${color.value} ${color.hover} transition-all hover:scale-105 ${
                    selectedColor === color.value
                      ? 'ring-4 ring-offset-2 ring-indigo-500 scale-110 shadow-md'
                      : ''
                  }`}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          {/* Preview */}
          <div className="bg-slate-50 rounded-xl p-6 border-2 border-slate-200">
            <p className="text-sm font-semibold text-slate-500 uppercase mb-4 tracking-wide">Preview</p>
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-xl ${selectedColor} flex items-center justify-center text-2xl shadow-md`}>
                {selectedIcon}
              </div>
              <span className="font-bold text-xl text-slate-900">
                {name || 'Category Name'}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 px-5 py-3 sm:px-6 sm:py-4 border-2 border-slate-300 text-slate-700 font-bold text-base sm:text-lg rounded-xl hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!name.trim()}
              className="flex-1 px-5 py-3 sm:px-6 sm:py-4 bg-green-600 text-white font-bold text-base sm:text-lg rounded-xl hover:bg-green-700 transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-green-600"
            >
              {mode === 'create' ? 'Create Category' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

