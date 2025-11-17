import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Activity, Dumbbell, Target, TrendingUp } from "lucide-react";

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-dark flex flex-col">
      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 text-center">
        <div className="mb-8 relative">
          <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl rounded-full" />
          <Dumbbell className="w-20 h-20 text-primary relative z-10 animate-float" />
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">
          FitAI Coach
        </h1>
        
        <p className="text-xl text-muted-foreground mb-12 max-w-2xl">
          Your AI-powered virtual workout assistant with real-time pose detection, 
          personalized plans, and smart nutrition guidance
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl w-full">
          <FeatureCard 
            icon={<Activity className="w-8 h-8" />}
            title="Real-Time Tracking"
            description="AI counts reps and validates your form instantly"
          />
          <FeatureCard 
            icon={<Target className="w-8 h-8" />}
            title="Smart Plans"
            description="Personalized workouts based on your goals"
          />
          <FeatureCard 
            icon={<TrendingUp className="w-8 h-8" />}
            title="Track Progress"
            description="Detailed analytics and achievement system"
          />
        </div>

        <Button 
          size="lg" 
          className="bg-gradient-primary text-primary-foreground text-lg px-12 py-6 shadow-glow hover:scale-105 transition-transform"
          onClick={() => navigate('/onboarding')}
        >
          Get Started
        </Button>
      </div>

      {/* Footer */}
      <div className="py-6 text-center text-sm text-muted-foreground">
        Transform your fitness journey with AI
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => {
  return (
    <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 hover:shadow-card transition-all hover:scale-105">
      <div className="text-primary mb-4">{icon}</div>
      <h3 className="font-semibold text-lg mb-2 text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
};

export default Welcome;
