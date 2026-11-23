
"use client";

import { useState } from "react";
import { Check } from "lucide-react";

const categories = [
  { id: 1, name: "Áo" },
  { id: 2, name: "Quần" },
  { id: 3, name: "Giày" },
  { id: 4, name: "Túi xách" },
  { id: 5, name: "Phụ kiện" },
  { id: 6, name: "Đồng hồ" },
];

const CategoryFilter = () => {
  const [selected, setSelected] = useState<number[]>([]);

  const handleSelect = (id: number) => {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="grid gap-4 px-4">
      <div className="uppercase text-sm font-semibold">
        Danh mục
      </div>
      <div className="flex flex-wrap lg:flex-col gap-2">
        {categories.map((item) => {
          const isSelected = selected.includes(item.id);

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`
                flex items-center gap-2 lg:justify-between
                text-sm font-medium py-2 px-4
                border rounded-lg transition-all
                ${isSelected
                  ? "border-primary bg-primary/5 text-primary"
                  : "border-gray-200 hover:border-primary"
                }
              `}
            > 
              {isSelected && <Check  className="lg:hidden size-3"/>}

              {item.name}

              <div className="text-sm font-medium">170</div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryFilter;
