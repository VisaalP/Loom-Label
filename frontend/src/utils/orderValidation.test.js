import { describe, expect, it } from 'vitest';
import { calculateOrderSummary, validateCheckoutForm } from './orderValidation';

describe('checkout validation', () => {
  it('requires all required fields and valid email', () => {
    const result = validateCheckoutForm({
      fullName: 'A',
      email: 'bad-email',
      phone: '',
      address: 'No',
      city: '',
      postalCode: '12',
      paymentMethod: '',
    });

    expect(result.isValid).toBe(false);
    expect(result.errors.fullName).toBeTruthy();
    expect(result.errors.email).toBeTruthy();
    expect(result.errors.phone).toBeTruthy();
    expect(result.errors.address).toBeTruthy();
    expect(result.errors.city).toBeTruthy();
    expect(result.errors.postalCode).toBeTruthy();
    expect(result.errors.paymentMethod).toBeTruthy();
  });

  it('accepts a valid checkout payload', () => {
    const result = validateCheckoutForm({
      fullName: 'John Doe',
      email: 'john@example.com',
      phone: '+1 555 223 9988',
      address: '22 Market Street, Apt 8',
      city: 'Bengaluru',
      postalCode: '560001',
      paymentMethod: 'razorpay',
    });

    expect(result.isValid).toBe(true);
    expect(Object.keys(result.errors)).toHaveLength(0);
  });
});

describe('order summary calculations', () => {
  it('adds delivery and applies coupon discounts without going below zero', () => {
    expect(calculateOrderSummary({ cartAmount: 300, deliveryFee: 40, couponDiscount: 30 })).toEqual({
      subtotal: 300,
      deliveryFee: 40,
      couponDiscount: 30,
      total: 310,
    });

    expect(calculateOrderSummary({ cartAmount: 10, deliveryFee: 20, couponDiscount: 100 })).toEqual({
      subtotal: 10,
      deliveryFee: 20,
      couponDiscount: 100,
      total: 0,
    });
  });
});
