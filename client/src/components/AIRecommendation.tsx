import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Loader2, Zap } from "lucide-react";

interface AIRecommendationProps {
  loading?: boolean;
  recommendation?: string;
  onGetRecommendation: () => void;
}

export default function AIRecommendation({ loading, recommendation, onGetRecommendation }: AIRecommendationProps) {
  return (
    <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-primary/10 via-chart-3/10 to-chart-2/10 backdrop-blur-xl">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(var(--primary-rgb),0.3),transparent_70%)]"></div>
      </div>

      <div className="relative p-8 space-y-6">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-gradient-to-br from-primary to-chart-3 rounded-2xl shadow-lg shadow-primary/25">
            <Sparkles className="w-7 h-7 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-2xl font-bold">AI-Powered Recommendations</h3>
              <Badge className="bg-primary/20 text-primary border-primary/30">
                <Zap className="w-3 h-3 mr-1" />
                Smart
              </Badge>
            </div>
            <p className="text-muted-foreground">
              Get personalized service suggestions powered by advanced AI algorithms
            </p>
          </div>
        </div>
        
        {loading ? (
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <div className="relative">
              <Loader2 className="w-12 h-12 animate-spin text-primary" />
              <div className="absolute inset-0 w-12 h-12 animate-ping text-primary/30">
                <Sparkles className="w-12 h-12" />
              </div>
            </div>
            <div className="text-center">
              <div className="font-semibold mb-1">Analyzing your preferences...</div>
              <div className="text-sm text-muted-foreground">Our AI is finding the perfect match for you</div>
            </div>
          </div>
        ) : recommendation ? (
          <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 border shadow-lg">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-primary/10 rounded-lg mt-1">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-sm text-primary mb-2">AI Recommendation</div>
                <p className="leading-relaxed text-foreground">{recommendation}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-8 space-y-3">
            <div className="text-4xl mb-2">🎯</div>
            <p className="text-muted-foreground max-w-md mx-auto">
              Let our AI analyze your location, preferences, and current trends to suggest the perfect services for you
            </p>
          </div>
        )}
        
        <Button 
          className="w-full h-14 text-base bg-gradient-to-r from-primary to-chart-3 hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
          disabled={loading}
          data-testid="button-ai-recommendation"
          onClick={onGetRecommendation}
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Generating Magic...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 mr-2" />
              Get AI Recommendation
            </>
          )}
        </Button>
      </div>
    </Card>
  );
}
