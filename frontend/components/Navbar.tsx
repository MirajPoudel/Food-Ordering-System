"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, UtensilsCrossed } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const path = usePathname();
  const { count } = useCart();
  const style = (href: string) =>
    `rounded-full px-3 py-2 text-sm font-semibold ${path === href ? "bg-orange-100 text-orange-800" : "text-stone-600 hover:text-orange-700"}`;

  return (
    <header className="sticky top-0 z-10 border-b border-stone-200 bg-white/95">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-xl font-extrabold">
          <UtensilsCrossed className="text-orange-600" /> <span className="hidden sm:inline">QuickBite</span>
        </Link>
        <div className="flex items-center gap-1">
          <Link href="/" className={style("/")}>Home</Link>
          <Link href="/menu" className={style("/menu")}>Menu</Link>
          <Link href="/cart" className={`${style("/cart")} flex items-center gap-2`}>
            <ShoppingBag size={18} /> Cart
            <span className="rounded-full bg-orange-600 px-2 text-xs text-white">{count}</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
