import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Apple, Coffee, Sun, Moon, Droplets } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const Diet = () => {
  const navigate = useNavigate();

  const dailyTarget = {
    calories: 2000,
    consumed: 1450,
    protein: 150,
    carbs: 200,
    fats: 65,
    water: 8
  };

  const meals = [
    {
      time: "Breakfast",
      icon: Coffee,
      items: [
        { name: "Oatmeal with berries", calories: 300, protein: 10 },
        { name: "Scrambled eggs (2)", calories: 140, protein: 12 },
        { name: "Green tea", calories: 0, protein: 0 }
      ]
    },
    {
      time: "Lunch",
      icon: Sun,
      items: [
        { name: "Grilled chicken breast", calories: 280, protein: 53 },
        { name: "Brown rice (1 cup)", calories: 215, protein: 5 },
        { name: "Mixed vegetables", calories: 80, protein: 4 }
      ]
    },
    {
      time: "Snack",
      icon: Apple,
      items: [
        { name: "Protein shake", calories: 200, protein: 25 },
        { name: "Banana", calories: 105, protein: 1 }
      ]
    },
    {
      time: "Dinner",
      icon: Moon,
      items: [
        { name: "Baked salmon", calories: 280, protein: 40 },
        { name: "Sweet potato", calories: 180, protein: 4 },
        { name: "Broccoli", calories: 55, protein: 4 }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-dark">
      {/* Header */}
      <header className="border-b border-border bg-card/30 backdrop-blur-sm p-4">
        <div className="container mx-auto flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard')}>
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <h1 className="text-2xl font-bold text-foreground">Diet Plan</h1>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8 space-y-6">
        {/* Daily Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-card border-border shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="bg-gradient-primary w-10 h-10 rounded-lg flex items-center justify-center text-white">
                  <Apple className="w-5 h-5" />
                </div>
                Daily Calories
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-baseline">
                  <span className="text-3xl font-bold text-foreground">{dailyTarget.consumed}</span>
                  <span className="text-muted-foreground">/ {dailyTarget.calories} kcal</span>
                </div>
                <Progress value={(dailyTarget.consumed / dailyTarget.calories) * 100} className="h-3" />
                <p className="text-sm text-muted-foreground">
                  {dailyTarget.calories - dailyTarget.consumed} calories remaining
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="bg-gradient-success w-10 h-10 rounded-lg flex items-center justify-center text-white">
                  <Droplets className="w-5 h-5" />
                </div>
                Water Intake
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-baseline">
                  <span className="text-3xl font-bold text-foreground">6</span>
                  <span className="text-muted-foreground">/ {dailyTarget.water} glasses</span>
                </div>
                <Progress value={(6 / dailyTarget.water) * 100} className="h-3" />
                <p className="text-sm text-muted-foreground">
                  {dailyTarget.water - 6} more glasses to reach your goal
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Macros */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle>Macronutrients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-6">
              <MacroCard label="Protein" value={120} target={dailyTarget.protein} color="bg-gradient-primary" />
              <MacroCard label="Carbs" value={165} target={dailyTarget.carbs} color="bg-gradient-secondary" />
              <MacroCard label="Fats" value={48} target={dailyTarget.fats} color="bg-gradient-success" />
            </div>
          </CardContent>
        </Card>

        {/* Meal Plan */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Today's Meals</h2>
          {meals.map((meal, index) => (
            <Card key={index} className="bg-card border-border shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-gradient-primary w-12 h-12 rounded-lg flex items-center justify-center text-white">
                    <meal.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{meal.time}</h3>
                </div>
                <div className="space-y-3">
                  {meal.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                      <span className="text-foreground">{item.name}</span>
                      <div className="flex gap-6 text-sm">
                        <span className="text-muted-foreground">{item.calories} cal</span>
                        <span className="text-accent font-semibold">{item.protein}g protein</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-border flex justify-between">
                  <span className="font-semibold text-foreground">Total</span>
                  <div className="flex gap-6">
                    <span className="text-muted-foreground">
                      {meal.items.reduce((sum, item) => sum + item.calories, 0)} cal
                    </span>
                    <span className="text-accent font-semibold">
                      {meal.items.reduce((sum, item) => sum + item.protein, 0)}g protein
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Action Button */}
        <Card className="bg-gradient-primary text-primary-foreground shadow-glow">
          <CardContent className="p-6 text-center">
            <h3 className="text-xl font-semibold mb-2">Need a custom meal plan?</h3>
            <p className="text-sm opacity-90 mb-4">Get AI-powered nutrition recommendations</p>
            <Button variant="secondary" className="bg-white/20 text-white hover:bg-white/30">
              Generate New Plan
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const MacroCard = ({ label, value, target, color }: any) => (
  <div>
    <div className={`${color} h-2 rounded-full mb-2`} style={{ width: `${(value / target) * 100}%` }} />
    <div className="flex justify-between items-baseline">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-lg font-bold text-foreground">{value}g</span>
    </div>
    <p className="text-xs text-muted-foreground">of {target}g</p>
  </div>
);

export default Diet;
