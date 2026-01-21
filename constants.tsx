
import { BikeModel, SpecsData } from './types';

export const BIKE_MODELS: BikeModel[] = [
  {
    id: 'km3000',
    name: 'KM3000',
    tagline: 'The Sports Sensation',
    price: '₹1,62,990',
    topSpeed: '120 kmph',
    range: '150 km',
    acceleration: '3.1s (0-40)',
    chargingTime: '6.5 hrs',
    image: 'https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=1200',
    description: 'Designed for the speed enthusiasts who refuse to compromise on efficiency. The KM3000 brings sports performance to the electric era.',
    colors: ['#EF4444', '#1F2937', '#FFFFFF']
  },
  {
    id: 'km4000',
    name: 'KM4000',
    tagline: 'The Ultimate Street Fighter',
    price: '₹1,75,990',
    topSpeed: '120 kmph',
    range: '150 km',
    acceleration: '3.1s (0-40)',
    chargingTime: '6.5 hrs',
    image: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&q=80&w=1200',
    description: 'A masterpiece of engineering and aesthetics. The KM4000 is built for the urban jungle, offering unparalleled stability and style.',
    colors: ['#3B82F6', '#10B981', '#F59E0B']
  }
];

export const COMPARISON_DATA: SpecsData[] = [
  { category: 'Top Speed (kmph)', km3000: 120, km4000: 120 },
  { category: 'Range (km)', km3000: 150, km4000: 150 },
  { category: 'Charging (Eco)', km3000: 6.5, km4000: 6.5 },
  { category: 'Motor Power (kW)', km3000: 6, km4000: 8 },
];
