import { MenuCategory as MenuCategoryType } from "@/types/menu";
import MenuItem from "./MenuItem";

interface MenuCategoryProps {
  category: MenuCategoryType;
}

export default function MenuCategory({ category }: MenuCategoryProps) {
  return (
    <section id={category.slug} className="scroll-mt-32">
      <h2 className="text-2xl sm:text-3xl text-green-dark mb-2">
        {category.name}
      </h2>
      <div className="h-0.5 w-12 bg-green/40 rounded-full mb-4" />
      <div className="divide-y divide-gold/40">
        {category.items.map((item) => (
          <MenuItem key={item.name} item={item} />
        ))}
      </div>
    </section>
  );
}
