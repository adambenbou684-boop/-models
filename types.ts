
export interface BikeModel {
  id: string;
  name: string;
  tagline: string;
  price: string;
  topSpeed: string;
  range: string;
  acceleration: string;
  chargingTime: string;
  image: string;
  description: string;
  colors: string[];
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface SpecsData {
  category: string;
  km3000: number | string;
  km4000: number | string;
}
