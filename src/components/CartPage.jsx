import React from 'react';

const CartPage = ({ cart, onRemove, onUpdateQuantity, onCheckout }) => {
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2);

  return (
    <div className="p-6 bg-white rounded-md border border-neutral-200 shadow-sm">
      <h2 className="text-3xl font-bold mb-6">Your Cart</h2>
      {cart.length === 0 ? (
        <div className="text-center text-neutral-500 py-8">Your cart is empty.</div>
      ) : (
        <div className="space-y-4">
          {cart.map(item => (
            <div key={item.id} className="flex items-center space-x-4 p-4 bg-neutral-50 rounded-md border border-neutral-200">
              <img src={item.thumbnail} alt={item.title} className="w-16 h-16 rounded-md object-cover" />
              <div className="flex-grow">
                <h3 className="font-semibold text-lg text-neutral-900">{item.title}</h3>
                <p className="text-neutral-600">${(item.price * (1 - item.discountPercentage / 100)).toFixed(2)}</p>
                {item.discountPercentage > 0 && (
                  <p className="text-sm text-neutral-500 line-through">${item.price.toFixed(2)}</p>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <button onClick={() => onUpdateQuantity(item.id, -1)} className="bg-neutral-100 text-neutral-900 p-1 rounded-sm w-6 h-6 flex items-center justify-center hover:bg-neutral-200 transition-colors duration-200">-</button>
                <span className="font-medium w-6 text-center">{item.quantity}</span>
                <button onClick={() => onUpdateQuantity(item.id, 1)} className="bg-neutral-100 text-neutral-900 p-1 rounded-sm w-6 h-6 flex items-center justify-center hover:bg-neutral-200 transition-colors duration-200">+</button>
              </div>
              <button onClick={() => onRemove(item.id)} className="text-red-500 hover:text-red-700 transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trash-2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
              </button>
            </div>
          ))}
        </div>
      )}
      <div className="border-t border-neutral-200 pt-6 mt-6">
        <div className="flex justify-between items-center font-bold text-lg mb-4">
          <span>Total:</span>
          <span>${total}</span>
        </div>
        <button
          onClick={onCheckout}
          disabled={cart.length === 0}
          className={`w-full py-2.5 px-4 rounded-md text-base font-medium transition-all duration-300 ${
            cart.length === 0 ? 'bg-neutral-200 text-neutral-500 cursor-not-allowed' : 'bg-neutral-900 text-white hover:bg-neutral-800'
          }`}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default CartPage;
