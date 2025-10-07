import { useState } from 'react';
import AIRecommendation from '../AIRecommendation';

export default function AIRecommendationExample() {
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState('');

  const handleGetRecommendation = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setRecommendation("Based on your location and preferences, we recommend trying 'Swiggy' for delicious pizza under ₹200, or 'GroceryMart' for fresh vegetables with same-day delivery!");
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="p-6 max-w-2xl">
      <AIRecommendation
        loading={loading}
        recommendation={recommendation}
        onGetRecommendation={handleGetRecommendation}
      />
    </div>
  );
}
