import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Dumbbell, Activity, Heart, Zap } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const WorkoutPlan = () => {
  const navigate = useNavigate();

  const weeklyPlan = [
    { day: "Monday", focus: "Arms & Shoulders", exercises: ["Bicep Curls", "Tricep Dips", "Shoulder Press", "Lateral Raises"], duration: "45 min", icon: Dumbbell },
    { day: "Tuesday", focus: "Lower Body", exercises: ["Squats", "Lunges", "Leg Press", "Calf Raises"], duration: "50 min", icon: Activity },
    { day: "Wednesday", focus: "Cardio & Core", exercises: ["Running", "Plank", "Mountain Climbers", "Burpees"], duration: "30 min", icon: Heart },
    { day: "Thursday", focus: "Chest & Back", exercises: ["Push-Ups", "Pull-Ups", "Bench Press", "Rows"], duration: "45 min", icon: Dumbbell },
    { day: "Friday", focus: "Full Body", exercises: ["Deadlifts", "Squats", "Push-Ups", "Pull-Ups"], duration: "60 min", icon: Zap },
    { day: "Saturday", focus: "HIIT", exercises: ["Burpees", "Jump Squats", "High Knees", "Box Jumps"], duration: "25 min", icon: Zap },
    { day: "Sunday", focus: "Rest & Recovery", exercises: ["Yoga", "Stretching", "Light Walk", "Meditation"], duration: "30 min", icon: Heart }
  ];

  return (
    <div className="min-h-screen bg-gradient-dark">
      {/* Header */}
      <header className="border-b border-border bg-card/30 backdrop-blur-sm p-4">
        <div className="container mx-auto flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard')}>
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <h1 className="text-2xl font-bold text-foreground">Workout Plan</h1>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8 space-y-6">
        {/* Level Selector */}
        <Tabs defaultValue="intermediate" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="beginner">Beginner</TabsTrigger>
            <TabsTrigger value="intermediate">Intermediate</TabsTrigger>
            <TabsTrigger value="advanced">Advanced</TabsTrigger>
          </TabsList>

          <TabsContent value="beginner" className="space-y-4">
            <PlanInfo 
              title="Beginner Plan"
              description="Perfect for starting your fitness journey. Focus on form and building consistent habits."
              weeklyGoal="3-4 workouts per week"
              duration="20-30 min per session"
            />
            <WeeklySchedule plan={weeklyPlan} navigate={navigate} />
          </TabsContent>

          <TabsContent value="intermediate" className="space-y-4">
            <PlanInfo 
              title="Intermediate Plan"
              description="Build strength and endurance with structured progressive overload."
              weeklyGoal="4-5 workouts per week"
              duration="40-50 min per session"
            />
            <WeeklySchedule plan={weeklyPlan} navigate={navigate} />
          </TabsContent>

          <TabsContent value="advanced" className="space-y-4">
            <PlanInfo 
              title="Advanced Plan"
              description="High-intensity training for experienced athletes pushing their limits."
              weeklyGoal="5-6 workouts per week"
              duration="60-90 min per session"
            />
            <WeeklySchedule plan={weeklyPlan} navigate={navigate} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

const PlanInfo = ({ title, description, weeklyGoal, duration }: any) => (
  <Card className="bg-gradient-primary text-primary-foreground shadow-glow">
    <CardContent className="p-6">
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      <p className="text-sm opacity-90 mb-4">{description}</p>
      <div className="flex gap-8">
        <div>
          <p className="text-xs opacity-75">Weekly Goal</p>
          <p className="font-semibold">{weeklyGoal}</p>
        </div>
        <div>
          <p className="text-xs opacity-75">Session Duration</p>
          <p className="font-semibold">{duration}</p>
        </div>
      </div>
    </CardContent>
  </Card>
);

const WeeklySchedule = ({ plan, navigate }: any) => (
  <div className="space-y-4">
    {plan.map((day: any, index: number) => (
      <Card key={index} className="bg-card border-border shadow-card hover:shadow-glow transition-shadow">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-primary w-12 h-12 rounded-lg flex items-center justify-center text-white">
                <day.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-lg">{day.day}</p>
                <p className="text-sm text-muted-foreground font-normal">{day.focus}</p>
              </div>
            </div>
            <span className="text-sm text-muted-foreground">{day.duration}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            {day.exercises.map((exercise: string, exerciseIndex: number) => (
              <div key={exerciseIndex} className="bg-muted/50 rounded-lg px-3 py-2 text-sm text-foreground">
                {exercise}
              </div>
            ))}
          </div>
          <Button 
            className="w-full bg-gradient-secondary text-secondary-foreground"
            onClick={() => navigate('/workout/session')}
          >
            Start {day.day}'s Workout
          </Button>
        </CardContent>
      </Card>
    ))}
  </div>
);

export default WorkoutPlan;
