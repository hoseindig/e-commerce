// src/components/CartItem.tsx
import { useCartStore } from "@/store/cartStore";
import { Button, Input } from "@mui/material";

type CartItemProps = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

export default function CartItem({ id, name, price, quantity }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore();

  return (
    <div className="flex items-center justify-between p-4 border-b">
      <div>
        <h3 className="text-lg">{name}</h3>
        <p>{price} تومان</p>
      </div>
      <div className="flex items-center gap-2">
        <Input
          type="number"
          value={quantity}
          onChange={(e) => updateQuantity(id, Number(e.target.value))}
          className="w-16"
        />
        <Button variant="outlined" color="error" onClick={() => removeItem(id)}>
          حذف
        </Button>
      </div>
    </div>
  );
}
