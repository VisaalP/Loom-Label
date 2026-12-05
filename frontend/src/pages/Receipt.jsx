import { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext.js';

const Receipt = () => {
  const { currency } = useContext(ShopContext);
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return (
      <div className='flex min-h-[50vh] flex-col items-center justify-center gap-4 py-12 text-center'>
        <p className='text-2xl font-semibold text-gray-800'>No receipt available</p>
        <Link to='/' className='rounded-md bg-black px-6 py-3 text-sm font-medium text-white'>Back to home</Link>
      </div>
    );
  }

  return (
    <div className='mx-auto max-w-3xl py-12'>
      <div className='rounded-2xl border border-gray-200 bg-white p-8 shadow-sm'>
        <div className='mb-8 flex items-start justify-between gap-4 border-b border-gray-200 pb-5'>
          <div>
            <p className='text-sm font-medium uppercase tracking-[0.2em] text-gray-500'>Receipt</p>
            <h1 className='mt-2 text-3xl font-semibold text-gray-800'>Order {order.id}</h1>
          </div>
          <span className='rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700'>Paid</span>
        </div>

        <div className='grid gap-6 md:grid-cols-2'>
          <div>
            <p className='mb-2 text-sm font-medium text-gray-500'>Customer</p>
            <p className='text-lg font-medium text-gray-800'>{order.customerName}</p>
            <p className='text-sm text-gray-600'>{order.email}</p>
          </div>
          <div>
            <p className='mb-2 text-sm font-medium text-gray-500'>Payment</p>
            <p className='text-lg font-medium text-gray-800'>{order.paymentMethodLabel}</p>
            <p className='text-sm text-gray-600'>{order.createdAt}</p>
          </div>
        </div>

        <div className='mt-8 space-y-3'>
          <p className='text-sm font-medium uppercase tracking-[0.2em] text-gray-500'>Items</p>
          {order.items.map((item) => (
            <div key={`${item._id}-${item.size}`} className='flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700'>
              <span>{item.name} x {item.quantity}</span>
              <span>{currency}{item.price * item.quantity}</span>
            </div>
          ))}
        </div>

        <div className='mt-8 space-y-3 border-t border-gray-200 pt-5 text-sm text-gray-600'>
          <div className='flex justify-between'><span>Subtotal</span><span>{currency}{order.subtotal}</span></div>
          <div className='flex justify-between'><span>Delivery</span><span>{currency}{order.deliveryFee}</span></div>
          {order.couponDiscount > 0 && <div className='flex justify-between'><span>Discount</span><span>-{currency}{order.couponDiscount}</span></div>}
          <div className='flex justify-between border-t border-gray-200 pt-3 text-base font-semibold text-gray-800'>
            <span>Total</span>
            <span>{currency}{order.total}</span>
          </div>
        </div>

        <div className='mt-10 flex flex-col gap-3 sm:flex-row'>
          <Link to='/orders' className='rounded-md bg-black px-6 py-3 text-center text-sm font-medium text-white'>View orders</Link>
          <Link to='/collection' className='rounded-md border border-gray-300 px-6 py-3 text-center text-sm font-medium text-gray-700'>Continue shopping</Link>
        </div>
      </div>
    </div>
  );
};

export default Receipt;
