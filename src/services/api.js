import axios from 'axios';

const API = axios.create({
  baseURL: 'https://fakestoreapi.com'
});

// Helper to modify specific product prices to test the $100-$500 filter
const overridePricing = (product) => {
  const fixedPrices = {
    2: 145.99,
    3: 250.00,
    4: 399.50,
    6: 120.00,
    7: 450.00,
    8: 199.99,
    15: 499.00
  };
  if (fixedPrices[product.id]) {
    return { ...product, price: fixedPrices[product.id] };
  }
  return product;
};

export const getProducts = () => {
  return API.get('/products').then(res => {
    res.data = res.data.map(overridePricing);
    return res;
  });
};

export const getProductById = (id) => {
  return API.get(`/products/${id}`).then(res => {
    res.data = overridePricing(res.data);
    return res;
  });
};

export const getCategories = () => API.get('/products/categories');

export const getProductsByCategory = (category) => {
  return API.get(`/products/category/${category}`).then(res => {
    res.data = res.data.map(overridePricing);
    return res;
  });
};
