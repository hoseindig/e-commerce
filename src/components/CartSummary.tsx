// src/components/CartSummary.tsx
import { useCartStore } from "@/store/cartStore";
import { Button } from "@mui/material";

export default function CartSummary() {
  const { items } = useCartStore();
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="p-4 bg-gray-100">
      <h3 className="text-lg font-bold">جمع کل: {total} تومان</h3>
      <Button variant="contained" className="mt-2">
        ادامه به پرداخت
      </Button>
    </div>
  );
}
