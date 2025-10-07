import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Clock, Truck, Package, CheckCircle2 } from "lucide-react";

interface OrderTrackerProps {
  orderId: string;
  status: 'pending' | 'confirmed' | 'in_progress' | 'delivered';
  serviceName: string;
  items: string[];
  location: string;
}

const statusSteps = [
  { key: 'pending', label: 'Order Placed', icon: Clock },
  { key: 'confirmed', label: 'Confirmed', icon: CheckCircle2 },
  { key: 'in_progress', label: 'In Progress', icon: Truck },
  { key: 'delivered', label: 'Delivered', icon: Package },
];

const statusOrder = ['pending', 'confirmed', 'in_progress', 'delivered'];

export default function OrderTracker({ orderId, status, serviceName, items, location }: OrderTrackerProps) {
  const currentStepIndex = statusOrder.indexOf(status);

  return (
    <Card className="p-6" data-testid={`order-${orderId}`}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-lg">Order #{orderId}</h3>
            <p className="text-sm text-muted-foreground">{serviceName} • {location}</p>
          </div>
          <Badge 
            className={
              status === 'delivered' ? 'bg-chart-4/20 text-chart-4 border-chart-4/30' :
              status === 'in_progress' ? 'bg-chart-2/20 text-chart-2 border-chart-2/30' :
              status === 'confirmed' ? 'bg-primary/20 text-primary border-primary/30' :
              'bg-chart-5/20 text-chart-5 border-chart-5/30'
            }
            data-testid={`status-${orderId}`}
          >
            {status === 'in_progress' ? 'In Progress' : status.charAt(0).toUpperCase() + status.slice(1)}
          </Badge>
        </div>

        <div className="space-y-3">
          {statusSteps.map((step, index) => {
            const Icon = step.icon;
            const isCompleted = index <= currentStepIndex;
            const isCurrent = index === currentStepIndex;

            return (
              <div key={step.key} className="flex items-center gap-4">
                <div className={`
                  flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors
                  ${isCompleted 
                    ? 'bg-primary border-primary text-primary-foreground' 
                    : 'bg-card border-border text-muted-foreground'
                  }
                  ${isCurrent ? 'animate-pulse' : ''}
                `}>
                  {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                </div>
                <div className="flex-1">
                  <div className={`font-medium ${isCompleted ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {step.label}
                  </div>
                  {isCurrent && (
                    <div className="text-sm text-primary">Current status</div>
                  )}
                </div>
                {index < statusSteps.length - 1 && (
                  <div className={`absolute left-[1.25rem] w-0.5 h-8 translate-y-12 ${
                    isCompleted ? 'bg-primary' : 'bg-border'
                  }`} />
                )}
              </div>
            );
          })}
        </div>

        <div className="pt-4 border-t space-y-2">
          <div className="text-sm font-medium">Items:</div>
          <div className="text-sm text-muted-foreground">
            {items.join(', ')}
          </div>
        </div>
      </div>
    </Card>
  );
}
