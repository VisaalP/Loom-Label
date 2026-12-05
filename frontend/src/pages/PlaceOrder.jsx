import { useContext, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext.js';
import { calculateOrderSummary, validateCheckoutForm } from '../utils/orderValidation';

const paymentOptions = [
  { id: 'razorpay', label: 'Razorpay', description: 'Instant UPI, card, netbanking' },
  { id: 'stripe', label: 'Stripe', description: 'Card payment with secure checkout' },
  { id: 'cod', label: 'Cash on delivery', description: 'Pay when your order arrives' },
];

const PlaceOrder = () => {
  const navigate = useNavigate();
  const {
    currency,
    cartItems,
    products,
    cartAmount,
    delivery_fee,
    appliedCoupon,
    addOrder,
    clearCart,
    user,
  } = useContext(ShopContext);

  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'razorpay',
  });
  const [errors, setErrors] = useState({});
  const [submitMessage, setSubmitMessage] = useState('');

  const items = useMemo(
    () =>
      cartItems
        .map((item) => {
          const product = products.find((productItem) => productItem._id === item._id);
          return product ? { ...item, name: product.name, price: product.price } : null;
        })
        .filter(Boolean),
    [cartItems, products]
  );

  const summary = calculateOrderSummary({
    cartAmount,
    deliveryFee: delivery_fee,
    couponDiscount: appliedCoupon?.discount || 0,
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validation = validateCheckoutForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmitMessage('Please correct the highlighted fields before placing your order.');
      return;
    }

    if (!items.length) {
      setSubmitMessage('Your cart is empty. Add items before checkout.');
      return;
    }

    const orderId = `ORD-${Date.now().toString().slice(-6)}`;
    const paymentMethodLabel = paymentOptions.find((option) => option.id === validation.values.paymentMethod)?.label || 'Payment';
    const newOrder = {
      id: orderId,
      createdAt: new Date().toLocaleDateString('en-CA'),
      status: 'Processing',
      total: summary.total,
      subtotal: summary.subtotal,
      deliveryFee: summary.deliveryFee,
      couponDiscount: summary.couponDiscount,
      customerName: validation.values.fullName,
      email: validation.values.email,
      paymentMethod: validation.values.paymentMethod,
      paymentMethodLabel,
      items,
    };

    addOrder(newOrder);
    clearCart();
    navigate('/receipt', { state: { order: newOrder } });
  };

  if (!items.length) {
    return (
      <div className='flex min-h-[50vh] flex-col items-center justify-center py-12 text-center'>
        <p className='mb-4 text-2xl font-semibold text-gray-800'>Your cart is empty</p>
        <p className='text-gray-600'>Add products to continue to checkout.</p>
      </div>
    );
  }

  return (
    <div className='py-12'>
      <div className='mb-8'>
        <p className='mb-3 text-sm font-medium uppercase tracking-[0.2em] text-gray-500'>Checkout</p>
        <h1 className='text-3xl font-semibold text-gray-800'>Place your order</h1>
      </div>

      <div className='grid gap-8 lg:grid-cols-[1.3fr_0.7fr]'>
        <form onSubmit={handleSubmit} className='space-y-5 rounded-2xl border border-gray-200 bg-gray-50 p-6' noValidate>
          <div>
            <label className='mb-2 block text-sm font-medium text-gray-700'>Full name</label>
            <input
              name='fullName'
              value={formData.fullName}
              onChange={handleChange}
              className={`w-full rounded-md border bg-white px-3 py-2 outline-none focus:border-gray-500 ${errors.fullName ? 'border-red-400' : 'border-gray-300'}`}
              placeholder='John Doe'
            />
            {errors.fullName && <p className='mt-1 text-xs text-red-600'>{errors.fullName}</p>}
          </div>

          <div className='grid gap-5 md:grid-cols-2'>
            <div>
              <label className='mb-2 block text-sm font-medium text-gray-700'>Email</label>
              <input
                name='email'
                type='email'
                value={formData.email}
                onChange={handleChange}
                className={`w-full rounded-md border bg-white px-3 py-2 outline-none focus:border-gray-500 ${errors.email ? 'border-red-400' : 'border-gray-300'}`}
                placeholder='you@example.com'
              />
              {errors.email && <p className='mt-1 text-xs text-red-600'>{errors.email}</p>}
            </div>

            <div>
              <label className='mb-2 block text-sm font-medium text-gray-700'>Phone</label>
              <input
                name='phone'
                value={formData.phone}
                onChange={handleChange}
                className={`w-full rounded-md border bg-white px-3 py-2 outline-none focus:border-gray-500 ${errors.phone ? 'border-red-400' : 'border-gray-300'}`}
                placeholder='+91 9876543210'
              />
              {errors.phone && <p className='mt-1 text-xs text-red-600'>{errors.phone}</p>}
            </div>
          </div>

          <div>
            <label className='mb-2 block text-sm font-medium text-gray-700'>Address</label>
            <textarea
              name='address'
              rows='4'
              value={formData.address}
              onChange={handleChange}
              className={`w-full rounded-md border bg-white px-3 py-2 outline-none focus:border-gray-500 ${errors.address ? 'border-red-400' : 'border-gray-300'}`}
              placeholder='House number, street, city'
            />
            {errors.address && <p className='mt-1 text-xs text-red-600'>{errors.address}</p>}
          </div>

          <div className='grid gap-5 md:grid-cols-2'>
            <div>
              <label className='mb-2 block text-sm font-medium text-gray-700'>City</label>
              <input
                name='city'
                value={formData.city}
                onChange={handleChange}
                className={`w-full rounded-md border bg-white px-3 py-2 outline-none focus:border-gray-500 ${errors.city ? 'border-red-400' : 'border-gray-300'}`}
                placeholder='Bengaluru'
              />
              {errors.city && <p className='mt-1 text-xs text-red-600'>{errors.city}</p>}
            </div>

            <div>
              <label className='mb-2 block text-sm font-medium text-gray-700'>Postal code</label>
              <input
                name='postalCode'
                value={formData.postalCode}
                onChange={handleChange}
                className={`w-full rounded-md border bg-white px-3 py-2 outline-none focus:border-gray-500 ${errors.postalCode ? 'border-red-400' : 'border-gray-300'}`}
                placeholder='560001'
              />
              {errors.postalCode && <p className='mt-1 text-xs text-red-600'>{errors.postalCode}</p>}
            </div>
          </div>

          <div>
            <label className='mb-3 block text-sm font-medium text-gray-700'>Payment method</label>
            <div className='space-y-3'>
              {paymentOptions.map((option) => (
                <label key={option.id} className='flex cursor-pointer items-start gap-3 rounded-xl border border-gray-300 bg-white p-3'>
                  <input
                    type='radio'
                    name='paymentMethod'
                    value={option.id}
                    checked={formData.paymentMethod === option.id}
                    onChange={handleChange}
                    className='mt-1 accent-black'
                  />
                  <span>
                    <span className='block text-sm font-medium text-gray-800'>{option.label}</span>
                    <span className='block text-xs text-gray-500'>{option.description}</span>
                  </span>
                </label>
              ))}
            </div>
            {errors.paymentMethod && <p className='mt-1 text-xs text-red-600'>{errors.paymentMethod}</p>}
          </div>

          {submitMessage && <p className='text-sm font-medium text-red-600'>{submitMessage}</p>}

          <button type='submit' className='rounded-md bg-black px-6 py-3 text-sm font-medium text-white'>Confirm order</button>
        </form>

        <div className='rounded-2xl border border-gray-200 bg-white p-6'>
          <p className='mb-4 text-xl font-semibold text-gray-800'>Order summary</p>

          <div className='space-y-3 text-sm text-gray-600'>
            <div className='flex justify-between'>
              <span>Subtotal</span>
              <span>{currency}{summary.subtotal}</span>
            </div>
            <div className='flex justify-between'>
              <span>Delivery</span>
              <span>{currency}{summary.deliveryFee}</span>
            </div>
            {summary.couponDiscount > 0 && (
              <div className='flex justify-between text-emerald-600'>
                <span>Discount</span>
                <span>-{currency}{summary.couponDiscount}</span>
              </div>
            )}
            <div className='flex justify-between border-t border-gray-200 pt-3 text-base font-semibold text-gray-800'>
              <span>Total</span>
              <span>{currency}{summary.total}</span>
            </div>
          </div>

          <div className='mt-6 space-y-3 border-t border-gray-200 pt-4'>
            {items.map((item) => (
              <div key={`${item._id}-${item.size}`} className='flex items-center justify-between gap-3 text-sm text-gray-700'>
                <span>{item.name} x {item.quantity}</span>
                <span>{currency}{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;