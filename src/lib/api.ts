// src/lib/api.ts
import axios from 'axios';

const api = axios.create({
    baseURL: 'https://your-backend.com/api',
    headers: { 'Content-Type': 'application/json' },
});

export const addToCart = async (item: { productId: number; quantity: number }) => {
    try {
        const { data } = await api.post('/cart', item);
        return data;
    } catch (error) {
        throw new Error('خطا در افزودن به سبد');
    }
};

export const removeFromCart = async (id: number) => {
    try {
        await api.delete(`/cart/${id}`);
    } catch (error) {
        throw new Error('خطا در حذف از سبد');
    }
};