/**
 * Shopping cart processing mathematics helpers.
 */

export function calculateSubtotal(cart) {
  return cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
}

export function calculateTax(subtotal, rate = 0.08) {
  return subtotal * rate;
}

export function calculateTotal(subtotal, tax, shipping) {
  return subtotal + tax + shipping;
}
