import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2 } from "lucide-react";

interface AIRecommendationProps {
  loading?: boolean;
  recommendation?: string;
  onGetRecommendation: () => void;
}

export default function AIRecommendation({ loading, recommendation, onGetRecommendation }: AIRecommendationProps) {
  return (
    <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
      <div className="p-6 space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">AI-Powered Recommendations</h3>
            <p className="text-sm text-muted-foreground">Get personalized suggestions based on your preferences</p>
          </div>
        </div>
        
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
            <span className="ml-2 text-sm text-muted-foreground">Generating recommendations...</span>
          </div>
        ) : recommendation ? (
          <div className="bg-card rounded-lg p-4 border">
            <p className="text-sm leading-relaxed">{recommendation}</p>
          </div>
        ) : (
          <div className="text-center py-4">
            <p className="text-sm text-muted-foreground mb-4">
              Click below to get AI-powered service recommendations
            </p>
          </div>
        )}
        
        <Button 
          className="w-full"
          disabled={loading}
          data-testid="button-ai-recommendation"
          onClick={onGetRecommendation}
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Get AI Recommendation
            </>
          )}
        </Button>
      </div>
    </Card>
  );
}
