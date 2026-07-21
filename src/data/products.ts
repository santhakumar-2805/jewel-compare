export interface ProductStoreListing {
  storeId: string;
  storeName: string;
  price: number;
  originalPrice: number;
  discountPct: number;
  makingChargesPct: number;
  makingChargesAmount: number;
  gstAmount: number;
  totalPrice: number;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  inStock: boolean;
  affiliateUrl: string;
  offers: string[];
}

export interface Product {
  id: string;
  title: string;
  category: 'Gold Ring' | 'Chain' | 'Necklace' | 'Bracelet' | 'Earrings' | 'Bangles' | 'Pendant' | 'Nose Pin' | 'Diamond Ring' | 'Platinum Ring' | 'Silver Items';
  metal: 'Gold' | 'Diamond' | 'Platinum' | 'Silver';
  purity: '18K' | '22K' | '24K' | '925 Silver' | '950 Platinum';
  weightGrams: number;
  gender: 'Women' | 'Men' | 'Kids' | 'Unisex';
  occasion: 'Bridal' | 'Daily Wear' | 'Festive' | 'Gifting' | 'Engagement';
  stoneType: 'Solitaire Diamond' | 'Cluster Diamond' | 'Ruby' | 'Emerald' | 'Sapphire' | 'None' | 'CZ Stone';
  image: string;
  secondaryImages?: string[];
  trending: boolean;
  featured: boolean;
  priceHistory: { date: string; price: number }[];
  storeListings: ProductStoreListing[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    title: 'Royal Heritage 22K Floral Gold Necklace Set',
    category: 'Necklace',
    metal: 'Gold',
    purity: '22K',
    weightGrams: 28.5,
    gender: 'Women',
    occasion: 'Bridal',
    stoneType: 'Ruby',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1611591475285-a36ad5e14393?w=600&auto=format&fit=crop&q=80'
    ],
    trending: true,
    featured: true,
    priceHistory: [
      { date: '1 Month Ago', price: 215000 },
      { date: '2 Weeks Ago', price: 212000 },
      { date: '1 Week Ago', price: 209500 },
      { date: 'Today', price: 206800 }
    ],
    storeListings: [
      {
        storeId: 'tanishq',
        storeName: 'Tanishq',
        price: 206800,
        originalPrice: 228000,
        discountPct: 9.3,
        makingChargesPct: 10,
        makingChargesAmount: 19294,
        gstAmount: 6023,
        totalPrice: 206800,
        rating: 4.9,
        reviewCount: 342,
        deliveryTime: '2-3 Business Days',
        inStock: true,
        affiliateUrl: 'https://www.tanishq.co.in/product/heritage-necklace?aff=JC_TNQ',
        offers: ['Flat ₹500 Off/Gram', 'Free Hallmark Certification']
      },
      {
        storeId: 'kalyan',
        storeName: 'Kalyan Jewellers',
        price: 209500,
        originalPrice: 228000,
        discountPct: 8.1,
        makingChargesPct: 12,
        makingChargesAmount: 23153,
        gstAmount: 6101,
        totalPrice: 209500,
        rating: 4.8,
        reviewCount: 218,
        deliveryTime: '3-4 Business Days',
        inStock: true,
        affiliateUrl: 'https://www.kalyanjewellers.net/product/floral-necklace?aff=JC_KLY',
        offers: ['100% Old Gold Exchange Value']
      },
      {
        storeId: 'malabar',
        storeName: 'Malabar Gold & Diamonds',
        price: 204900,
        originalPrice: 228000,
        discountPct: 10.1,
        makingChargesPct: 8,
        makingChargesAmount: 15435,
        gstAmount: 5967,
        totalPrice: 204900,
        rating: 4.9,
        reviewCount: 412,
        deliveryTime: '1-2 Business Days',
        inStock: true,
        affiliateUrl: 'https://www.malabargoldanddiamonds.com/product/necklace-22k?aff=JC_MAL',
        offers: ['0% Making Charges Bonus Offer', 'Free Insurance']
      }
    ]
  },
  {
    id: 'prod-2',
    title: 'Celeste 1 Carat Solitaire Diamond Ring (VVS1, E-Color)',
    category: 'Diamond Ring',
    metal: 'Diamond',
    purity: '18K',
    weightGrams: 4.2,
    gender: 'Women',
    occasion: 'Engagement',
    stoneType: 'Solitaire Diamond',
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&auto=format&fit=crop&q=80',
    trending: true,
    featured: true,
    priceHistory: [
      { date: '1 Month Ago', price: 145000 },
      { date: '2 Weeks Ago', price: 139000 },
      { date: '1 Week Ago', price: 136000 },
      { date: 'Today', price: 132000 }
    ],
    storeListings: [
      {
        storeId: 'caratlane',
        storeName: 'CaratLane',
        price: 132000,
        originalPrice: 155000,
        discountPct: 14.8,
        makingChargesPct: 12,
        makingChargesAmount: 14126,
        gstAmount: 3844,
        totalPrice: 132000,
        rating: 4.9,
        reviewCount: 529,
        deliveryTime: 'Same Day Dispatch',
        inStock: true,
        affiliateUrl: 'https://www.caratlane.com/product/solitaire-ring?aff=JC_CRL',
        offers: ['Flat 15% Off on Solitaires', 'Try @ Home Free']
      },
      {
        storeId: 'bluestone',
        storeName: 'BlueStone',
        price: 134500,
        originalPrice: 155000,
        discountPct: 13.2,
        makingChargesPct: 14,
        makingChargesAmount: 16478,
        gstAmount: 3917,
        totalPrice: 134500,
        rating: 4.8,
        reviewCount: 310,
        deliveryTime: '2 Business Days',
        inStock: true,
        affiliateUrl: 'https://www.bluestone.com/product/solitaire-ring?aff=JC_BLU',
        offers: ['30-Day Cash Back Guarantee']
      },
      {
        storeId: 'tanishq',
        storeName: 'Tanishq Mia',
        price: 139900,
        originalPrice: 155000,
        discountPct: 9.7,
        makingChargesPct: 15,
        makingChargesAmount: 18247,
        gstAmount: 4074,
        totalPrice: 139900,
        rating: 4.9,
        reviewCount: 188,
        deliveryTime: '2-3 Business Days',
        inStock: true,
        affiliateUrl: 'https://www.tanishq.co.in/product/mia-solitaire?aff=JC_TNQ',
        offers: ['Tanishq Certified IGI Certificate']
      }
    ]
  },
  {
    id: 'prod-3',
    title: 'Eternal Platinum Band Ring for Men (950 Purity)',
    category: 'Platinum Ring',
    metal: 'Platinum',
    purity: '950 Platinum',
    weightGrams: 7.8,
    gender: 'Men',
    occasion: 'Daily Wear',
    stoneType: 'None',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80',
    trending: false,
    featured: true,
    priceHistory: [
      { date: '1 Month Ago', price: 34000 },
      { date: '2 Weeks Ago', price: 32500 },
      { date: '1 Week Ago', price: 31800 },
      { date: 'Today', price: 31200 }
    ],
    storeListings: [
      {
        storeId: 'joyalukkas',
        storeName: 'Joyalukkas',
        price: 31200,
        originalPrice: 36000,
        discountPct: 13.3,
        makingChargesPct: 10,
        makingChargesAmount: 2527,
        gstAmount: 908,
        totalPrice: 31200,
        rating: 4.7,
        reviewCount: 145,
        deliveryTime: '2-3 Days',
        inStock: true,
        affiliateUrl: 'https://www.joyalukkas.in/product/platinum-band-men?aff=JC_JOY',
        offers: ['Free Engraving Included']
      },
      {
        storeId: 'malabar',
        storeName: 'Malabar Gold',
        price: 32100,
        originalPrice: 36000,
        discountPct: 10.8,
        makingChargesPct: 12,
        makingChargesAmount: 3033,
        gstAmount: 934,
        totalPrice: 32100,
        rating: 4.8,
        reviewCount: 96,
        deliveryTime: '1-2 Days',
        inStock: true,
        affiliateUrl: 'https://www.malabargoldanddiamonds.com/product/platinum-men?aff=JC_MAL',
        offers: ['Platinum Guild International Certified']
      }
    ]
  },
  {
    id: 'prod-4',
    title: 'Classic 22K Solid Gold Rope Chain (50cm)',
    category: 'Chain',
    metal: 'Gold',
    purity: '22K',
    weightGrams: 16.2,
    gender: 'Unisex',
    occasion: 'Daily Wear',
    stoneType: 'None',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&auto=format&fit=crop&q=80',
    trending: true,
    featured: false,
    priceHistory: [
      { date: '1 Month Ago', price: 121000 },
      { date: '2 Weeks Ago', price: 118500 },
      { date: '1 Week Ago', price: 117200 },
      { date: 'Today', price: 116400 }
    ],
    storeListings: [
      {
        storeId: 'grt',
        storeName: 'GRT Jewellers',
        price: 116400,
        originalPrice: 126000,
        discountPct: 7.6,
        makingChargesPct: 5,
        makingChargesAmount: 5483,
        gstAmount: 3390,
        totalPrice: 116400,
        rating: 4.9,
        reviewCount: 489,
        deliveryTime: '2 Days',
        inStock: true,
        affiliateUrl: 'https://www.grtjewels.com/product/gold-rope-chain?aff=JC_GRT',
        offers: ['Lowest Making Charge Guarantee']
      },
      {
        storeId: 'lalitha',
        storeName: 'Lalitha Jewellery',
        price: 114200,
        originalPrice: 126000,
        discountPct: 9.3,
        makingChargesPct: 3,
        makingChargesAmount: 3290,
        gstAmount: 3326,
        totalPrice: 114200,
        rating: 4.7,
        reviewCount: 612,
        deliveryTime: '3-5 Days',
        inStock: true,
        affiliateUrl: 'https://www.lalithajewellery.com/product/gold-rope-chain?aff=JC_LAL',
        offers: ['Wholesale Making Charge @ 3%']
      },
      {
        storeId: 'tanishq',
        storeName: 'Tanishq',
        price: 119800,
        originalPrice: 126000,
        discountPct: 4.9,
        makingChargesPct: 8,
        makingChargesAmount: 8774,
        gstAmount: 3489,
        totalPrice: 119800,
        rating: 4.9,
        reviewCount: 820,
        deliveryTime: '1-2 Days',
        inStock: true,
        affiliateUrl: 'https://www.tanishq.co.in/product/rope-chain-22k?aff=JC_TNQ',
        offers: ['Lifetime Free Polishing']
      }
    ]
  },
  {
    id: 'prod-5',
    title: 'Traditional Antique Peacock 22K Gold Bangles (Set of 2)',
    category: 'Bangles',
    metal: 'Gold',
    purity: '22K',
    weightGrams: 36.4,
    gender: 'Women',
    occasion: 'Bridal',
    stoneType: 'Emerald',
    image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=600&auto=format&fit=crop&q=80',
    trending: true,
    featured: true,
    priceHistory: [
      { date: '1 Month Ago', price: 275000 },
      { date: '2 Weeks Ago', price: 268000 },
      { date: '1 Week Ago', price: 264000 },
      { date: 'Today', price: 261800 }
    ],
    storeListings: [
      {
        storeId: 'bhima',
        storeName: 'Bhima Jewellers',
        price: 261800,
        originalPrice: 288000,
        discountPct: 9.0,
        makingChargesPct: 6.5,
        makingChargesAmount: 16017,
        gstAmount: 7625,
        totalPrice: 261800,
        rating: 4.8,
        reviewCount: 177,
        deliveryTime: '3 Days',
        inStock: true,
        affiliateUrl: 'https://www.bhimajewellers.com/product/peacock-bangles?aff=JC_BHM',
        offers: ['Zero Weight Loss Guarantee']
      },
      {
        storeId: 'png',
        storeName: 'PNG Jewellers',
        price: 265400,
        originalPrice: 288000,
        discountPct: 7.8,
        makingChargesPct: 8,
        makingChargesAmount: 19711,
        gstAmount: 7730,
        totalPrice: 265400,
        rating: 4.7,
        reviewCount: 124,
        deliveryTime: '2 Days',
        inStock: true,
        affiliateUrl: 'https://www.pngjewellers.com/product/antiquegoldbangles?aff=JC_PNG',
        offers: ['Royal Heritage Collection Discount']
      }
    ]
  },
  {
    id: 'prod-6',
    title: 'Divine Ganesha 24K Pure Gold Foil Pendant (999 Purity)',
    category: 'Pendant',
    metal: 'Gold',
    purity: '24K',
    weightGrams: 5.0,
    gender: 'Unisex',
    occasion: 'Festive',
    stoneType: 'None',
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&auto=format&fit=crop&q=80',
    trending: false,
    featured: false,
    priceHistory: [
      { date: '1 Month Ago', price: 40500 },
      { date: '2 Weeks Ago', price: 39500 },
      { date: '1 Week Ago', price: 39100 },
      { date: 'Today', price: 38800 }
    ],
    storeListings: [
      {
        storeId: 'senco',
        storeName: 'Senco Gold',
        price: 38800,
        originalPrice: 42000,
        discountPct: 7.6,
        makingChargesPct: 5,
        makingChargesAmount: 1846,
        gstAmount: 1130,
        totalPrice: 38800,
        rating: 4.8,
        reviewCount: 230,
        deliveryTime: '2-4 Days',
        inStock: true,
        affiliateUrl: 'https://sencogoldanddiamonds.com/product/ganesha-pendant?aff=JC_SNC',
        offers: ['Free Gift Box Included']
      },
      {
        storeId: 'candere',
        storeName: 'Candere by Kalyan',
        price: 39400,
        originalPrice: 42000,
        discountPct: 6.1,
        makingChargesPct: 6.5,
        makingChargesAmount: 2400,
        gstAmount: 1147,
        totalPrice: 39400,
        rating: 4.9,
        reviewCount: 315,
        deliveryTime: '1-2 Days',
        inStock: true,
        affiliateUrl: 'https://www.candere.com/product/gold-ganesha-pendant?aff=JC_CND',
        offers: ['Double Gold Rate Protection']
      }
    ]
  },
  {
    id: 'prod-7',
    title: 'Sterling 925 Silver Antique Oxidized Anklet (Payal)',
    category: 'Silver Items',
    metal: 'Silver',
    purity: '925 Silver',
    weightGrams: 42.0,
    gender: 'Women',
    occasion: 'Daily Wear',
    stoneType: 'None',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&auto=format&fit=crop&q=80',
    trending: true,
    featured: false,
    priceHistory: [
      { date: '1 Month Ago', price: 4500 },
      { date: '2 Weeks Ago', price: 4300 },
      { date: '1 Week Ago', price: 4150 },
      { date: 'Today', price: 4050 }
    ],
    storeListings: [
      {
        storeId: 'bluestone',
        storeName: 'BlueStone Silver',
        price: 4050,
        originalPrice: 4800,
        discountPct: 15.6,
        makingChargesPct: 5,
        makingChargesAmount: 192,
        gstAmount: 117,
        totalPrice: 4050,
        rating: 4.8,
        reviewCount: 410,
        deliveryTime: '2 Days',
        inStock: true,
        affiliateUrl: 'https://www.bluestone.com/product/silver-anklet?aff=JC_BLU',
        offers: ['Flat ₹200 Off on First Order']
      },
      {
        storeId: 'grt',
        storeName: 'GRT Silver',
        price: 3950,
        originalPrice: 4800,
        discountPct: 17.7,
        makingChargesPct: 3,
        makingChargesAmount: 115,
        gstAmount: 115,
        totalPrice: 3950,
        rating: 4.9,
        reviewCount: 680,
        deliveryTime: '1-3 Days',
        inStock: true,
        affiliateUrl: 'https://www.grtjewels.com/product/silver-anklet-payal?aff=JC_GRT',
        offers: ['Hallmarked 92.5 Fine Silver Guarantee']
      }
    ]
  },
  {
    id: 'prod-8',
    title: 'Cute 18K Yellow Gold Little Princess Earrings for Kids',
    category: 'Earrings',
    metal: 'Gold',
    purity: '18K',
    weightGrams: 2.1,
    gender: 'Kids',
    occasion: 'Gifting',
    stoneType: 'CZ Stone',
    image: 'https://images.unsplash.com/photo-1611591475285-a36ad5e14393?w=600&auto=format&fit=crop&q=80',
    trending: false,
    featured: false,
    priceHistory: [
      { date: '1 Month Ago', price: 15200 },
      { date: '2 Weeks Ago', price: 14800 },
      { date: '1 Week Ago', price: 14400 },
      { date: 'Today', price: 13950 }
    ],
    storeListings: [
      {
        storeId: 'caratlane',
        storeName: 'CaratLane Kids',
        price: 13950,
        originalPrice: 16000,
        discountPct: 12.8,
        makingChargesPct: 10,
        makingChargesAmount: 1163,
        gstAmount: 406,
        totalPrice: 13950,
        rating: 4.9,
        reviewCount: 198,
        deliveryTime: '1 Business Day',
        inStock: true,
        affiliateUrl: 'https://www.caratlane.com/product/kids-gold-earrings?aff=JC_CRL',
        offers: ['Child-safe Screw Back Design']
      },
      {
        storeId: 'tanishq',
        storeName: 'Tanishq Kids',
        price: 14400,
        originalPrice: 16000,
        discountPct: 10.0,
        makingChargesPct: 12,
        makingChargesAmount: 1395,
        gstAmount: 419,
        totalPrice: 14400,
        rating: 4.8,
        reviewCount: 142,
        deliveryTime: '2 Business Days',
        inStock: true,
        affiliateUrl: 'https://www.tanishq.co.in/product/kids-earrings?aff=JC_TNQ',
        offers: ['Hypoallergenic Nickel-Free Gold']
      }
    ]
  },
  {
    id: 'prod-9',
    title: 'Dainty 18K Gold & Single Diamond Nose Pin',
    category: 'Nose Pin',
    metal: 'Diamond',
    purity: '18K',
    weightGrams: 0.8,
    gender: 'Women',
    occasion: 'Daily Wear',
    stoneType: 'Solitaire Diamond',
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&auto=format&fit=crop&q=80',
    trending: false,
    featured: false,
    priceHistory: [
      { date: '1 Month Ago', price: 7800 },
      { date: '2 Weeks Ago', price: 7400 },
      { date: '1 Week Ago', price: 7200 },
      { date: 'Today', price: 6999 }
    ],
    storeListings: [
      {
        storeId: 'candere',
        storeName: 'Candere by Kalyan',
        price: 6999,
        originalPrice: 8500,
        discountPct: 17.6,
        makingChargesPct: 15,
        makingChargesAmount: 664,
        gstAmount: 203,
        totalPrice: 6999,
        rating: 4.9,
        reviewCount: 850,
        deliveryTime: 'Same Day Dispatch',
        inStock: true,
        affiliateUrl: 'https://www.candere.com/product/diamond-nose-pin?aff=JC_CND',
        offers: ['Certified Real Diamond Certificate']
      },
      {
        storeId: 'bluestone',
        storeName: 'BlueStone',
        price: 7250,
        originalPrice: 8500,
        discountPct: 14.7,
        makingChargesPct: 16,
        makingChargesAmount: 744,
        gstAmount: 211,
        totalPrice: 7250,
        rating: 4.8,
        reviewCount: 610,
        deliveryTime: '2 Days',
        inStock: true,
        affiliateUrl: 'https://www.bluestone.com/product/diamond-nose-pin?aff=JC_BLU',
        offers: ['Easy Return Policy']
      }
    ]
  }
];
