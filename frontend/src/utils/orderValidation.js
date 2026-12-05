export const validateCheckoutForm = (formData) => {
  const trimmed = {
    fullName: (formData.fullName || '').trim(),
    email: (formData.email || '').trim(),
    phone: (formData.phone || '').trim(),
    address: (formData.address || '').trim(),
    city: (formData.city || '').trim(),
    postalCode: (formData.postalCode || '').trim(),
    paymentMethod: (formData.paymentMethod || '').trim(),
  };

  const errors = {};

  if (!trimmed.fullName) errors.fullName = 'Full name is required.';
  else if (trimmed.fullName.length < 2) errors.fullName = 'Full name must be at least 2 characters.';

  if (!trimmed.email) errors.email = 'Email is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed.email)) errors.email = 'Enter a valid email address.';

  if (!trimmed.phone) errors.phone = 'Phone number is required.';
  else if (!/^[0-9+()\-\s]{8,20}$/.test(trimmed.phone)) errors.phone = 'Enter a valid phone number.';

  if (!trimmed.address) errors.address = 'Address is required.';
  else if (trimmed.address.length < 10) errors.address = 'Address should be at least 10 characters long.';

  if (!trimmed.city) errors.city = 'City is required.';
  if (!trimmed.postalCode) errors.postalCode = 'Postal code is required.';
  else if (!/^[A-Za-z0-9\- ]{4,10}$/.test(trimmed.postalCode)) errors.postalCode = 'Postal code must be 4-10 characters.';

  if (!trimmed.paymentMethod) errors.paymentMethod = 'Choose a payment method.';

  return { isValid: Object.keys(errors).length === 0, errors, values: trimmed };
};

export const calculateOrderSummary = ({ cartAmount = 0, deliveryFee = 0, couponDiscount = 0 }) => {
  const subtotal = Number(cartAmount) || 0;
  const fee = Number(deliveryFee) || 0;
  const discount = Number(couponDiscount) || 0;
  const total = Math.max(subtotal + fee - discount, 0);

  return { subtotal, deliveryFee: fee, couponDiscount: discount, total };
};
