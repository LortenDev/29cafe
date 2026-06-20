import { MenuData } from "@/types/menu";

const menuData: MenuData = [
  {
    name: "Light Snack",
    slug: "light-snack",
    items: [
      { name: "Spring Rolls (3 pcs)", price: "$7.00", description: null, dietaryTags: [] },
      { name: "Potato Prawns (8 pcs)", price: "$13.00", description: null, dietaryTags: [] },
      { name: "Pork Dim Sims (3 pcs)", price: "$7.00", description: null, dietaryTags: [] },
      { name: "Chips (Small)", price: "$5.00", description: null, dietaryTags: [] },
      { name: "Chips (Large)", price: "$12.00", description: null, dietaryTags: [] },
      { name: "Sweet Potato Fries", price: "$14.00", description: null, dietaryTags: [] },
    ],
  },
  {
    name: "From the Grill",
    slug: "from-the-grill",
    items: [
      { name: "Gourmet Beef Burger", price: "$14.50", description: "Cheese, tomato, beetroot, lettuce, caramelized onion, and BBQ sauce", dietaryTags: [] },
      { name: "Steak Sandwich", price: "$22.90", description: "Beef steak, grilled mushrooms, caramelized onion, tomato, lettuce, and aioli sauce on sourdough", dietaryTags: [] },
      { name: "Bacon & Egg Roll", price: "$10.00", description: "Two eggs, choice of ham or short bacon on a soft white roll", dietaryTags: [] },
    ],
  },
  {
    name: "Breakfast All Day",
    slug: "breakfast-all-day",
    items: [
      { name: "Big Breakfast", price: "$24.90", description: "3 eggs of your choice, 2 rashers of bacon, chicken sausages, grilled tomato, mushroom, spinach, hash brown, toasty waffles and BBQ sauce", dietaryTags: [] },
      { name: "29 Vietnamese Breakfast", price: "$24.90", description: "100g beef steak, Vietnamese meatball, 3 fried eggs, pate, Happy Cow cheese, caramelised onion served on a warm baguette with fries", dietaryTags: [] },
      { name: "Eggs on Toast", price: "$11.00", description: "3 eggs of your choice on 2 sourdough toast", dietaryTags: [] },
      { name: "Eggs Benedict", price: "$14.90", description: null, dietaryTags: [] },
      { name: "Avocado Smash", price: "$19.00", description: "Fresh homemade guac on sourdough toast topped with 1 poached egg, feta, cherry tomatoes, and balsamic glaze", dietaryTags: [] },
      { name: "Breakfast Wrap", price: "$14.90", description: "2 eggs, bacon, spinach, tasty cheese and BBQ sauce", dietaryTags: [] },
    ],
  },
  {
    name: "Focaccia",
    slug: "focaccia",
    items: [
      { name: "Chicken & Avocado Focaccia", price: "$12.50", description: null, dietaryTags: [] },
      { name: "Chicken Schnitzel Focaccia", price: "$12.50", description: "Chicken schnitzel, tomato, and cheese", dietaryTags: [] },
      { name: "BLT + C Focaccia", price: "$12.50", description: "3 rashers of bacon, tomato, lettuce, cheese and mayo", dietaryTags: [] },
    ],
  },
  {
    name: "Toasties",
    slug: "toasties",
    items: [
      { name: "Ham, Cheese & Tomato Toastie", price: "$8.00", description: null, dietaryTags: [] },
      { name: "Ham & Cheese Croissant", price: "$8.00", description: null, dietaryTags: [] },
    ],
  },
  {
    name: "Bakes",
    slug: "bakes",
    items: [
      { name: "GF Spinach & Feta Bake", price: "$19.00", description: null, dietaryTags: ["Gluten Free"] },
      { name: "GF Tuna & Potato Bake", price: "$19.00", description: null, dietaryTags: ["Gluten Free"] },
      { name: "Home Made Beef Lasagne", price: "$19.00", description: null, dietaryTags: [] },
    ],
  },
  {
    name: "Roast on a Roll",
    slug: "roast-on-a-roll",
    items: [
      { name: "Roast Pork on a Roll", price: "$13.50", description: "Crispy Belgian roll with coleslaw and gravy on the side", dietaryTags: [] },
      { name: "BBQ Chicken on a Roll", price: "$13.50", description: "Crispy Belgian roll with coleslaw and gravy on the side", dietaryTags: [] },
      { name: "Roast of the Day on a Roll", price: "$13.50", description: "Crispy Belgian roll with coleslaw and gravy on the side", dietaryTags: [] },
    ],
  },
  {
    name: "Phở",
    slug: "pho",
    items: [
      { name: "Rare Beef Phở (Phở Tái)", price: "$19.00", description: "Rice noodles, onion, coriander, shallots, bean sprouts and Thai basil in 12 hour slow cook beef broth", dietaryTags: [] },
      { name: "Rare Beef & Brisket Phở (Phở Tái Nam)", price: "$21.00", description: "Rice noodles, onion, coriander, shallots, bean sprouts and Thai basil in 12 hour slow cook beef broth", dietaryTags: [] },
      { name: "Rare Beef & Beef Tendon Balls Phở (Tái bò viên)", price: "$21.00", description: "Rice noodles, onion, coriander, shallots, bean sprouts and Thai basil in 12 hour slow cook beef broth", dietaryTags: [] },
      { name: "Wagyu Phở (Phở bò Nhật)", price: "$28.90", description: "Rice noodles, onion, coriander, shallots, bean sprouts and Thai basil in 12 hour slow cook beef broth", dietaryTags: [] },
      { name: "Special Combination Phở (Phở đặc biệt)", price: "$24.90", description: "Rice noodles, onion, coriander, shallots, bean sprouts and Thai basil in 12 hour slow cook beef broth", dietaryTags: [] },
      { name: "Chicken Phở (Phở gà)", price: "$19.00", description: "Rice noodles, onion, coriander, shallots, bean sprouts and Thai basil in 12 hour slow cook beef broth", dietaryTags: [] },
      { name: "Vegetarian Phở (Phở Chay)", price: "$19.00", description: "Rice noodles, onion, coriander, shallots, bean sprouts and Thai basil in slow cook broth", dietaryTags: ["Vegetarian"] },
    ],
  },
  {
    name: "Bún (Vermicelli Salad Bowl)",
    slug: "bun",
    items: [
      { name: "Special Combination Bún (Bún Đặc biệt)", price: "$24.00", description: "Vermicelli noodles, lettuce, bean sprouts, cucumber, pickled carrot, pickled radish, coriander, mint, shallots", dietaryTags: [] },
      { name: "Grilled Pork Bún (Bún thịt nướng)", price: "$20.00", description: "Vermicelli noodles, lettuce, bean sprouts, cucumber, pickled carrot, pickled radish, coriander, mint, shallots", dietaryTags: [] },
      { name: "Roast Pork Bún (Bún Heo Quay)", price: "$20.00", description: "Vermicelli noodles, lettuce, bean sprouts, cucumber, pickled carrot, pickled radish, coriander, mint, shallots", dietaryTags: [] },
      { name: "Spring Rolls Bún (Bún Chả giò)", price: "$18.00", description: "Vermicelli noodles, lettuce, bean sprouts, cucumber, pickled carrot, pickled radish, coriander, mint, shallots", dietaryTags: [] },
      { name: "Lemongrass Beef Bún (Bún Bò sả ớt)", price: "$20.00", description: "Vermicelli noodles, lettuce, bean sprouts, cucumber, pickled carrot, pickled radish, coriander, mint, shallots", dietaryTags: [] },
      { name: "Lemongrass Chicken Bún (Bún gà sả ớt)", price: "$20.00", description: "Vermicelli noodles, lettuce, bean sprouts, cucumber, pickled carrot, pickled radish, coriander, mint, shallots", dietaryTags: [] },
      { name: "Viet Sausage Patties Bún (Bún Nem Nướng)", price: "$20.00", description: "Vermicelli noodles, lettuce, bean sprouts, cucumber, pickled carrot, pickled radish, coriander, mint, shallots", dietaryTags: [] },
      { name: "Vegetarian Bún (Bún Chay)", price: "$20.00", description: "Tofu and veg spring rolls with vermicelli noodles, lettuce, bean sprouts, cucumber, pickled carrot, pickled radish, coriander, mint, shallots", dietaryTags: ["Vegetarian"] },
      { name: "Bún Chả Hà Nội", price: "$24.90", description: null, dietaryTags: [] },
    ],
  },
  {
    name: "Bánh Mì",
    slug: "banh-mi",
    items: [
      { name: "Roast Pork Bánh Mì", price: "$13.00", description: null, dietaryTags: [] },
      { name: "29 Signature Roast Pork Bánh Mì", price: "$13.00", description: "Hot roast pork, cucumber, pickled carrots, pickled radish, coriander, shallots, drizzled with sate oil and home-made special sauce. No pate, no mayo", dietaryTags: [] },
      { name: "Traditional Pork Bánh Mì (Cold Meat)", price: "$12.00", description: "Pork loaf, Vietnamese bacon, boiled pork, mayo, pate, cucumber, pickled carrots, pickled radish, coriander, shallots", dietaryTags: [] },
      { name: "Lemongrass Chicken Bánh Mì (Warm)", price: "$13.00", description: null, dietaryTags: [] },
      { name: "Lemongrass Beef Bánh Mì", price: "$13.00", description: null, dietaryTags: [] },
      { name: "BBQ Chicken Bánh Mì (Cold)", price: "$12.00", description: null, dietaryTags: [] },
      { name: "Nem Nướng Bánh Mì (Vietnamese Sausage)", price: "$13.00", description: "Vietnamese grilled pork sausage meat, mayo, pate, cucumber, pickled carrots, pickled radish, coriander, shallots and sate sauce", dietaryTags: [] },
      { name: "Tofu Bánh Mì", price: "$12.00", description: "Garlic tofu, mayo, cucumber, pickled carrots, pickled radish, coriander, shallots and sate sauce", dietaryTags: [] },
      { name: "Op La Bánh Mì", price: "$11.00", description: "Sunny-side up egg, mayo, pate, cucumber, pickled carrots, pickled radish, coriander", dietaryTags: [] },
      { name: "Pork-Me Up", price: "$15.00", description: "Roast pork, pork loaf, Vietnamese bacon, boiled pork, mayo, pate", dietaryTags: [] },
      { name: "Xiu Mai Bánh Mì (Vietnamese Pork Meat Balls)", price: "$13.00", description: "Vietnamese pork meatballs braised in a homemade tomato base sauce", dietaryTags: [] },
    ],
  },
  {
    name: "Cơm — Rice",
    slug: "com-rice",
    items: [
      { name: "Special Combination Rice (Cơm Đặc Biệt)", price: "$23.50", description: null, dietaryTags: [] },
      { name: "Lemongrass Beef Rice (Cơm bò sả ớt)", price: "$20.00", description: null, dietaryTags: [] },
      { name: "Lemongrass Chicken Rice (Cơm gà sả ớt)", price: "$20.00", description: null, dietaryTags: [] },
      { name: "Roast Pork Rice (Cơm Heo quay)", price: "$20.00", description: null, dietaryTags: [] },
      { name: "Grilled Pork Rice (Cơm sườn)", price: "$20.00", description: null, dietaryTags: [] },
    ],
  },
  {
    name: "Other Việt Favourites",
    slug: "other-viet-favourites",
    items: [
      { name: "Bún Bò Huế (Spicy Beef Noodle Soup)", price: "$23.50", description: "Thick vermicelli noodle, pork ball, sliced pork, beef brisket, lemongrass", dietaryTags: [] },
      { name: "Bò Kho (Vietnamese Beef Stew)", price: "$22.00", description: "Slow cooked beef brisket and carrots in an aromatic tomato base stew", dietaryTags: [] },
      { name: "Egg Noodle Soup with Wonton & Roast Pork", price: "$23.50", description: "Egg noodle in chicken broth soup topped with wonton and roast pork", dietaryTags: [] },
      { name: "Vietnamese Turmeric Crepe", price: "$24.90", description: "Served with lettuce, pickled vegetables and fish sauce", dietaryTags: [] },
    ],
  },
  {
    name: "Rice Paper Rolls",
    slug: "rice-paper-rolls",
    items: [
      { name: "Chicken & Avocado Rice Paper Rolls", price: null, description: "Served with hoisin and peanut dipping sauce", dietaryTags: [] },
      { name: "Prawns Rice Paper Rolls", price: null, description: "Served with hoisin and peanut dipping sauce", dietaryTags: [] },
      { name: "Prawns & Pork Rice Paper Rolls", price: null, description: "Served with hoisin and peanut dipping sauce", dietaryTags: [] },
      { name: "Vegetarian Rice Paper Rolls (Tofu & Avo)", price: null, description: "Served with hoisin and peanut dipping sauce", dietaryTags: ["Vegetarian"] },
    ],
  },
];

export async function getMenuData() {
  return menuData;
}
