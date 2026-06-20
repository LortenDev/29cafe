export type DietaryTag = "Vegetarian" | "Gluten Free";

export interface MenuItem {
  name: string;
  price: string | null;
  description: string | null;
  dietaryTags: DietaryTag[];
}

export interface MenuCategory {
  name: string;
  slug: string;
  items: MenuItem[];
}

export type MenuData = MenuCategory[];
