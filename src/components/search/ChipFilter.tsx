import { X } from 'lucide-react';

interface ChipFilterProps {
  label: string;
  items: string[];
  selectedItems: string[];
  onItemToggle: (item: string) => void;
  icon?: string;
}

export function ChipFilter({ label, items, selectedItems, onItemToggle, icon }: ChipFilterProps) {
  return (
    <div className="mb-4">
      <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
        {icon && <span>{icon}</span>}
        {label}
      </h4>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => {
          const isSelected = selectedItems.includes(item);
          return (
            <button
              key={item}
              onClick={() => onItemToggle(item)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                isSelected
                  ? 'bg-indigo-600 text-white shadow-md hover:bg-indigo-700'
                  : 'bg-white text-slate-700 border border-slate-300 hover:border-indigo-600 hover:text-indigo-600'
              }`}
            >
              {item}
              {isSelected && <X className="inline-block ml-1 h-3 w-3" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

