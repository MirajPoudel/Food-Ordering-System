import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import { getFoods } from "@/lib/api";

export default async function HomePage() {
  const foods = await getFoods();
  return (
    <div className="space-y-10">
      <Hero />
      <section className="space-y-5">
        <h2 className="text-3xl font-extrabold">Our menu</h2>
        <Menu foods={foods} />
      </section>
    </div>
  );
}
