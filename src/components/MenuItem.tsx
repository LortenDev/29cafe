import { MenuItem as MenuItemType } from "@/types/menu";

interface MenuItemProps {
  item: MenuItemType;
}

export default function MenuItem({ item }: MenuItemProps) {
  return (
    <div className="py-3 font-body">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-base font-medium text-foreground">
          {item.name}
          {item.dietaryTags.map((tag) => (
            <span
              key={tag}
              className={`ml-2 inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full align-middle ${
                tag === "Vegetarian"
                  ? "bg-green/15 text-green-dark"
                  : "bg-gold/50 text-foreground/70"
              }`}
            >
              {tag === "Vegetarian" ? "V" : "GF"}
            </span>
          ))}
        </h3>
        {item.price && (
          <span className="text-sm font-medium text-green-dark whitespace-nowrap">
            {item.price}
          </span>
        )}
      </div>
      {item.description && (
        <p className="mt-1 text-sm text-foreground/60 leading-relaxed">
          {item.description}
        </p>
      )}
    </div>
  );
}
