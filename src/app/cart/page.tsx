// app/cart/page.tsx
"use client";

import { useCartStore } from "@/store/cartStore";
import { addToCart, removeFromCart } from "@/lib/api";
import { Button } from "@mui/material";

export default function CartPage() {
  const { items, addItem, removeItem } = useCartStore();

  const handleAddTestItem = async () => {
    try {
      const item = await addToCart({ productId: 1, quantity: 1 });
      addItem({ id: item.id, name: "محصول تست", price: 1000, quantity: 1 });
    } catch (error) {
      console.error(error);
    }
  };

  const handleRemove = async (id: number) => {
    try {
      await removeFromCart(id);
      removeItem(id);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">سبد خرید</h1>
      <Button variant="contained" onClick={handleAddTestItem} className="mb-4">
        اضافه کردن محصول تست
      </Button>
      {items.length === 0 ? (
        <p>سبد خالی است</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id} className="flex justify-between p-2 border-b">
              <span>
                {item.name} - {item.price} تومان
              </span>
              <Button
                variant="outlined"
                color="error"
                onClick={() => handleRemove(item.id)}
              >
                حذف
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
