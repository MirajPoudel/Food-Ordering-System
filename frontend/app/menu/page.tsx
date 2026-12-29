import Menu from "@/components/Menu";
import { getFoods } from "@/lib/api";

export default async function MenuPage() {
  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-extrabold">Menu</h1>
      <Menu foods={await getFoods()} />
    </div>
  );
}
