export interface Variant {
  id: string;
  label: string;
  color: string; // hex color for the swatch
  image: string; // image URL for this variant
}

export interface Product {
  id: string;
  name: string;
  description: string;
  badge?: string;
  learnMoreUrl?: string;
  variants?: Variant[];
  compareAtPrice?: number;
  price: number;
  priceNote?: string;
  image: string;
  category: 'cameras' | 'sensors' | 'accessories' | 'plan';
}

export interface Step {
  id: number;
  title: string;
  nextLabel: string;
  icon: string;
  products: Product[];
}

export const steps: Step[] = [
  {
    id: 1,
    title: 'Choose your cameras',
    nextLabel: 'Next: Choose your plan',
    icon: 'camera',
    products: [
      {
        id: 'wyze-cam-v4',
        name: 'Wyze Cam v4',
        description: 'The clearest Wyze Cam ever made.',
        badge: 'Save 22%',
        learnMoreUrl: '#',
        variants: [
          { id: 'wyze-cam-v4-white', label: 'White', color: '#e0e0e0', image: '/cam.png' },
          { id: 'wyze-cam-v4-grey',  label: 'Grey',  color: '#888888', image: '/gray_cam.png' },
          { id: 'wyze-cam-v4-black', label: 'Black', color: '#1a1a1a', image: '/black_cam.png' },
        ],
        compareAtPrice: 35.98,
        price: 27.98,
        image: '/cam.png',
        category: 'cameras',
      },
      {
        id: 'wyze-cam-pan-v3',
        name: 'Wyze Cam Pan v3',
        description: '360° pan and 180° tilt security camera.',
        badge: 'Save 12%',
        learnMoreUrl: '#',
        variants: [
          { id: 'wyze-cam-pan-v3-white', label: 'White', color: '#e0e0e0', image: '/cam_1.png' },
          { id: 'wyze-cam-pan-v3-black', label: 'Black', color: '#1a1a1a', image: '/black_cam_pan.png' },
        ],
        compareAtPrice: 28.99,
        price: 23.99,
        image: '/cam_1.png',
        category: 'cameras',
      },
      {
        id: 'wyze-cam-floodlight-v2',
        name: 'Wyze Cam Floodlight v2',
        description: '2K floodlight camera with a 160° wide-angle view for your garage.',
        badge: 'Save 22%',
        learnMoreUrl: '#',
        variants: [
          { id: 'wyze-cam-floodlight-v2-white', label: 'White', color: '#e0e0e0', image: '/cam_2.png' },
          { id: 'wyze-cam-floodlight-v2-black', label: 'Black', color: '#1a1a1a', image: '/black_floodlight.png' },
        ],
        compareAtPrice: 89.98,
        price: 69.98,
        image: '/cam_2.png',
        category: 'cameras',
      },
      {
        id: 'wyze-duo-cam-doorbell',
        name: 'Wyze Duo Cam Doorbell',
        description: 'Two cameras. Two views. Double the porch protection.',
        learnMoreUrl: '#',
        price: 69.98,
        image: '/cam_3.png',
        category: 'cameras',
      },
      {
        id: 'wyze-battery-cam-pro',
        name: 'Wyze Battery Cam Pro',
        description: 'Protect anywhere. See everything in 2.5K HDR. No power outlet or electrician needed.',
        learnMoreUrl: '#',
        variants: [
          { id: 'wyze-battery-cam-pro-white', label: 'White', color: '#e0e0e0', image: '/cam_4.png' },
          { id: 'wyze-battery-cam-pro-black', label: 'Black', color: '#1a1a1a', image: '/battery_black.png' },
        ],
        price: 89.98,
        image: '/cam_4.png',
        category: 'cameras',
      },
    ],
  },
  {
    id: 2,
    title: 'Choose your plan',
    nextLabel: 'Next: Choose your sensors',
    icon: 'shield',
    products: [
      {
        id: 'cam-unlimited',
        name: 'Cam Unlimited',
        description: 'Unlimited cameras, 14-day cloud storage, AI detection.',
        badge: 'Most Popular',
        learnMoreUrl: '#',
        compareAtPrice: 12.99,
        price: 9.99,
        priceNote: '/mo',
        image: '/dis.png',
        category: 'plan',
      },
      {
        id: 'cam-plus',
        name: 'Cam Plus',
        description: 'AI detections with 14-day cloud video storage per camera.',
        learnMoreUrl: '#',
        price: 1.99,
        priceNote: '/mo',
        image: '/dis.png',
        category: 'plan',
      },
    ],
  },
  {
    id: 3,
    title: 'Choose your sensors',
    nextLabel: 'Next: Add extra protection',
    icon: 'sensors',
    products: [
      {
        id: 'wyze-sense-motion-sensor',
        name: 'Wyze Sense Motion Sensor',
        description: 'Detect motion in any room up to 30 feet away.',
        learnMoreUrl: '#',
        // qty 2 → $59.98 → per unit $29.99
        price: 29.99,
        image: '/sensor.png',
        category: 'sensors',
      },
      {
        id: 'wyze-sense-hub',
        name: 'Wyze Sense Hub (Required)',
        description: 'The brains of your Wyze security system.',
        learnMoreUrl: '#',
        compareAtPrice: 29.92,
        price: 0,
        image: '/sensor_hub.png',
        category: 'sensors',
      },
      {
        id: 'wyze-sense-entry-sensor',
        name: 'Wyze Sense Entry Sensor',
        description: 'Know when doors and windows open.',
        learnMoreUrl: '#',
        price: 7.99,
        image: '/sensor.png',
        category: 'sensors',
      },
    ],
  },
  {
    id: 4,
    title: 'Add extra protection',
    nextLabel: 'Go to Review',
    icon: 'protection',
    products: [
      {
        id: 'wyze-microsd-256gb',
        name: 'Wyze MicroSD Card (256GB)',
        description: 'Store more footage locally with 256GB storage.',
        learnMoreUrl: '#',
        // qty 2 → $41.96 → per unit $20.98
        price: 20.98,
        image: '/microSD.png',
        category: 'accessories',
      },
      {
        id: 'wyze-cam-outdoor-v2',
        name: 'Wyze Cam Outdoor v2',
        description: 'Weatherproof wireless outdoor camera.',
        learnMoreUrl: '#',
        price: 49.98,
        image: '/cam_2.png',
        category: 'accessories',
      },
    ],
  },
];

/**
 * Pre-populated selections that reproduce the design's initial loaded state.
 * Initial totals: Compare $238.81 | Total $187.89 | Savings $50.92
 */
export const initialSelections: Record<string, { variantId: string; quantity: number }[]> = {
  'wyze-cam-v4':               [{ variantId: 'wyze-cam-v4-white',         quantity: 1 }],
  'wyze-cam-pan-v3':           [{ variantId: 'wyze-cam-pan-v3-white',     quantity: 2 }],
  'wyze-sense-motion-sensor':  [{ variantId: 'wyze-sense-motion-sensor',  quantity: 2 }],
  'wyze-sense-hub':            [{ variantId: 'wyze-sense-hub',            quantity: 1 }],
  'wyze-microsd-256gb':        [{ variantId: 'wyze-microsd-256gb',        quantity: 2 }],
  'cam-unlimited':             [{ variantId: 'cam-unlimited',             quantity: 1 }],
};
