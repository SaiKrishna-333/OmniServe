import { useState } from "react";
import { Button } from "@/components/ui/button";
import { UtensilsCrossed, Home, ShoppingBag, Sparkles } from "lucide-react";

const categories = [
  { id: 'all', label: 'All Services', icon: Sparkles },
  { id: 'food', label: 'Food Delivery', icon: UtensilsCrossed },
  { id: 'home', label: 'Home Services', icon: Home },
  { id: 'grocery', label: 'Grocery', icon: ShoppingBag },
];

interface CategoryFilterProps {
  selected: string;
  onSelect: (category: string) => void;
}

export default function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((category) => {
        const Icon = category.icon;
        const isSelected = selected === category.id;
        
        return (
          <Button
            key={category.id}
            variant={isSelected ? "default" : "outline"}
            className="flex items-center gap-2 whitespace-nowrap rounded-full"
            data-testid={`button-category-${category.id}`}
            onClick={() => onSelect(category.id)}
          >
            <Icon className="w-4 h-4" />
            {category.label}
          </Button>
        );
      })}
    </div>
  );
}
