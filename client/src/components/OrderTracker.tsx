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
    <Card className="p-8 border-0 bg-card/50 backdrop-blur-sm hover:shadow-xl transition-shadow" data-testid={`order-${orderId}`}>
      <div className="space-y-8">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h3 className="font-bold text-2xl">#{orderId}</h3>
              <Badge 
                className={`
                  ${status === 'delivered' ? 'bg-chart-4/20 text-chart-4 border-chart-4/30' :
                  status === 'in_progress' ? 'bg-chart-2/20 text-chart-2 border-chart-2/30' :
                  status === 'confirmed' ? 'bg-primary/20 text-primary border-primary/30' :
                  'bg-chart-5/20 text-chart-5 border-chart-5/30'}
                  px-3 py-1
                `}
                data-testid={`status-${orderId}`}
              >
                {status === 'in_progress' ? 'In Progress' : status.charAt(0).toUpperCase() + status.slice(1)}
              </Badge>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <span className="font-medium">{serviceName}</span>
              <span>•</span>
              <span>{location}</span>
            </div>
          </div>
        </div>

        <div className="relative space-y-6">
          {statusSteps.map((step, index) => {
            const Icon = step.icon;
            const isCompleted = index <= currentStepIndex;
            const isCurrent = index === currentStepIndex;

            return (
              <div key={step.key} className="flex items-center gap-6 relative">
                <div className={`
                  relative flex items-center justify-center w-14 h-14 rounded-2xl border-2 transition-all duration-300
                  ${isCompleted 
                    ? 'bg-gradient-to-br from-primary to-chart-3 border-primary shadow-lg shadow-primary/25 scale-110' 
                    : 'bg-card border-border'
                  }
                  ${isCurrent ? 'animate-pulse' : ''}
                `}>
                  {isCompleted ? (
                    <Check className="w-7 h-7 text-primary-foreground" />
                  ) : (
                    <Icon className="w-6 h-6 text-muted-foreground" />
                  )}
                </div>
                
                <div className="flex-1">
                  <div className={`text-lg font-semibold ${isCompleted ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {step.label}
                  </div>
                  {isCurrent && (
                    <div className="text-sm text-primary font-medium flex items-center gap-1.5 mt-0.5">
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                      Live tracking active
                    </div>
                  )}
                </div>
                
                {index < statusSteps.length - 1 && (
                  <div className={`absolute left-7 top-16 w-0.5 h-10 transition-all duration-300 ${
                    isCompleted ? 'bg-gradient-to-b from-primary to-chart-3' : 'bg-border'
                  }`} />
                )}
              </div>
            );
          })}
        </div>

        <div className="pt-6 border-t space-y-3 bg-muted/30 -mx-8 px-8 -mb-8 pb-8 rounded-b-lg">
          <div className="font-semibold">Order Items:</div>
          <div className="flex flex-wrap gap-2">
            {items.map((item, i) => (
              <Badge key={i} variant="outline" className="px-3 py-1.5">
                {item}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
