import { useState } from 'react';
import CategoryFilter from '../CategoryFilter';

export default function CategoryFilterExample() {
  const [selected, setSelected] = useState('all');
  
  return (
    <div className="p-6">
      <CategoryFilter selected={selected} onSelect={setSelected} />
      <p className="mt-4 text-sm text-muted-foreground">Selected: {selected}</p>
    </div>
  );
}
