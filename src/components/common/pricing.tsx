import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { usePricingStore } from '../../stores/pricingstore';
import { pricingFormSchema, type PricingFormData } from '../../schemas/pricingschema';

interface PricingPlan {
  id: string;
  name: string;
  price: number;
  features: string[];
  popular?: boolean;
}

const Pricing: React.FC = () => {
  const { plans, selectedPlan, selectPlan } = usePricingStore();
  const { register, handleSubmit, formState: { errors }, reset } = useForm<PricingFormData>({
    resolver: zodResolver(pricingFormSchema),
  });

  const onSubmit = (data: PricingFormData) => {
    alert(`Subscribed with ${data.email}${data.coupon ? ` and coupon: ${data.coupon}` : ''}`);
    reset();
  };

  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl lg:text-6xl font-extrabold mb-4">Choose Your Plan</h2>
        <p className="text-lg lg:text-xl mb-12 opacity-80">
          Flexible pricing for freelancers, startups, and enterprises.
        </p>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan: PricingPlan) => (
            <div
              key={plan.id}
              className={`relative bg-gray-800 rounded-3xl p-8 flex flex-col justify-between border-2 transition-transform transform hover:scale-105 ${
                plan.popular ? 'border-pink-500' : 'border-transparent'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-pink-500 text-white px-3 py-1 rounded-bl-2xl font-bold text-sm">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-black mb-4">{plan.name}</h3>
              <p className="text-4xl font-extrabold mb-6 text-purple-400">${plan.price}/mo</p>
              <ul className="space-y-2 mb-6 text-left">
                {plan.features.map((feature: string, index: number) => (
                  <li key={index} className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => selectPlan(plan.id)}
                className={`mt-auto w-full py-3 rounded-2xl font-bold transition-colors ${
                  selectedPlan === plan.id
                    ? 'bg-pink-500 text-white'
                    : 'bg-gray-700 text-white hover:bg-pink-500 hover:text-white'
                }`}
              >
                {selectedPlan === plan.id ? 'Selected' : 'Select Plan'}
              </button>
            </div>
          ))}
        </div>

        {/* Subscription Form */}
        <div className="mt-16 max-w-2xl mx-auto bg-gray-800 rounded-3xl p-8 text-left">
          <h3 className="text-2xl font-bold mb-6">Subscribe for Updates & Discounts</h3>
          <form onSubmit={handleSubmit(onSubmit)} className="grid md:grid-cols-3 gap-4 items-end">
            <div className="md:col-span-1 flex flex-col">
              <label className="mb-2 font-medium">Email</label>
              <input
                {...register('email')}
                placeholder="you@example.com"
                className={`w-full px-4 py-3 rounded-2xl border ${
                  errors.email ? 'border-red-500' : 'border-gray-600'
                } focus:outline-none focus:ring-2 focus:ring-pink-500 bg-gray-700 text-white`}
              />
              {errors.email && <p className="text-red-500 mt-1 text-sm">{errors.email.message}</p>}
            </div>
            <div className="flex flex-col">
              <label className="mb-2 font-medium">Coupon Code</label>
              <input
                {...register('coupon')}
                placeholder="Optional"
                className="w-full px-4 py-3 rounded-2xl border border-gray-600 focus:outline-none focus:ring-2 focus:ring-pink-500 bg-gray-700 text-white"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-2xl font-bold bg-pink-500 text-white hover:bg-pink-400 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
