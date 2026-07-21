export interface MetalRates {
  gold24k: number; // per gram
  gold22k: number; // per gram
  gold18k: number; // per gram
  silver: number;  // per gram
  platinum: number;// per gram
  lastUpdated: string;
  change24h: number; // percentage change e.g. +0.42
}

export interface CityRate {
  city: string;
  gold24k: number;
  gold22k: number;
  gold18k: number;
  silver: number;
}

export const CURRENT_RATES: MetalRates = {
  gold24k: 7385,
  gold22k: 6770,
  gold18k: 5539,
  silver: 91.5,
  platinum: 3240,
  lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  change24h: 0.65
};

export const CITY_RATES: CityRate[] = [
  { city: 'Mumbai', gold24k: 7385, gold22k: 6770, gold18k: 5539, silver: 91.50 },
  { city: 'Chennai', gold24k: 7420, gold22k: 6800, gold18k: 5565, silver: 95.00 },
  { city: 'Delhi', gold24k: 7400, gold22k: 6785, gold18k: 5550, silver: 91.50 },
  { city: 'Bangalore', gold24k: 7385, gold22k: 6770, gold18k: 5539, silver: 91.50 },
  { city: 'Kolkata', gold24k: 7385, gold22k: 6770, gold18k: 5539, silver: 91.50 },
  { city: 'Hyderabad', gold24k: 7385, gold22k: 6770, gold18k: 5539, silver: 95.00 },
  { city: 'Ahmedabad', gold24k: 7390, gold22k: 6775, gold18k: 5543, silver: 91.80 },
  { city: 'Coimbatore', gold24k: 7420, gold22k: 6800, gold18k: 5565, silver: 95.00 },
  { city: 'Kerala (Kochi)', gold24k: 7385, gold22k: 6770, gold18k: 5539, silver: 95.00 }
];

export const HISTORICAL_GOLD_RATES = {
  labels: ['Jun 21', 'Jun 28', 'Jul 05', 'Jul 12', 'Jul 19', 'Jul 20', 'Today'],
  datasets: [
    {
      label: '24K Gold Rate (₹/g)',
      data: [7180, 7220, 7290, 7310, 7350, 7360, 7385],
      borderColor: '#FFD700',
      backgroundColor: 'rgba(255, 215, 0, 0.15)',
      fill: true,
      tension: 0.4
    },
    {
      label: '22K Gold Rate (₹/g)',
      data: [6580, 6615, 6680, 6700, 6735, 6745, 6770],
      borderColor: '#EAB308',
      backgroundColor: 'transparent',
      borderDash: [5, 5],
      tension: 0.4
    }
  ]
};
