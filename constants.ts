import { KPI, Order, Product, InventoryStats } from './types';

export const KPIS: KPI[] = [
  {
    title: 'Daily Revenue',
    value: 'QAR 12,450',
    icon: 'payments',
    valueColor: 'text-primary', // Snoonu Red
  },
  {
    title: 'Active Deliveries',
    value: '24',
    icon: 'moped',
    subtext: 'Drivers on route',
    valueColor: 'text-primary', // Snoonu Red
  },
  {
    title: 'Average Review (Last 10)',
    value: '4.8/5',
    icon: 'star',
    subtext: 'Excellent',
    valueColor: 'text-primary', // Snoonu Red
  },
  {
    title: 'Urgent Dispatch',
    value: '5 Orders',
    icon: 'timer',
    subtext: 'Due < 30m',
    highlight: true,
    valueColor: 'text-primary', // Snoonu Red
  },
];

export const ORDERS: Order[] = [
  // PENDING
  {
    id: '#ORD-8821',
    customerName: 'Doha Burger Joint',
    customerType: 'Restaurant',
    customerInitials: 'DB',
    customerColorBg: 'bg-slate-100',
    customerColorText: 'text-slate-700',
    itemsSummary: '20kg Large Tomatoes',
    itemsSubtitle: 'Grade A - Vine Ripened',
    qualityGrade: 'A',
    timer: '15m',
    timerColorBg: 'bg-red-50',
    timerColorText: 'text-red-600',
    timerBorder: 'border-red-100',
    status: 'Pending',
  },
  {
    id: '#ORD-8820',
    customerName: 'The Healthy Spot',
    customerType: 'Cafe',
    customerInitials: 'HS',
    customerColorBg: 'bg-slate-100',
    customerColorText: 'text-slate-700',
    itemsSummary: '5kg Organic Kale',
    itemsSubtitle: 'Fresh Bunches',
    qualityGrade: 'A',
    timer: '25m',
    timerColorBg: 'bg-red-50',
    timerColorText: 'text-red-600',
    timerBorder: 'border-red-100',
    status: 'Pending',
  },
  {
    id: '#ORD-8819',
    customerName: 'Pearl Bakery',
    customerType: 'Bakery',
    customerInitials: 'PB',
    customerColorBg: 'bg-slate-100',
    customerColorText: 'text-slate-700',
    itemsSummary: '50kg White Flour',
    itemsSubtitle: 'Premium Sack',
    qualityGrade: 'A',
    timer: '40m',
    timerColorBg: 'bg-slate-100',
    timerColorText: 'text-slate-600',
    timerBorder: 'border-slate-200',
    status: 'Pending',
  },
  // PROCESSING
  {
    id: '#ORD-8815',
    customerName: 'Sushi Minto',
    customerType: 'Restaurant',
    customerInitials: 'SM',
    customerColorBg: 'bg-slate-100',
    customerColorText: 'text-slate-700',
    itemsSummary: '10kg Avocados',
    itemsSubtitle: 'Ready to Eat',
    qualityGrade: 'B',
    timer: 'Packing',
    timerColorBg: 'bg-blue-50',
    timerColorText: 'text-blue-600',
    timerBorder: 'border-blue-100',
    status: 'Processing',
  },
  {
    id: '#ORD-8814',
    customerName: 'Juice World',
    customerType: 'Kiosk',
    customerInitials: 'JW',
    customerColorBg: 'bg-slate-100',
    customerColorText: 'text-slate-700',
    itemsSummary: '25kg Oranges',
    itemsSubtitle: 'Juicing Grade',
    qualityGrade: 'C',
    timer: 'Packing',
    timerColorBg: 'bg-blue-50',
    timerColorText: 'text-blue-600',
    timerBorder: 'border-blue-100',
    status: 'Processing',
  },
  // DISPATCHED
  {
    id: '#ORD-8810',
    customerName: 'Karak Time',
    customerType: 'Cafe',
    customerInitials: 'KT',
    customerColorBg: 'bg-slate-100',
    customerColorText: 'text-slate-700',
    itemsSummary: '30L Fresh Milk',
    itemsSubtitle: 'Full Fat',
    qualityGrade: 'A',
    timer: 'On Route',
    timerColorBg: 'bg-green-50',
    timerColorText: 'text-green-600',
    timerBorder: 'border-green-100',
    status: 'Dispatched',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Red Onions (Local)',
    image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=150&q=80',
    stockStatus: 'In Stock',
    soldCount: 450,
    unit: 'bags'
  },
  {
    id: 'p2',
    name: 'Tomatoes (Jordan)',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=150&q=80',
    stockStatus: 'Low Stock',
    soldCount: 320,
    unit: 'crates'
  },
  {
    id: 'p3',
    name: 'Potatoes (Lebanon)',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=150&q=80',
    stockStatus: 'In Stock',
    soldCount: 280,
    unit: 'sacks'
  },
  {
    id: 'p4',
    name: 'Fresh Mint',
    image: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=150&q=80',
    stockStatus: 'Out of Stock',
    soldCount: 150,
    unit: 'bunches'
  },
];

export const INVENTORY_STATS: InventoryStats = {
  healthy: 88,
  low: 8,
  out: 4,
};