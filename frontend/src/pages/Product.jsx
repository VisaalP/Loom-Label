import { useContext, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProductItem from '../components/ProductItem';
import { ShopContext } from '../context/ShopContext.js';

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart, wishlist, toggleWishlist } = useContext(ShopContext);
  const product = products.find((item) => item._id === productId);
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] ?? '');
  const [quantity, setQuantity] = useState(1);

  const isWishlisted = wishlist.includes(product?._id);

  const relatedProducts = useMemo(
    () =>
      products.filter((item) => item.category === product?.category && item._id !== product?._id).slice(0, 4),
    [product, products]
  );

  if (!product) {
    return (
      <div className='flex min-h-[50vh] flex-col items-center justify-center gap-4 py-12'>
        <p className='text-2xl font-semibold text-gray-800'>Product not found</p>
        <Link to='/collection' className='rounded-md bg-black px-6 py-3 text-sm font-medium text-white'>Back to collection</Link>
      </div>
    );
  }

  const mainImage = Array.isArray(product.image) ? product.image[0] : product.image;

  return (
    <div className='py-12'>
      <div className='grid gap-10 md:grid-cols-2'>
        <div className='space-y-4'>
          <img src={mainImage} alt={product.name} className='w-full rounded-2xl border border-gray-200 object-cover shadow-sm' />

          {Array.isArray(product.image) && product.image.length > 1 && (
            <div className='grid grid-cols-4 gap-3'>
              {product.image.map((image, index) => (
                <img key={`${image}-${index}`} src={image} alt={`${product.name} view ${index + 1}`} className='h-24 w-full rounded-lg border border-gray-200 object-cover' />
              ))}
            </div>
          )}
        </div>

        <div>
          <p className='mb-3 text-sm font-medium uppercase tracking-[0.2em] text-gray-500'>{product.category}</p>
          <h1 className='text-3xl font-semibold text-gray-800'>{product.name}</h1>

          <div className='mt-5 flex items-center gap-3'>
            <p className='text-2xl font-semibold text-gray-800'>{currency}{product.price}</p>
            <p className='text-sm text-gray-400 line-through'>{currency}{product.price + 40}</p>
          </div>

          <p className='mt-6 text-gray-600'>{product.description}</p>

          <div className='mt-8'>
            <p className='mb-3 text-sm font-medium text-gray-700'>Select size</p>
            <div className='flex flex-wrap gap-2'>
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type='button'
                  onClick={() => setSelectedSize(size)}
                  className={`rounded-md border px-4 py-2 text-sm ${selectedSize === size ? 'border-black bg-black text-white' : 'border-gray-300 bg-white text-gray-700'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className='mt-8 flex items-center gap-4'>
            <div className='flex items-center rounded-md border border-gray-300'>
              <button type='button' onClick={() => setQuantity((value) => Math.max(1, value - 1))} className='h-10 w-10 text-xl'>-</button>
              <span className='w-10 text-center text-sm font-medium'>{quantity}</span>
              <button type='button' onClick={() => setQuantity((value) => value + 1)} className='h-10 w-10 text-xl'>+</button>
            </div>

            <button
              type='button'
              onClick={() => addToCart(product._id, selectedSize || product.sizes[0], quantity)}
              className='rounded-md bg-black px-6 py-3 text-sm font-medium text-white'
            >
              Add to cart
            </button>

            <button
              type='button'
              onClick={() => toggleWishlist(product._id)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className={`flex h-12 w-12 items-center justify-center rounded-full border text-2xl transition ${
                isWishlisted
                  ? 'border-red-200 bg-red-50 text-red-500'
                  : 'border-gray-300 bg-white text-gray-500 hover:text-red-500'
              }`}
            >
              {isWishlisted ? '♥' : '♡'}
            </button>
          </div>
        </div>
      </div>

      <div className='mt-16'>
        <p className='mb-6 text-2xl font-semibold text-gray-800'>You may also like</p>
        <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4'>
          {relatedProducts.map((item) => (
            <ProductItem key={item._id} id={item._id} image={item.image} name={item.name} price={item.price} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Product;