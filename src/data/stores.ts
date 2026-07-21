export interface Store {
  id: string;
  name: string;
  logo: string;
  trustScore: number;
  featuredOffer: string;
  makingChargeStarts: string;
  warranty: string;
  exchangePolicy: string;
  buybackPolicy: string;
  affiliateCode: string;
  websiteUrl: string;
}

export const STORES: Store[] = [
  {
    id: 'tanishq',
    name: 'Tanishq',
    logo: 'https://images.unsplash.com/photo-1611591475285-a36ad5e14393?w=100&auto=format&fit=crop&q=80',
    trustScore: 4.9,
    featuredOffer: 'Up to 20% Off on Making Charges',
    makingChargeStarts: '8%',
    warranty: 'Lifetime Maintenance Guarantee',
    exchangePolicy: '100% Old Gold Exchange Value',
    buybackPolicy: '97% Benchmark Gold Rate Cash/Bank Return',
    affiliateCode: 'JC_TANISHQ',
    websiteUrl: 'https://www.tanishq.co.in'
  },
  {
    id: 'kalyan',
    name: 'Kalyan Jewellers',
    logo: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=100&auto=format&fit=crop&q=80',
    trustScore: 4.8,
    featuredOffer: 'Flat ₹500 Off/Gram on Gold Jewellery',
    makingChargeStarts: '7%',
    warranty: '4-Level Hallmark Assured Guarantee',
    exchangePolicy: '100% Exchange Value for 22K/24K',
    buybackPolicy: '95% Cash Value on Certified Diamonds',
    affiliateCode: 'JC_KALYAN',
    websiteUrl: 'https://www.kalyanjewellers.net'
  },
  {
    id: 'malabar',
    name: 'Malabar Gold & Diamonds',
    logo: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=100&auto=format&fit=crop&q=80',
    trustScore: 4.9,
    featuredOffer: '0% Making Charge on Selected Collections',
    makingChargeStarts: '4.9%',
    warranty: '10-Year Free Product Insurance & Maintenance',
    exchangePolicy: 'Zero Deduction Gold Exchange',
    buybackPolicy: 'Buyback Guarantee with 98% Purity Index',
    affiliateCode: 'JC_MALABAR',
    websiteUrl: 'https://www.malabargoldanddiamonds.com'
  },
  {
    id: 'joyalukkas',
    name: 'Joyalukkas',
    logo: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=100&auto=format&fit=crop&q=80',
    trustScore: 4.7,
    featuredOffer: 'Free Silver Coin with Every Gold Purchase',
    makingChargeStarts: '6%',
    warranty: 'International Guarantee & Hallmarking',
    exchangePolicy: 'Exchange any brand gold at market rate',
    buybackPolicy: '96% Buyback on Market Value',
    affiliateCode: 'JC_JOYALUKKAS',
    websiteUrl: 'https://www.joyalukkas.in'
  },
  {
    id: 'caratlane',
    name: 'CaratLane (A Tanishq Partnership)',
    logo: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=100&auto=format&fit=crop&q=80',
    trustScore: 4.9,
    featuredOffer: 'Flat 15% Off on Solitaire & Diamond Rings',
    makingChargeStarts: '10%',
    warranty: '15-Day Money Back & Lifetime Exchange',
    exchangePolicy: '100% Exchange Value across all stores',
    buybackPolicy: '90% Lifetime Cash Buyback',
    affiliateCode: 'JC_CARATLANE',
    websiteUrl: 'https://www.caratlane.com'
  },
  {
    id: 'bluestone',
    name: 'BlueStone',
    logo: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=100&auto=format&fit=crop&q=80',
    trustScore: 4.8,
    featuredOffer: 'Try at Home Service + 10% Extra Discount',
    makingChargeStarts: '8.5%',
    warranty: '30-Day Money Back Guarantee',
    exchangePolicy: '100% Exchange Value on Gold & Diamonds',
    buybackPolicy: '90% Cash Refund Policy',
    affiliateCode: 'JC_BLUESTONE',
    websiteUrl: 'https://www.bluestone.com'
  },
  {
    id: 'grt',
    name: 'GRT Jewellers',
    logo: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=100&auto=format&fit=crop&q=80',
    trustScore: 4.8,
    featuredOffer: 'Special Monthly Gold Savings Plan Bonus',
    makingChargeStarts: '5%',
    warranty: 'Traditional Craftsmanship Certificate',
    exchangePolicy: '100% Exchange for BIS Hallmark Gold',
    buybackPolicy: '95% Cash refund on bullion rate',
    affiliateCode: 'JC_GRT',
    websiteUrl: 'https://www.grtjewels.com'
  },
  {
    id: 'lalitha',
    name: 'Lalitha Jewellery',
    logo: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=100&auto=format&fit=crop&q=80',
    trustScore: 4.6,
    featuredOffer: 'Lowest Wholesale Making Charges in India',
    makingChargeStarts: '1%',
    warranty: 'BIS 916 Hallmarked Assurance',
    exchangePolicy: 'Equal Weight Gold Exchange',
    buybackPolicy: 'Market Rate Buyback Guarantee',
    affiliateCode: 'JC_LALITHA',
    websiteUrl: 'https://www.lalithajewellery.com'
  },
  {
    id: 'bhima',
    name: 'Bhima Jewellers',
    logo: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=100&auto=format&fit=crop&q=80',
    trustScore: 4.7,
    featuredOffer: 'Zero Loss on Weight Exchange Program',
    makingChargeStarts: '6.5%',
    warranty: 'Legacy Trust & Purity Certification',
    exchangePolicy: 'Full Weight Exchange Value',
    buybackPolicy: '96% Market rate refund',
    affiliateCode: 'JC_BHIMA',
    websiteUrl: 'https://www.bhimajewellers.com'
  },
  {
    id: 'png',
    name: 'PNG Jewellers',
    logo: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=100&auto=format&fit=crop&q=80',
    trustScore: 4.7,
    featuredOffer: 'Royal Maharashtrian Collection 15% Off',
    makingChargeStarts: '7.5%',
    warranty: 'Certified Heritage Hallmark',
    exchangePolicy: '100% Purity-based Gold Exchange',
    buybackPolicy: '95% Cash Value',
    affiliateCode: 'JC_PNG',
    websiteUrl: 'https://www.pngjewellers.com'
  },
  {
    id: 'senco',
    name: 'Senco Gold & Diamonds',
    logo: 'https://images.unsplash.com/photo-1611591475285-a36ad5e14393?w=100&auto=format&fit=crop&q=80',
    trustScore: 4.6,
    featuredOffer: 'Up to 25% Off on Diamond Making Charges',
    makingChargeStarts: '8%',
    warranty: 'Everlasting Glow Guarantee',
    exchangePolicy: '100% Exchange on Certified Diamonds',
    buybackPolicy: '90% Lifetime Cash Buyback',
    affiliateCode: 'JC_SENCO',
    websiteUrl: 'https://sencogoldanddiamonds.com'
  },
  {
    id: 'candere',
    name: 'Candere by Kalyan Jewellers',
    logo: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=100&auto=format&fit=crop&q=80',
    trustScore: 4.8,
    featuredOffer: 'Double Gold Rate Protection Offer',
    makingChargeStarts: '7%',
    warranty: 'Kalyan Trust Certificate & Free Shipping',
    exchangePolicy: '100% Lifetime Exchange',
    buybackPolicy: '90% Refund Value',
    affiliateCode: 'JC_CANDERE',
    websiteUrl: 'https://www.candere.com'
  },
  {
    id: 'reliance',
    name: 'Reliance Jewels',
    logo: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=100&auto=format&fit=crop&q=80',
    trustScore: 4.7,
    featuredOffer: 'Flat 20% Off on Gold & Diamond Jewellery',
    makingChargeStarts: '6.9%',
    warranty: 'Zero Wastage Policy on Selected Items',
    exchangePolicy: '100% Old Gold Exchange Value',
    buybackPolicy: '96% Market rate cash return',
    affiliateCode: 'JC_RELIANCE',
    websiteUrl: 'https://www.reliancejewels.com'
  },
  {
    id: 'pcj',
    name: 'PC Jeweller',
    logo: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=100&auto=format&fit=crop&q=80',
    trustScore: 4.5,
    featuredOffer: 'Flat 30% Off on Diamond Value',
    makingChargeStarts: '7.9%',
    warranty: 'Hallmarked 100% Certified Purity',
    exchangePolicy: 'Lifetime Exchange Warranty',
    buybackPolicy: '90% Cash Buyback Policy',
    affiliateCode: 'JC_PCJ',
    websiteUrl: 'https://www.pcjeweller.com'
  }
];
