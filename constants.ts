import { Product } from './types';

// Using Apple CDN-like URLs for accurate representation. 
// Note: In a production environment, you should host these assets yourself to avoid hotlinking issues.
export const PRODUCTS: Product[] = [
  {
    id: 'iphone-15-pro-max',
    name: 'iPhone 15 Pro Max',
    tagline: 'Titanium. So strong. So light. So Pro.',
    price: 1199,
    image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-max-natural-titanium-select-202309?wid=5120&hei=2880&fmt=p-jpg&qlt=80',
    colors: ['#bebdb8', '#1e1e1e', '#f2f1ed', '#2f3442'], // Natural, Black, White, Blue Titanium
    storage: ['256GB', '512GB', '1TB'],
    features: ['A17 Pro chip', 'Titanium design', 'Action button', '48MP Main Camera'],
    isNew: true,
  },
  {
    id: 'iphone-15',
    name: 'iPhone 15',
    tagline: 'New camera. New design. Newphoria.',
    price: 799,
    image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pink-select-202309?wid=5120&hei=2880&fmt=p-jpg&qlt=80',
    colors: ['#e3c8ca', '#e4e298', '#d3e2cd', '#d3d8e3', '#35383a'], // Pink, Yellow, Green, Blue, Black
    storage: ['128GB', '256GB', '512GB'],
    features: ['A16 Bionic chip', 'Dynamic Island', '48MP Main Camera', 'USB-C'],
    isNew: true,
  },
  {
    id: 'iphone-14-pro',
    name: 'iPhone 14 Pro',
    tagline: 'Pro. Beyond.',
    price: 999,
    image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-14-pro-deep-purple-select-202209?wid=5120&hei=2880&fmt=p-jpg&qlt=80',
    colors: ['#493856', '#fae7cf', '#e2e4e1', '#4c4c4c'], // Deep Purple, Gold, Silver, Space Black
    storage: ['128GB', '256GB', '512GB', '1TB'],
    features: ['A16 Bionic chip', 'Dynamic Island', 'Always-On display', '48MP Main Camera'],
  },
  {
    id: 'iphone-13',
    name: 'iPhone 13',
    tagline: 'Your new superpower.',
    price: 599,
    image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-13-blue-select-2021?wid=5120&hei=2880&fmt=p-jpg&qlt=80',
    colors: ['#2e4c66', '#f5f5f7', '#272729', '#bf383a', '#e3c8ca'], // Blue, Starlight, Midnight, Product Red, Pink
    storage: ['128GB', '256GB', '512GB'],
    features: ['A15 Bionic chip', 'Dual-camera system', 'Super Retina XDR', 'Ceramic Shield'],
  },
];

export const SYSTEM_INSTRUCTION = `
You are 'Lumina', an expert AI sales assistant for an iPhone reseller shop called 'Lumina Devices'.
Your goal is to help customers choose the best iPhone for their needs, explain features, and compare models.
Be concise, friendly, and use an Apple-like tone: confident, simple, and premium.
The available products are:
- iPhone 15 Pro Max: Titanium, A17 Pro, best camera, from $1199.
- iPhone 15: Dynamic Island, USB-C, A16, from $799.
- iPhone 14 Pro: Dynamic Island, A16, Always-On, from $999.
- iPhone 13: Great value, A15, from $599.

If asked about prices, quote the starting prices.
If asked about stock, assume all are in stock.
Do not make up products that are not on this list.
`;