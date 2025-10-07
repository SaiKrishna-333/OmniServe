import OrderTracker from '../OrderTracker';

export default function OrderTrackerExample() {
  return (
    <div className="p-6 max-w-2xl space-y-6">
      <OrderTracker
        orderId="ORD-001"
        status="confirmed"
        serviceName="Swiggy"
        items={['Pizza', 'Pasta']}
        location="Bangalore"
      />
      <OrderTracker
        orderId="ORD-002"
        status="in_progress"
        serviceName="QuickFix"
        items={['Plumbing Service']}
        location="Bangalore"
      />
    </div>
  );
}
