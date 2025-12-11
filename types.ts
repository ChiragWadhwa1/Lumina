export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  image: string;
  colors: string[];
  storage: string[];
  features: string[];
  isNew?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor: string;
  selectedStorage: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface User {
  email: string;
  name: string;
  avatar?: string;
}

export enum Color {
  Graphite = '#4c4c4c',
  Silver = '#e2e4e1',
  Gold = '#fae7cf',
  PacificBlue = '#2e4c66',
  AlpineGreen = '#505d52',
  DeepPurple = '#493856',
  NaturalTitanium = '#bebdb8',
  BlackTitanium = '#1e1e1e',
}