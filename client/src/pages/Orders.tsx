import OrderTracker from "@/components/OrderTracker";

// todo: remove mock functionality
const mockOrders = [
  {
    orderId: 'ORD-1001',
    status: 'in_progress' as const,
    serviceName: 'Swiggy',
    items: ['Margherita Pizza', 'Garlic Bread'],
    location: 'Koramangala, Bangalore'
  },
  {
    orderId: 'ORD-1002',
    status: 'confirmed' as const,
    serviceName: 'QuickFix',
    items: ['Plumbing Service - Kitchen Sink'],
    location: 'Indiranagar, Bangalore'
  },
  {
    orderId: 'ORD-1003',
    status: 'delivered' as const,
    serviceName: 'GroceryMart',
    items: ['Fresh Vegetables', 'Fruits', 'Dairy Products'],
    location: 'Whitefield, Bangalore'
  },
];

export default function Orders() {
  return (
    <div className="min-h-screen bg-muted/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">My Orders</h1>
          <p className="text-muted-foreground">Track your orders in real-time</p>
        </div>

        <div className="space-y-6">
          {mockOrders.map((order) => (
            <OrderTracker key={order.orderId} {...order} />
          ))}
        </div>

        {mockOrders.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="text-xl font-semibold mb-2">No orders yet</h3>
            <p className="text-muted-foreground">Start ordering from our amazing services!</p>
          </div>
        )}
      </div>
    </div>
  );
}
