import React from 'react';
import { Step } from '../data/products';
import { ProductCard } from './ProductCard';
import { StepIcon } from './icons/StepIcon';
import { useBundleStore } from '../store/bundleStore';
import { ChevronDown, ChevronUp } from 'lucide-react';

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

  /* ── OPEN: blue-tinted card ── */
  if (isOpen) {
    return (
      <div className="bg-[#eef0f9] rounded-2xl border border-[#dde0f0] overflow-hidden">
        {/* Header */}
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={true}
          className="w-full px-4 sm:px-5 pt-4 pb-3.5 text-left"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-col gap-[3px] flex-1 min-w-0">
              <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-[0.14em] leading-none">
                STEP {stepNumber} OF {totalSteps}
              </span>
              <div className="flex items-center gap-2 mt-[5px]">
                <StepIcon icon={step.icon} className="w-[18px] h-[18px] text-gray-700 flex-shrink-0" />
                <span className="font-bold text-gray-900 text-[1.05rem] leading-tight">{step.title}</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              {selectedCount > 0 && (
                <span className="text-brand-purple text-[12.5px] font-semibold whitespace-nowrap">
                  {selectedCount} selected
                </span>
              )}
              <ChevronUp className="w-4 h-4 text-brand-purple flex-shrink-0" />
            </div>
          </div>
        </button>

        {/* Product grid */}
        <div className="px-3 sm:px-4 pb-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-stretch">
            {step.products.map((product, idx) => {
              const isOddLast = step.products.length % 2 !== 0 && idx === step.products.length - 1;
              return (
                <div
                  key={product.id}
                  className={['flex', isOddLast ? 'sm:col-span-2 sm:justify-center' : ''].join(' ')}
                >
                  <div className={isOddLast ? 'w-full sm:w-1/2' : 'w-full'}>
                    <ProductCard product={product} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Next button */}
          <div className="mt-4 sm:mt-5 flex justify-center">
            <button
              type="button"
              onClick={onNext}
              className="px-10 sm:px-12 py-2.5 border-2 border-brand-purple text-brand-purple font-semibold rounded-full text-[13px] hover:bg-white/60 active:bg-white transition-colors whitespace-nowrap"
            >
              {step.nextLabel}
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ── CLOSED: flat row with bottom border ── */
  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={false}
        className="w-full text-left hover:bg-gray-50/70 transition-colors py-3.5 px-0.5"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col gap-[2px] flex-1 min-w-0">
            <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-[0.14em] leading-none">
              STEP {stepNumber} OF {totalSteps}
            </span>
            <div className="flex items-center gap-2.5 mt-[5px]">
              <StepIcon icon={step.icon} className="w-[18px] h-[18px] text-gray-500 flex-shrink-0" />
              <span className="font-semibold text-gray-900 text-[1rem] leading-tight">{step.title}</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            {selectedCount > 0 && (
              <span className="text-brand-purple text-[12.5px] font-semibold whitespace-nowrap">
                {selectedCount} selected
              </span>
            )}
            <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
          </div>
        </div>
      </button>
    </div>
  );
};
