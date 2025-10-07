import { useState } from "react";
import Hero from "@/components/Hero";
import CategoryFilter from "@/components/CategoryFilter";
import ServiceCard from "@/components/ServiceCard";
import AIRecommendation from "@/components/AIRecommendation";

// todo: remove mock functionality
const mockServices = [
  { id: '1', name: 'Swiggy', type: 'food' as const, location: 'Bangalore', rating: 4.5, deliveryTime: '30 mins', minPrice: 150 },
  { id: '2', name: 'Zomato', type: 'food' as const, location: 'Bangalore', rating: 4.6, deliveryTime: '25 mins', minPrice: 120 },
  { id: '3', name: 'QuickFix', type: 'home' as const, location: 'Bangalore', rating: 4.7, deliveryTime: '2 hours', minPrice: 300 },
  { id: '4', name: 'UrbanClap', type: 'home' as const, location: 'Bangalore', rating: 4.4, deliveryTime: '1 hour', minPrice: 250 },
  { id: '5', name: 'GroceryMart', type: 'grocery' as const, location: 'Bangalore', rating: 4.3, deliveryTime: '1 hour', minPrice: 100 },
  { id: '6', name: 'FreshCart', type: 'grocery' as const, location: 'Bangalore', rating: 4.5, deliveryTime: '45 mins', minPrice: 80 },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [aiRecommendation, setAiRecommendation] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  const filteredServices = selectedCategory === 'all' 
    ? mockServices 
    : mockServices.filter(s => s.type === selectedCategory);

  const handleGetRecommendation = () => {
    setAiLoading(true);
    // todo: remove mock functionality - will connect to real AI endpoint
    setTimeout(() => {
      setAiRecommendation(
        "Based on your location in Bangalore and current preferences, we recommend 'Swiggy' for premium lunch options under ₹200. Their delivery is fastest in your area right now. For groceries, 'FreshCart' has fresh organic vegetables with delivery in just 45 minutes, perfect for tonight's dinner!"
      );
      setAiLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen">
      <Hero />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <section>
          <div className="mb-8">
            <h2 className="text-4xl font-bold mb-3 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
              Explore Premium Services
            </h2>
            <p className="text-lg text-muted-foreground">Curated selection of the best service providers in your city</p>
          </div>
          
          <div className="mb-8">
            <CategoryFilter 
              selected={selectedCategory} 
              onSelect={setSelectedCategory} 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>
        </section>

        <section>
          <AIRecommendation
            loading={aiLoading}
            recommendation={aiRecommendation}
            onGetRecommendation={handleGetRecommendation}
          />
        </section>
      </div>
    </div>
  );
}
