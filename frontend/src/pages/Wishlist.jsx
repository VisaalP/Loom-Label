import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext.js';

const Wishlist = () => {
  const { products, currency, wishlist, toggleWishlist } = useContext(ShopContext);

  const items = products.filter((product) => wishlist.includes(product._id));

  if (!items.length) {
    return (
      <div className='flex min-h-[50vh] flex-col items-center justify-center gap-4 py-12 text-center'>
        <p className='text-2xl font-semibold text-gray-800'>Your wishlist is empty</p>
        <p className='text-gray-600'>Save products you like from the product page and keep them here.</p>
        <Link to='/collection' className='rounded-md bg-black px-6 py-3 text-sm font-medium text-white'>Browse collection</Link>
      </div>
    );
  }

  return (
    <div className='py-12'>
      <div className='mb-8'>
        <p className='mb-3 text-sm font-medium uppercase tracking-[0.2em] text-gray-500'>Wishlist</p>
        <h1 className='text-3xl font-semibold text-gray-800'>Saved items</h1>
      </div>

      <div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
        {items.map((product) => (
          <div key={product._id} className='rounded-2xl border border-gray-200 bg-white p-4 shadow-sm'>
            <Link to={`/product/${product._id}`} className='block'>
              <img src={Array.isArray(product.image) ? product.image[0] : product.image} alt={product.name} className='h-64 w-full rounded-xl object-cover' />
            </Link>

            <div className='mt-4 flex items-start justify-between gap-3'>
              <div>
                <Link to={`/product/${product._id}`} className='text-lg font-medium text-gray-800 hover:text-black'>
                  {product.name}
                </Link>
                <p className='mt-1 text-base font-semibold text-gray-800'>{currency}{product.price}</p>
              </div>

              <button
                type='button'
                aria-label='Remove from wishlist'
                onClick={() => toggleWishlist(product._id)}
                className='flex h-10 w-10 items-center justify-center rounded-full border border-red-200 bg-red-50 text-xl text-red-500'
              >
                ♥
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
