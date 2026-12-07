import React from 'react';
import { Variant } from '../data/products';

interface VariantSelectorProps {
  variants: Variant[];
  activeVariantId: string;
  onSelect: (variantId: string) => void;
}

export const VariantSelector: React.FC<VariantSelectorProps> = ({
  variants,
  activeVariantId,
  onSelect,
}) => {
  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      {variants.map((variant) => {
        const isActive = variant.id === activeVariantId;
        return (
          <button
            key={variant.id}
            type="button"
            onClick={() => onSelect(variant.id)}
            aria-label={`Select ${variant.label}`}
            aria-pressed={isActive}
            className={[
              'flex items-center gap-1 pl-[4px] pr-2 py-[3px] rounded-full border text-[10.5px] font-medium transition-all leading-none',
              isActive
                ? 'border-brand-purple bg-brand-purple-light text-brand-purple'
                : 'border-gray-300 bg-white text-gray-600 hover:border-gray-400',
            ].join(' ')}
          >
            {/* Solid color swatch circle */}
            <span
              className="w-3.5 h-3.5 rounded-full flex-shrink-0 ring-1 ring-inset ring-black/10"
              style={{ backgroundColor: variant.color }}
              aria-hidden="true"
            />
            {variant.label}
          </button>
        );
      })}
    </div>
  );
};
