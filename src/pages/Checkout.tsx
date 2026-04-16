import { useState } from 'react';
import { useCart } from '../contexts/CartContext';

const Checkout = () => {
  const { state } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('card');

  const total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock payment
    alert('Payment successful!');
  };

  return (
    <div className="container mx-auto p-4 max-w-md">
      <h1 className="text-3xl font-bold mb-8 text-center">Checkout</h1>
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
        {state.items.map(item => (
          <div key={item.id} className="flex justify-between mb-2">
            <span>{item.name} x {item.quantity}</span>
            <span>${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
        <div className="border-t pt-2 mt-4">
          <div className="flex justify-between font-bold">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Payment Method</label>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full p-2 border rounded"
          >
            <option value="card">Credit Card</option>
            <option value="paypal">PayPal</option>
          </select>
        </div>
        {paymentMethod === 'card' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Card Number</label>
              <input type="text" className="w-full p-2 border rounded" placeholder="1234 5678 9012 3456" />
            </div>
            <div className="flex space-x-2">
              <div className="flex-1">
                <label className="block text-sm font-medium mb-1">Expiry</label>
                <input type="text" className="w-full p-2 border rounded" placeholder="MM/YY" />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium mb-1">CVV</label>
                <input type="text" className="w-full p-2 border rounded" placeholder="123" />
              </div>
            </div>
          </div>
        )}
        <button type="submit" className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 mt-4">
          Pay ${total.toFixed(2)}
        </button>
      </form>
    </div>
  );
};

export default Checkout;