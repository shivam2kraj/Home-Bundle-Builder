import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { steps, initialSelections } from '../data/products';

export type VariantQuantities = Record<string, number>;
export type SelectionMap = Record<string, VariantQuantities>;

/**
 * Build the initial selection map from the data file.
 * Keys are product IDs, values are { variantId: quantity } maps.
 */
function buildInitialSelections(): SelectionMap {
  const map: SelectionMap = {};
  for (const [productId, variants] of Object.entries(initialSelections)) {
    map[productId] = {};
    for (const v of variants) {
      map[productId][v.variantId] = v.quantity;
    }
  }
  return map;
}

/**
 * Build initial active variant map.
 * For products with variants, the first variant is active.
 * For products without variants, the product ID itself is used as the variant key.
 */
function buildInitialActiveVariants(): Record<string, string> {
  const map: Record<string, string> = {};
  for (const step of steps) {
    for (const product of step.products) {
      if (product.variants && product.variants.length > 0) {
        map[product.id] = product.variants[0].id;
      } else {
        map[product.id] = product.id;
      }
    }
  }
  return map;
}

interface BundleState {
  selections: SelectionMap;
  activeVariants: Record<string, string>;
  activeStep: number;
  setActiveStep: (step: number) => void;
  setVariantQuantity: (productId: string, variantId: string, quantity: number) => void;
  setActiveVariant: (productId: string, variantId: string) => void;
}

export const useBundleStore = create<BundleState>()(
  persist(
    (set) => ({
      selections: buildInitialSelections(),
      activeVariants: buildInitialActiveVariants(),
      activeStep: 1,

      setActiveStep: (step) => set({ activeStep: step }),

      setVariantQuantity: (productId, variantId, quantity) =>
        set((state) => ({
          selections: {
            ...state.selections,
            [productId]: {
              ...(state.selections[productId] || {}),
              [variantId]: Math.max(0, quantity),
            },
          },
        })),

      setActiveVariant: (productId, variantId) =>
        set((state) => ({
          activeVariants: {
            ...state.activeVariants,
            [productId]: variantId,
          },
        })),
    }),
    {
      name: 'wyze-bundle-storage-v3',
    }
  )
);
