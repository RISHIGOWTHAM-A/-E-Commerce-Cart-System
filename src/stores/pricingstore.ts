// stores/pricingStore.ts
import { create } from 'zustand';

interface PricingPlan {
  id: string;
  name: string;
  price: number;
  features: string[];
  popular?: boolean;
}

interface PricingState {
  plans: PricingPlan[];
  selectedPlan: string | null;
  selectPlan: (id: string) => void;
}

export const usePricingStore = create<PricingState>((set) => ({
  plans: [
    {
      id: 'basic',
      name: 'Basic',
      price: 19,
      features: ['1 Project', 'Basic Support', 'Limited Storage'],
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 49,
      features: ['10 Projects', 'Priority Support', 'Unlimited Storage'],
      popular: true,
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 99,
      features: ['Unlimited Projects', 'Dedicated Support', 'Advanced Analytics'],
    },
  ],
  selectedPlan: null,
  selectPlan: (id: string) => set({ selectedPlan: id }),
}));
