import React from 'react';
import { Product } from '../data/products';
import { QuantityStepper } from './QuantityStepper';
import { VariantSelector } from './VariantSelector';
import { useBundleStore } from '../store/bundleStore';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { selections, activeVariants, setVariantQuantity, setActiveVariant } =
    useBundleStore();

  const activeVariantId =
    activeVariants[product.id] ??
    (product.variants?.[0]?.id ?? product.id);

  const variantQtys = selections[product.id] || {};
  const currentQty = variantQtys[activeVariantId] ?? 0;
  const isSelected = Object.values(variantQtys).some((q) => q > 0);

  const activeVariant = product.variants?.find((v) => v.id === activeVariantId);
  const displayImage = activeVariant?.image ?? product.image;

  const handleQtyChange = (val: number) =>
    setVariantQuantity(product.id, activeVariantId, val);

  const handleVariantSelect = (variantId: string) =>
    setActiveVariant(product.id, variantId);

  const isFree = product.price === 0;

  return (
    <div
      className={[
        'relative bg-white rounded-2xl overflow-hidden transition-all duration-150',
        'flex flex-row h-full',
        isSelected
          ? 'ring-2 ring-brand-purple shadow-[0_2px_12px_rgba(75,59,204,0.15)]'
          : 'ring-1 ring-gray-200 shadow-sm hover:ring-gray-300 hover:shadow-md',
      ].join(' ')}
    >
      {/* ── LEFT: image column ── */}
      <div className="relative flex-shrink-0 w-[100px] sm:w-[130px] flex items-center justify-center bg-white p-2 sm:p-3">
        {/* Badge — overlaps top-left corner */}
        {product.badge && (
          <div className="absolute top-2 left-2 z-10 bg-brand-purple text-white text-[8px] sm:text-[9px] font-bold px-1.5 sm:px-2 py-[3px] rounded-full leading-none whitespace-nowrap">
            {product.badge}
          </div>
        )}
        <img
          src={displayImage}
          alt={product.name}
          className="w-full max-h-[90px] sm:max-h-[110px] object-contain"
          loading="lazy"
        />
      </div>

      {/* ── RIGHT: content column ── */}
      <div className="flex flex-col flex-1 min-w-0 px-2.5 sm:px-3 py-2.5 sm:py-3 gap-1">
        {/* Title */}
        <h3 className="font-bold text-gray-900 text-[12.5px] sm:text-[13.5px] leading-tight">
          {product.name}
        </h3>

        {/* Description + inline Learn More */}
        <p className="text-[11px] sm:text-[11.5px] text-gray-500 leading-snug">
          {product.description}
          {product.learnMoreUrl && (
            <>
              {' '}
              <a
                href={product.learnMoreUrl}
                className="text-brand-purple font-semibold hover:underline"
                onClick={(e) => e.stopPropagation()}
                target="_blank"
                rel="noreferrer"
              >
                Learn More
              </a>
            </>
          )}
        </p>

        {/* Variant chips */}
        {product.variants && product.variants.length > 0 && (
          <div className="mt-0.5">
            <VariantSelector
              variants={product.variants}
              activeVariantId={activeVariantId}
              onSelect={handleVariantSelect}
            />
          </div>
        )}

        {/* Stepper + Price row — pinned to bottom */}
        <div className="flex items-center justify-between mt-auto pt-2">
          <QuantityStepper value={currentQty} onChange={handleQtyChange} />

          {/* Price: compare-at and sale on the same line, compare-at struck through in red */}
          <div className="flex items-baseline gap-1 text-right">
            {product.compareAtPrice && (
              <span className="text-[11px] sm:text-[11.5px] text-red-400 line-through font-medium leading-none">
                ${product.compareAtPrice.toFixed(2)}{product.priceNote ?? ''}
              </span>
            )}
            <span className={[
              'text-[13px] sm:text-[14px] font-bold leading-none',
              isFree ? 'text-brand-purple' : 'text-gray-900',
            ].join(' ')}>
              {isFree ? 'FREE' : `$${product.price.toFixed(2)}${product.priceNote ?? ''}`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
