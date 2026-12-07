import React from 'react';
import { Step } from '../data/products';
import { ProductCard } from './ProductCard';
import { StepIcon } from './icons/StepIcon';
import { useBundleStore } from '../store/bundleStore';

interface AccordionStepProps {
  step: Step;
  isOpen: boolean;
  stepNumber: number;
  totalSteps: number;
  onToggle: () => void;
  onNext: () => void;
  isLast: boolean;
}

export const AccordionStep: React.FC<AccordionStepProps> = ({
  step,
  isOpen,
  stepNumber,
  totalSteps,
  onToggle,
  onNext,
}) => {
  const { selections } = useBundleStore();

  const selectedCount = step.products.filter((p) => {
    const variantQtys = selections[p.id] || {};
    return Object.values(variantQtys).some((q) => q > 0);
  }).length;

  /* ── OPEN: blue-tinted card with full border ── */
  if (isOpen) {
    return (
      <div className="bg-[#eef3ff] rounded-lg border border-[#d5def0] overflow-hidden">
        {/* Header */}
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={true}
          className="w-full px-2 sm:px-3 pt-1.5 text-left"
        >
          <div className="flex items-center justify-between gap-3 pb-1.5">
            <span className="text-[9px] text-gray-500 font-semibold uppercase tracking-[0.12em] leading-none">
              STEP {stepNumber} OF {totalSteps}
            </span>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              {selectedCount > 0 && (
                <span className="text-brand-purple text-[10px] font-semibold whitespace-nowrap">
                  {selectedCount} selected
                </span>
              )}
              <svg width="8" height="6" viewBox="0 0 10 7" className="flex-shrink-0" aria-hidden="true">
                <path d="M5 0L10 7H0L5 0Z" fill="#4B3BCC" />
              </svg>
            </div>
          </div>
        </button>

        {/* Divider under header */}
        <div className="mx-2 border-t border-[#d5def0]" />

        <div className="px-2 sm:px-3 pt-2 flex items-center gap-2">
          <StepIcon icon={step.icon} className="w-[16px] h-[16px] text-gray-700 flex-shrink-0" />
          <span className="font-bold text-gray-900 text-[14px] leading-tight">{step.title}</span>
        </div>

        {/* Product grid */}
        <div className="px-2 sm:px-3 pt-2 pb-2.5">
          <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-2 items-stretch">
            {step.products.map((product, idx) => {
              const isOddLast = step.products.length % 2 !== 0 && idx === step.products.length - 1;
              return (
                <div
                  key={product.id}
                  className={['flex', isOddLast ? 'sm:col-span-2 sm:justify-center' : ''].join(' ')}
                >
                  <div className={isOddLast ? 'w-full min-[400px]:w-1/2' : 'w-full'}>
                    <ProductCard product={product} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Next button */}
          <div className="mt-2 flex justify-center">
            <button
              type="button"
              onClick={onNext}
              className="px-8 py-1.5 border border-brand-purple text-brand-purple font-semibold rounded-md text-[11px] hover:bg-white/60 active:bg-white transition-colors whitespace-nowrap"
            >
              {step.nextLabel}
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ── CLOSED: flat row — border-b acts as inner divider; outer border comes from the group wrapper ── */
  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={false}
        className="w-full text-left hover:bg-gray-50/60 transition-colors py-2 px-2"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col gap-[2px] flex-1 min-w-0">
            <span className="text-[9px] text-gray-500 font-semibold uppercase tracking-[0.12em] leading-none">
              STEP {stepNumber} OF {totalSteps}
            </span>
            <div className="flex items-center gap-2 mt-[4px]">
              <StepIcon icon={step.icon} className="w-[16px] h-[16px] text-gray-500 flex-shrink-0" />
              <span className="font-semibold text-gray-900 text-[14px] leading-tight">{step.title}</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            {selectedCount > 0 && (
              <span className="text-brand-purple text-[10px] font-semibold whitespace-nowrap">
                {selectedCount} selected
              </span>
            )}
            {/* Filled downward triangle — matches reference */}
            <svg width="10" height="7" viewBox="0 0 10 7" className="flex-shrink-0" aria-hidden="true">
              <path d="M5 7L0 0H10L5 7Z" fill="#4B3BCC" />
            </svg>
          </div>
        </div>
      </button>
    </div>
  );
};
