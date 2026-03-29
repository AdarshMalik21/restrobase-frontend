"use client";

import { useState } from "react";
import { MenuItem, MenuCategory, SiteContent } from "@/app/types/site";

interface MenuProps {
    data: Pick<SiteContent, "menuItems">;
}

interface MenuCardProps {
    item: MenuItem;
}

type FilterCategory = "All" | MenuCategory;

const CATEGORIES: FilterCategory[] = ["All", "Starters", "Mains", "Desserts"];

function MenuCard({ item }: MenuCardProps) {
    return (
        <div className="border border-[#e7e393] rounded-xl overflow-hidden hover:shadow-md transition-shadow">
            <img
                src={item.image}
                alt={item.name}
                className="w-full h-44 object-cover"
            />
            <div className="p-4">
                <h3 className="font-semibold text-[#04030f] text-sm">
                    {item.name}
                </h3>
                <p className="text-[#854d27] text-xs mt-1 leading-relaxed">
                    {item.description}
                </p>
                <div className="flex items-center justify-between mt-3">
                    <span className="text-[#dd7230] font-semibold text-sm">
                        ₹{item.price}
                    </span>
                    <span
                        className={
                            item.isVeg
                                ? "text-xs px-2 py-0.5 rounded bg-[#e7e393] text-[#854d27]"
                                : "text-xs px-2 py-0.5 rounded bg-[#854d27] text-[#f4c95d]"
                        }
                    >
                        {item.isVeg ? "veg" : "non-veg"}
                    </span>
                </div>
            </div>
        </div>
    );
}

export default function Menu({ data }: MenuProps) {
    const [active, setActive] = useState<FilterCategory>("All");

    const filtered: MenuItem[] =
        active === "All"
            ? data.menuItems
            : data.menuItems.filter((item) => item.category === active);

    return (
        <section id="menu" className="py-20">
            <div className="max-w-6xl mx-auto px-6">

                <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
                    <h2 className="text-3xl font-bold text-[#04030f]">
                        Our menu
                    </h2>
                    <div className="flex gap-2 flex-wrap">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActive(cat)}
                                className={
                                    active === cat
                                        ? "text-sm px-4 py-1.5 rounded-full border bg-[#dd7230] text-[#04030f] border-[#dd7230]"
                                        : "text-sm px-4 py-1.5 rounded-full border border-[#e7e393] text-[#854d27] hover:border-[#dd7230] transition-colors"
                                }
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {filtered.length === 0 ? (
                    <p className="text-[#854d27] text-sm">
                        No items in this category yet.
                    </p>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                        {filtered.map((item) => (
                            <MenuCard key={item._id} item={item} />
                        ))}
                    </div>
                )}

            </div>
        </section>
    );
}