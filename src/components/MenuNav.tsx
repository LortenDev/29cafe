"use client";

import { useState, useEffect } from "react";
import { MenuData } from "@/types/menu";

interface MenuNavProps {
  categories: MenuData;
}

export default function MenuNav({ categories }: MenuNavProps) {
  const [activeSlug, setActiveSlug] = useState(categories[0]?.slug ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target.id) {
          setActiveSlug(visible.target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );

    categories.forEach((cat) => {
      const el = document.getElementById(cat.slug);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [categories]);

  return (
    <nav className="sticky top-16 sm:top-20 z-40 bg-cream/95 backdrop-blur-sm border-b border-gold/50 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
      <div className="overflow-x-auto scrollbar-hide">
        <ul className="flex gap-1 py-3 min-w-max">
          {categories.map((cat) => (
            <li key={cat.slug}>
              <a
                href={`#${cat.slug}`}
                className={`block px-3 py-1.5 rounded-full text-xs font-body font-medium uppercase tracking-wider whitespace-nowrap transition-colors ${
                  activeSlug === cat.slug
                    ? "bg-green-dark text-cream"
                    : "text-foreground/60 hover:text-green-dark hover:bg-gold/30"
                }`}
              >
                {cat.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
