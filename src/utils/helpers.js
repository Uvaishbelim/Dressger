/**
 * Formats a number as USD currency.
 * @param {number} amount 
 * @returns {string}
 */
export const formatPrice = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(amount);
};

/**
 * Calculates discount percentage.
 * @param {number} price 
 * @param {number} discountPrice 
 * @returns {number}
 */
export const calculateDiscountPercentage = (price, discountPrice) => {
  if (!discountPrice || discountPrice >= price) return 0;
  return Math.round(((price - discountPrice) / price) * 100);
};

/**
 * Persists data to localStorage safely.
 * @param {string} key 
 * @param {any} value 
 */
export const setStorageItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error saving to localStorage', error);
  }
};

/**
 * Gets data from localStorage safely.
 * @param {string} key 
 * @param {any} defaultValue 
 * @returns {any}
 */
export const getStorageItem = (key, defaultValue) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error('Error reading from localStorage', error);
    return defaultValue;
  }
};
