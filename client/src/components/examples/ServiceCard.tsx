import ServiceCard from '../ServiceCard';

export default function ServiceCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      <ServiceCard
        id="1"
        name="Swiggy"
        type="food"
        location="Bangalore"
        rating={4.5}
        deliveryTime="30 mins"
        minPrice={150}
      />
      <ServiceCard
        id="2"
        name="QuickFix"
        type="home"
        location="Bangalore"
        rating={4.7}
        deliveryTime="2 hours"
        minPrice={300}
      />
      <ServiceCard
        id="3"
        name="GroceryMart"
        type="grocery"
        location="Bangalore"
        rating={4.3}
        deliveryTime="1 hour"
        minPrice={100}
      />
    </div>
  );
}
