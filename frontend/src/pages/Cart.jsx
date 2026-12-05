import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext.js';

const Cart = () => {
  const { products, currency, cartItems, updateQuantity, removeFromCart, cartAmount, delivery_fee, applyCoupon, appliedCoupon, clearCoupon } = useContext(ShopContext);
  const [couponInput, setCouponInput] = useState('');
  const [couponMessage, setCouponMessage] = useState('');

  const items = cartItems
    .map((item) => {
      const product = products.find((productItem) => productItem._id === item._id);
      if (!product) return null;

      return {
        ...item,
        name: product.name,
        image: product.image[0],
        price: product.price,
      };
    })
    .filter(Boolean);

  if (!items.length) {
    return (
      <div className='flex min-h-[50vh] flex-col items-center justify-center py-12 text-center'>
        <p className='mb-4 text-2xl font-semibold text-gray-800'>Your cart is empty</p>
        <Link to='/collection' className='rounded-md bg-black px-6 py-3 text-sm font-medium text-white'>Continue shopping</Link>
      </div>
    );
  }

  const handleCouponApply = () => {
    const result = applyCoupon(couponInput);
    setCouponMessage(result.message);
  };

  const discount = appliedCoupon?.discount || 0;
  const total = Math.max(cartAmount + delivery_fee - discount, 0);

  return (
    <div className='py-12'>
      <div className='mb-8'>
        <p className='mb-3 text-sm font-medium uppercase tracking-[0.2em] text-gray-500'>Shopping cart</p>
        <h1 className='text-3xl font-semibold text-gray-800'>Items in your bag</h1>
      </div>

      <div className='grid gap-8 lg:grid-cols-[1.2fr_0.8fr]'>
        <div className='space-y-5'>
          {items.map((item) => (
            <div key={`${item._id}-${item.size}`} className='flex flex-col gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-4 md:flex-row md:items-center'>
              <img src={item.image} alt={item.name} className='h-28 w-24 rounded-md object-cover' />

              <div className='flex-1'>
                <p className='text-lg font-medium text-gray-800'>{item.name}</p>
                <p className='text-sm text-gray-500'>Size: {item.size}</p>
                <p className='mt-2 text-base font-semibold text-gray-800'>{currency}{item.price}</p>
              </div>

              <div className='flex items-center gap-3'>
                <button onClick={() => updateQuantity(item._id, item.size, Math.max(0, item.quantity - 1))} className='h-8 w-8 rounded-full border border-gray-300'>-</button>
                <span className='w-6 text-center text-sm font-medium text-gray-700'>{item.quantity}</span>
                <button onClick={() => updateQuantity(item._id, item.size, item.quantity + 1)} className='h-8 w-8 rounded-full border border-gray-300'>+</button>
              </div>

              <button onClick={() => removeFromCart(item._id, item.size)} className='text-sm font-medium text-red-500'>Remove</button>
            </div>
          ))}
        </div>

        <div className='rounded-2xl border border-gray-200 bg-white p-6'>
          <p className='mb-4 text-xl font-semibold text-gray-800'>Totals</p>

          <div className='space-y-3 text-sm text-gray-600'>
            <div className='flex justify-between'>
              <span>Subtotal</span>
              <span>{currency}{cartAmount}</span>
            </div>
            <div className='flex justify-between'>
              <span>Delivery</span>
              <span>{currency}{delivery_fee}</span>
            </div>
            {discount > 0 && (
              <div className='flex justify-between text-emerald-600'>
                <span>Discount</span>
                <span>-{currency}{discount}</span>
              </div>
            )}
            <div className='flex justify-between border-t border-gray-200 pt-3 text-base font-semibold text-gray-800'>
              <span>Total</span>
              <span>{currency}{total}</span>
            </div>
          </div>

          <div className='mt-5 space-y-2'>
            <label className='mb-2 block text-sm font-medium text-gray-700'>Coupon code</label>
            <div className='flex gap-2'>
              <input
                value={couponInput}
                onChange={(event) => setCouponInput(event.target.value)}
                className='flex-1 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-gray-500'
                placeholder='SAVE10'
              />
              <button type='button' onClick={handleCouponApply} className='rounded-md bg-gray-900 px-3 py-2 text-xs font-medium text-white'>Apply</button>
            </div>
            {couponMessage && <p className='text-xs text-gray-600'>{couponMessage}</p>}
            {appliedCoupon?.code && (
              <button type='button' onClick={clearCoupon} className='text-xs font-medium text-red-500 underline'>Remove coupon</button>
            )}
          </div>

          <Link to='/place-orders' className='mt-6 block rounded-md bg-black px-6 py-3 text-center text-sm font-medium text-white'>Proceed to checkout</Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;