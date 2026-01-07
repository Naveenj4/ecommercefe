// static-site/js/api.js
import { products as initialProducts, categories as initialCategories, combos as initialCombos } from './data.js';

// Helper to get from local storage or initialize
const getLocalData = (key, initialData) => {
    const data = localStorage.getItem(key);
    if (!data) {
        localStorage.setItem(key, JSON.stringify(initialData));
        return initialData;
    }
    return JSON.parse(data);
};

const setLocalData = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
};

// Initialization
export const initData = () => {
    getLocalData('products', initialProducts);
    getLocalData('categories', initialCategories);
    getLocalData('combos', initialCombos);
    getLocalData('offers', []);
    getLocalData('orders', [
        { id: 'ORD-87213', customer: 'Daniel Roel', date: 'Oct 24, 2024', total: '₹1,250', status: 'Delivered' },
        { id: 'ORD-99210', customer: 'Sarah Smith', date: 'Sep 12, 2024', total: '₹850', status: 'Delivered' }
    ]);
    getLocalData('customers', [
        { id: 1, name: 'Daniel Roel', email: 'daniel@example.com', phone: '+91 98765 43210', orders: 12, spent: '₹15,400', joined: 'Jan 2024' }
    ]);
    getLocalData('users', [
        { id: 1, name: 'Admin User', email: 'ecadmin', password: 'ecpass123', role: 'admin' },
        { id: 2, name: 'Daniel Roel', email: 'daniel@example.com', password: 'password123', role: 'admin' },
        { id: 3, name: 'Naveen', email: 'naveen@dev', password: 'naveenadmin123', role: 'admin' }
    ]);
};

export const fetchProducts = async () => getLocalData('products', initialProducts);
export const fetchProductById = async (id) => {
    const products = await fetchProducts();
    return products.find(p => p.id === parseInt(id));
};

export const createProduct = async (productData) => {
    const products = await fetchProducts();
    const newProduct = { ...productData, id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1 };
    setLocalData('products', [newProduct, ...products]);
    return { success: true, id: newProduct.id };
};

export const updateProduct = async (productData) => {
    const products = await fetchProducts();
    const updated = products.map(p => p.id === productData.id ? { ...p, ...productData } : p);
    setLocalData('products', updated);
    return { success: true };
};

export const deleteProduct = async (id) => {
    const products = await fetchProducts();
    setLocalData('products', products.filter(p => p.id !== parseInt(id)));
    return { success: true };
};

export const fetchCategories = async () => getLocalData('categories', initialCategories);
export const createCategory = async (categoryData) => {
    const categories = await fetchCategories();
    setLocalData('categories', [...categories, { ...categoryData, id: categoryData.id || Date.now() }]);
    return { success: true };
};

export const deleteCategory = async (id) => {
    const categories = await fetchCategories();
    setLocalData('categories', categories.filter(c => c.id !== id));
    return { success: true };
};

export const fetchCombos = async () => getLocalData('combos', initialCombos);
export const fetchOffers = async () => getLocalData('offers', []);
export const fetchOrders = async () => getLocalData('orders', []);
export const fetchCustomers = async () => getLocalData('customers', []);

export const placeOrder = async (orderData) => {
    const orders = await fetchOrders();
    const newOrder = {
        ...orderData,
        id: 'ORD-' + Math.floor(10000 + Math.random() * 90000),
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        status: 'Processing'
    };
    setLocalData('orders', [newOrder, ...orders]);
    return { success: true, orderId: newOrder.id };
};

export const api = {
    fetchProducts,
    fetchProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    fetchCategories,
    createCategory,
    deleteCategory,
    fetchCombos,
    fetchOffers,
    fetchOrders,
    fetchCustomers,
    placeOrder
};
