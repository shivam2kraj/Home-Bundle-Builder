import React, { useState } from 'react';
import { steps } from '../data/products';
import { useBundleStore } from '../store/bundleStore';
import { QuantityStepper } from './QuantityStepper';

const allProducts = steps.flatMap((s) => s.products);

interface ReviewItem {
  productId: string;
  variantId: string;
  variantLabel?: string;
  quantity: number;
  name: string;
  image: string;
  price: number;
  compareAtPrice?: number;
  priceNote?: string;
  category: string;
  isFree: boolean;
}

const CATEGORY_ORDER = ['cameras', 'sensors', 'accessories', 'plan'] as const;
const CATEGORY_LABELS: Record<string, string> = {
  cameras: 'CAMERAS',
  sensors: 'SENSORS',
  accessories: 'ACCESSORIES',
  plan: 'PLAN',
};

/* ─── Truck icon ─── */
const TruckIcon = () => (
  <div className="w-9 h-9 flex-shrink-0 rounded-lg bg-[#dff0ff] flex items-center justify-center">
    <svg viewBox="0 0 22 16" fill="none" className="w-5 h-[14px]" aria-hidden="true">
      <rect x="0.75" y="0.75" width="13.5" height="10.5" rx="1.25" stroke="#4B3BCC" strokeWidth="1.3" />
      <path d="M14.25 3.5h4.75l2.75 5v3.5h-7.5V3.5z" stroke="#4B3BCC" strokeWidth="1.3" strokeLinejoin="round" />
      <circle cx="4.75" cy="13.75" r="1.75" stroke="#4B3BCC" strokeWidth="1.3" />
      <circle cx="17.75" cy="13.75" r="1.75" stroke="#4B3BCC" strokeWidth="1.3" />
    </svg>
  </div>
);

