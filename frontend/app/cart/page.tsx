import CartView from "@/components/CartView";

export default function CartPage() {
  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-extrabold">Your cart</h1>
      <CartView />
    </div>
  );
}
