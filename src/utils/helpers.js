/**
 * Formats a number into a standard US currency string format
 * @param {number} amount - The numeric price
 * @returns {string} Formatted string like $1,234.56
 */
export const formatPrice = (amount) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(amount);
};

/**
 * Calculates the total sum of all items inside the cart
 * @param {Array} cart - Array of cart item objects
 * @returns {number} The total sum integer value
 */
export const calculateCartTotal = (cart) => {
    return cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
};
