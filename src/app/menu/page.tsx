import type { Metadata } from "next";
import { getMenuData } from "@/data/menu";
import MenuCategory from "@/components/MenuCategory";
import MenuNav from "@/components/MenuNav";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore our full menu — phở, bánh mì, breakfast, rice dishes and more. Vietnamese-Australian classics made fresh daily.",
};

export default async function MenuPage() {
  const categories = await getMenuData();

  return (
    <>
      <section className="pt-12 sm:pt-16 pb-6 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl text-green-dark">Our Menu</h1>
          <p className="font-body text-foreground/60 text-lg mt-4">
            Vietnamese-Australian classics, made fresh daily
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <MenuNav categories={categories} />

        <div className="mt-8 space-y-12">
          {categories.map((category) => (
            <MenuCategory key={category.slug} category={category} />
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-gold/40">
          <p className="font-body text-sm text-foreground/50 text-center">
            Please inform our staff of any allergies or dietary requirements.
            Prices are subject to change.
          </p>
        </div>
      </div>
    </>
  );
}
