# Wyze Security Bundle Builder

A React prototype of a multi-step security bundle builder with a live review panel — built to match the Wyze Figma design spec.

---

## Run instructions

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build
```

Requires Node.js ≥ 18.

---

## Stack

- **React 18** + **TypeScript**
- **Vite** (dev server + bundler)
- **Tailwind CSS** (utility-first styling)
- **Zustand** (state management + persistence via `zustand/middleware/persist`)
- **lucide-react** (chevron icons)

---

## Architecture

```
src/
├── App.tsx                   # Two-column layout shell
├── data/products.ts          # All product data (JSON-like TypeScript)
├── store/bundleStore.ts      # Zustand store: selections, active variants, active step
└── components/
    ├── BuilderPanel.tsx      # Renders the 4 accordion steps
    ├── AccordionStep.tsx     # Single accordion step + product grid
    ├── ProductCard.tsx       # Product card: badge, image, variants, stepper, price
    ├── VariantSelector.tsx   # Color chip row
    ├── QuantityStepper.tsx   # − N + control (sm / md sizes)
    ├── ReviewPanel.tsx       # Live summary panel (sticky on desktop)
    └── icons/StepIcon.tsx    # SVG icons for each step
```

---

## Key decisions

**Data-driven rendering** — All products live in `src/data/products.ts`. Adding or removing a product requires only a data change; no component markup changes are needed.

**Per-variant quantity tracking** — Each color variant of a product holds its own quantity in the store (`selections[productId][variantId]`). Switching the active variant updates the stepper display without touching the quantities of other variants. All variants with qty > 0 appear as separate line items in the review panel.

**Zustand + persist** — The entire bundle state (selections, active step, active variants) is persisted to `localStorage` under the key `wyze-bundle-storage` via Zustand's built-in `persist` middleware. "Save my system for later" is effectively automatic — the state is always current. The button gives the user explicit confirmation feedback.

**Price consistency** — Product prices are set so the initial pre-loaded state reproduces the design's exact totals:
- Compare total: **$238.81**
- Actual total: **$187.89**
- Savings: **$50.92**

The compare total uses `compareAtPrice × qty` where available, falling back to `price × qty`. Shipping ($5.99 → FREE) is shown as its own line and excluded from both totals.

**Responsive layout** — Desktop: two-column (builder left, sticky review panel right). Tablet/mobile: single column, review panel stacks below the builder. The product card grid switches between 2 and 3 columns depending on viewport.

---

## Tradeoffs / what wasn't finished

- **Product images** are placeholder URLs (`placehold.co`). Real Wyze product images would need to be sourced from the Wyze CDN or included as local assets.
- **Plan step** shows plan cards using the same `ProductCard` component as cameras/sensors. In the real product this would likely be a radio-select or toggle UI since only one plan can be active.
- **Financing amount** (`as low as $19.19/mo`) is static. In production this would be calculated from the total using a financing API.
- **Checkout** shows a brief "✓ Order Placed!" confirmation. No routing or actual order flow is implemented.
- **Accessibility** — ARIA labels are present on interactive controls; full WCAG compliance would require assistive-technology testing.
