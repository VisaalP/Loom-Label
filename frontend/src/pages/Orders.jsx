import { useContext } from 'react';
import { ShopContext } from '../context/ShopContext.js';

const Orders = () => {
  const { orders, user } = useContext(ShopContext);

  if (!orders.length) {
    return (
      <div className='flex min-h-[50vh] flex-col items-center justify-center py-12 text-center'>
        <p className='mb-3 text-sm font-medium uppercase tracking-[0.2em] text-gray-500'>My orders</p>
        <h1 className='text-3xl font-semibold text-gray-800'>No orders yet</h1>
        <p className='mt-3 max-w-md text-gray-600'>Place your first order to track shipping, delivery, and receipts in one place.</p>
      </div>
    );
  }

  return (
    <div className='py-12'>
      <div className='mb-8'>
        <p className='mb-3 text-sm font-medium uppercase tracking-[0.2em] text-gray-500'>My orders</p>
        <h1 className='text-3xl font-semibold text-gray-800'>Recent purchases</h1>
        <p className='mt-2 text-sm text-gray-600'>Welcome back, {user.name || 'Customer'}.</p>
      </div>

      <div className='space-y-4'>
        {orders.map((order) => (
          <div key={order.id} className='flex flex-col gap-3 rounded-2xl border border-gray-200 bg-gray-50 p-5 md:flex-row md:items-center md:justify-between'>
            <div>
              <p className='text-lg font-semibold text-gray-800'>{order.id}</p>
              <p className='text-sm text-gray-500'>Placed on {order.createdAt}</p>
            </div>

            <div className='text-sm text-gray-600'>
              <span className='font-medium text-gray-800'>Status:</span> {order.status}
            </div>

            <div className='text-lg font-semibold text-gray-800'>${order.total}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;