/* ─── Plan shield icon ─── */
const PlanIcon = () => (
  <div className="w-8 h-8 flex-shrink-0 rounded-full bg-[#eef0ff] flex items-center justify-center">
    <svg viewBox="0 0 16 17" fill="none" className="w-[14px] h-[15px]" aria-hidden="true">
      <path d="M8 1.5L1.5 4v4c0 3.5 2.8 6.6 6.5 7.5 3.7-.9 6.5-4 6.5-7.5V4L8 1.5z"
        stroke="#4B3BCC" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M5.5 8.5l2 2 3-3" stroke="#4B3BCC" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);

/* ─── Satisfaction badge ─── */
const SatisfactionBadge = () => (
  <div className="relative flex-shrink-0 w-[68px] h-[68px]">
    <div className="absolute inset-0 rounded-full bg-brand-purple/10" />
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 68 68">
      <circle cx="34" cy="34" r="31" fill="none" stroke="#4B3BCC"
        strokeWidth="1.5" strokeDasharray="4.5 3" opacity="0.55" />
    </svg>
    <div className="absolute inset-[8px] rounded-full bg-brand-purple flex flex-col items-center justify-center">
      <span className="text-white font-black text-[10px] leading-none select-none">100%</span>
      <span className="text-white font-semibold text-center select-none mt-[1px]"
        style={{ fontSize: '4.5px', lineHeight: 1.3 }}>
        {'Wyze\nsatisfaction\nguarantee'}
      </span>
    </div>
  </div>
);

export const ReviewPanel: React.FC = () => {
  const { selections, setVariantQuantity } = useBundleStore();
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [saved, setSaved] = useState(false);

  /* ── Build review items ── */
  const reviewItems: ReviewItem[] = [];
  for (const product of allProducts) {
    const variantQtys = selections[product.id] || {};
    // Count how many distinct variants have qty > 0 for this product
    const activeVariantCount = Object.values(variantQtys).filter((q) => q > 0).length;
    for (const [variantId, qty] of Object.entries(variantQtys)) {
      if (qty > 0) {
        const variant = product.variants?.find((v) => v.id === variantId);
        // Show variant label when the product has color options and either:
        //   - multiple variants are in the cart (need to distinguish them), or
        //   - only one variant is in the cart but the product has >1 possible color
        const showVariantLabel =
          product.variants && product.variants.length > 1 && variant?.label;
        reviewItems.push({
          productId: product.id, variantId, quantity: qty,
          name: product.name,
          variantLabel: showVariantLabel ? variant!.label : undefined,
          image: variant?.image || product.image,
          price: product.price,
          compareAtPrice: product.compareAtPrice,
          priceNote: product.priceNote,
          category: product.category,
          isFree: product.price === 0,
        });
      }
    }
  }

  /* ── Totals ── */
  const subtotal = reviewItems.reduce((s, i) => s + i.price * i.quantity, 0);
  const shippingOriginal = 5.99;
  const total = subtotal;
  const totalCompare = reviewItems.reduce(
    (s, i) => s + (i.compareAtPrice ?? i.price) * i.quantity, 0
  );
  const savings = totalCompare - total;

  const grouped = CATEGORY_ORDER
    .map((cat) => ({
      category: cat,
      label: CATEGORY_LABELS[cat],
      items: reviewItems.filter((i) => i.category === cat),
    }))
    .filter((g) => g.items.length > 0);

  const hasItems = reviewItems.length > 0;

  return (
    <div className="bg-[#eef0f8] rounded-2xl border border-[#dde0ef] overflow-hidden">

      {/* ── REVIEW label ── */}
      <div className="px-4 pt-4 pb-0">
        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.18em]">REVIEW</p>
      </div>

      {/* ── Title + subtitle ── */}
      <div className="px-4 pt-1 pb-3">
        <h2 className="text-[1.1rem] sm:text-[1.15rem] font-bold text-gray-900 leading-snug tracking-tight">
          Your security system
        </h2>
        <p className="text-[10.5px] text-gray-500 mt-0.5 leading-snug">
          Review your personalized protection system designed to keep what matters most safe.
        </p>
      </div>

      {/* ── Divider ── */}
      <div className="mx-4 border-b border-gray-300/40" />

      {/* ── Empty ── */}
      {!hasItems && (
        <div className="px-4 py-8 text-center text-sm text-gray-400">
          No items selected yet. Start building your system!
        </div>
      )}

      {hasItems && (
        <div className="px-4 pt-3 pb-4">

          {/* ── Grouped line items ── */}
          {grouped.map(({ category, label, items }) => {
            const isPlan = category === 'plan';
            return (
              <div key={category} className="mb-3">

                {/* Category label */}
                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.14em] mb-2">
                  {label}
                </p>

                <div className="flex flex-col gap-2.5">
                  {items.map((item) => (
                    <div key={`${item.productId}-${item.variantId}`}
                      className="flex items-center gap-2">

                      {/* Thumbnail */}
                      {isPlan ? <PlanIcon /> : (
                        <div className="w-8 h-8 flex-shrink-0 rounded bg-white border border-gray-200 overflow-hidden">
                          <img src={item.image} alt={item.name}
                            className="w-full h-full object-contain p-[2px]" loading="lazy" />
                        </div>
                      )}

                      {/* Name (+ variant label when product has color options) */}
                      <p className={[
                        'flex-1 min-w-0 text-[11px] leading-tight',
                        isPlan ? 'font-semibold text-brand-purple' : 'font-medium text-gray-800',
                      ].join(' ')}>
                        {item.name}
                        {item.variantLabel && (
                          <span className="text-gray-400 font-normal"> ({item.variantLabel})</span>
                        )}
                      </p>

                      {/* Stepper — not for plan */}
                      {!isPlan && (
                        <QuantityStepper
                          value={item.quantity}
                          onChange={(v) => setVariantQuantity(item.productId, item.variantId, v)}
                          size="sm"
                        />
                      )}

                      {/* Price — stacked right */}
                      <div className="text-right flex-shrink-0 min-w-[48px]">
                        {item.compareAtPrice && (
                          <p className="text-[10px] text-gray-400 line-through leading-none">
                            ${(item.compareAtPrice * (isPlan ? 1 : item.quantity)).toFixed(2)}
                            {item.priceNote ?? ''}
                          </p>
                        )}
                        <p className={[
                          'text-[11px] font-bold leading-tight',
                          item.isFree ? 'text-brand-purple' : 'text-gray-900',
                        ].join(' ')}>
                          {item.isFree ? 'FREE'
                            : isPlan
                              ? `$${item.price.toFixed(2)}${item.priceNote ?? ''}`
                              : `$${(item.price * item.quantity).toFixed(2)}${item.priceNote ?? ''}`}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Thin divider */}
                <div className="border-b border-gray-200/70 mt-2.5" />
              </div>
            );
          })}

          {/* ── Shipping ── */}
          <div className="flex items-center gap-2 py-2 mb-1">
            <TruckIcon />
            <p className="flex-1 text-[11.5px] font-medium text-gray-700">Fast Shipping</p>
            <div className="text-right">
              <p className="text-[10px] text-gray-400 line-through leading-none">
                ${shippingOriginal.toFixed(2)}
              </p>
              <p className="text-[11px] font-bold text-brand-purple leading-tight">FREE</p>
            </div>
          </div>

          {/* ── Divider ── */}
          <div className="border-b border-gray-200/60 mb-3" />

          {/* ── Badge + financing + total ── */}
          <div className="flex items-center gap-2 mb-2">
            {/* Badge left */}
            <SatisfactionBadge />

            {/* Right: pill + total stacked */}
            <div className="flex-1 flex flex-col gap-1.5">
              {/* Financing pill */}
              <div className="flex justify-end">
                <span className="bg-brand-purple text-white text-[9px] font-bold px-2 py-[4px] rounded-md whitespace-nowrap">
                  as low as $19.19/mo
                </span>
              </div>
              {/* Total row */}
              <div className="flex items-baseline justify-end gap-1.5">
                <span className="text-[11px] text-gray-400 line-through font-medium">
                  ${totalCompare.toFixed(2)}
                </span>
                <span className="text-[1.5rem] font-black text-gray-900 tracking-tight leading-none">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* ── Savings callout ── */}
          {savings > 0 && (
            <p className="text-center text-[10.5px] font-semibold text-brand-purple mb-3 leading-snug">
              Congrats! You're saving ${savings.toFixed(2)} on your security bundle!
            </p>
          )}

          {/* ── Checkout button ── */}
          <button
            type="button"
            onClick={() => { setCheckoutDone(true); setTimeout(() => setCheckoutDone(false), 3000); }}
            className="w-full py-3.5 bg-brand-purple hover:bg-brand-purple-dark text-white font-bold rounded-full transition-colors text-[14px] tracking-wide mb-2"
          >
            {checkoutDone ? '✓ Order Placed!' : 'Checkout'}
          </button>

          {/* ── Save link ── */}
          <div className="text-center">
            <button
              type="button"
              onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2500); }}
              className="text-[11px] text-gray-500 hover:text-brand-purple underline underline-offset-2 transition-colors italic"
            >
              {saved ? '✓ System saved!' : 'Save my system for later'}
            </button>
          </div>

        </div>
      )}
    </div>
  );
};
