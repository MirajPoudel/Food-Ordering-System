import Link from "next/link";
import FoodImage from "./FoodImage";
import { heroImage } from "@/lib/images";

export default function Hero() {
  return (
    <section className="grid items-center gap-8 overflow-hidden rounded-3xl bg-orange-600 p-6 text-white md:grid-cols-2 md:p-12">
      <div className="space-y-5">
        <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">Hungry? Grab a QuickBite.</h1>
        <p className="max-w-md text-lg">Hot momo, pizza, burgers and more, picked in a few taps.</p>
        <Link href="/menu" className="inline-block rounded-full bg-white px-6 py-3 font-bold text-orange-700 hover:bg-orange-50">
          Browse the menu
        </Link>
      </div>
      <FoodImage src={heroImage} alt="Plate of momo" className="mx-auto aspect-square w-full max-w-sm rounded-full border-8 border-white" />
    </section>
  );
}
