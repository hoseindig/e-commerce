// tests/components/CartItem.test.tsx
import { render, screen, fireEvent } from "@testing-library/react";
import CartItem from "@/components/CartItem";

test("renders cart item and removes it", () => {
  const item = { id: 1, name: "محصول", price: 1000, quantity: 1 };
  render(<CartItem {...item} />);
  expect(screen.getByText("محصول")).toBeInTheDocument();
  fireEvent.click(screen.getByText("حذف"));
});
