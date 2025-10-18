import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCartStore } from '../../stores/cartStores';
import { checkoutSchema, type CheckoutFormData } from '../../schemas/checkoutSchema';
import type { Order } from '../../types';

const CheckoutForm: React.FC = () => {
  const { items, clearCart, getTotalPrice, addOrder } = useCartStore();
  const totalPrice = getTotalPrice();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderDetails, setOrderDetails] = useState<Order | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema)
  });

  const onSubmit = async (data: CheckoutFormData) => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const order: Order = {
      id: `ORD-${Date.now()}`,
      date: new Date().toISOString(),
      items: [...items],
      total: totalPrice,
      customer: { name: data.name, email: data.email },
      status: 'confirmed'
    };
    
    addOrder(order);
    setOrderDetails(order);
    setOrderComplete(true);
    clearCart();
    reset();
    setIsSubmitting(false);
  };

  if (orderComplete && orderDetails) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16 px-4 bg-gray-900 text-white rounded-3xl">
        <div className="bg-green-700 text-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-3xl font-black mb-4">Order Confirmed!</h3>
        <p className="text-gray-300 mb-6">
          Thank you for your purchase. Your order has been confirmed and saved to your order history.
        </p>

        <div className="bg-gray-800 rounded-3xl p-6 lg:p-8 mb-8 text-left">
          <h4 className="text-xl font-black mb-4">Order Details</h4>
          <div className="space-y-3 text-gray-300">
            <div className="flex justify-between"><span>Order ID:</span><span className="font-semibold">{orderDetails.id}</span></div>
            <div className="flex justify-between"><span>Date:</span><span className="font-semibold">{new Date(orderDetails.date).toLocaleDateString()}</span></div>
            <div className="flex justify-between"><span>Total:</span><span className="font-semibold">${orderDetails.total.toFixed(2)}</span></div>
            <div className="flex justify-between items-center">
              <span>Status:</span>
              <span className="bg-green-700 text-green-100 px-2 py-1 rounded-full text-sm font-semibold">
                {orderDetails.status.toUpperCase()}
              </span>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-700">
            <h5 className="font-semibold mb-3">Items Ordered:</h5>
            {orderDetails.items.map((item) => (
              <div key={item.product.id} className="flex justify-between items-center py-2 text-gray-300">
                <div className="flex items-center space-x-3">
                  <img src={item.product.image} alt={item.product.name} className="w-10 h-10 object-cover rounded" />
                  <div>
                    <p className="font-medium text-sm lg:text-base">{item.product.name}</p>
                    <p className="text-sm text-gray-400">Qty: {item.quantity}</p>
                  </div>
                </div>
                <span className="font-semibold text-sm lg:text-base">${(item.product.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        <button 
          onClick={() => {
            setOrderComplete(false);
            setOrderDetails(null);
            const element = document.getElementById('products');
            if (element) element.scrollIntoView({ behavior: 'smooth' });
          }}
          className="bg-white text-gray-900 px-8 py-4 rounded-2xl font-semibold hover:bg-gray-300 transition-colors"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl mx-auto space-y-8 px-4">
      {/* Order Summary */}
      <div className="bg-gray-800 rounded-3xl p-6 lg:p-8 text-white">
        <h3 className="text-2xl font-black mb-6">Order Summary</h3>
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.product.id} className="flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <img src={item.product.image} alt={item.product.name} className="w-12 h-12 object-cover rounded-lg" />
                <div>
                  <h4 className="font-semibold text-sm lg:text-base">{item.product.name}</h4>
                  <p className="text-gray-400 text-sm">Qty: {item.quantity}</p>
                </div>
              </div>
              <span className="font-semibold text-sm lg:text-base">${(item.product.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-700 mt-6 pt-6">
          <div className="flex justify-between items-center text-xl font-bold">
            <span>Total:</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Shipping Information */}
      <div className="bg-gray-800 rounded-3xl p-6 lg:p-8 border border-gray-700 text-white">
        <h3 className="text-2xl font-black mb-6">Shipping Information</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {['name','email','address','city','zipCode','country'].map((field, idx) => (
            <div key={idx} className={field==='address'||field==='country'?"md:col-span-2":""}>
              <label className="block text-sm font-medium mb-2 capitalize">{field.replace(/([A-Z])/g, ' $1')}</label>
              <input
                {...register(field as keyof CheckoutFormData)}
                className={`w-full px-4 py-3 rounded-2xl border ${
                  errors[field as keyof CheckoutFormData] ? 'border-red-500' : 'border-gray-600'
                } focus:outline-none focus:ring-2 focus:ring-lime-500 bg-gray-900 text-white`}
                placeholder={field==='name'?"John Doe":field==='email'?"john@example.com":field==='address'?"123 Main St, Apt 4B":field==='city'?"New York":field==='zipCode'?"10001":"United States"}
              />
              {errors[field as keyof CheckoutFormData] && <p className="text-red-500 text-sm mt-1">{errors[field as keyof CheckoutFormData]?.message}</p>}
            </div>
          ))}
        </div>
      </div>

      {/* Payment Information */}
      <div className="bg-gray-800 rounded-3xl p-6 lg:p-8 border border-gray-700 text-white">
        <h3 className="text-2xl font-black mb-6">Payment Information</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {['cardNumber','expiryDate','cvv'].map((field, idx) => (
            <div key={idx} className={field==='cardNumber'?"md:col-span-2":""}>
              <label className="block text-sm font-medium mb-2 capitalize">{field.replace(/([A-Z])/g, ' $1')}</label>
              <input
                {...register(field as keyof CheckoutFormData)}
                type={field==='cvv'?'password':'text'}
                className={`w-full px-4 py-3 rounded-2xl border ${
                  errors[field as keyof CheckoutFormData] ? 'border-red-500' : 'border-gray-600'
                } focus:outline-none focus:ring-2 focus:ring-lime-500 bg-gray-900 text-white`}
                placeholder={field==='cardNumber'?"1234 5678 9012 3456":field==='expiryDate'?"MM/YY":"123"}
              />
              {errors[field as keyof CheckoutFormData] && <p className="text-red-500 text-sm mt-1">{errors[field as keyof CheckoutFormData]?.message}</p>}
            </div>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting || items.length === 0}
        className="w-full bg-lime-500 text-black py-4 rounded-2xl font-black text-lg hover:bg-lime-400 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
      >
        {isSubmitting ? (
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-black mr-3"></div>
            Processing Order...
          </div>
        ) : (
          `Complete Order - $${totalPrice.toFixed(2)}`
        )}
      </button>
    </form>
  );
};

export default CheckoutForm;
