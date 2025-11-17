import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Activity, Dumbbell, Flame, Target, TrendingUp, Menu, Apple, BarChart3 } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const Dashboard = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  const [streak, setStreak] = useState(5);

  useEffect(() => {
    const profile = localStorage.getItem('userProfile');
    if (profile) {
      const data = JSON.parse(profile);
      setUserName(data.name || "Athlete");
    }
  }, []);

  const workouts = [
    { id: 1, name: "Bicep Curls", icon: Dumbbell, sets: "3x12", calories: 80, duration: "15 min" },
    { id: 2, name: "Push-Ups", icon: Activity, sets: "3x15", calories: 120, duration: "10 min" },
    { id: 3, name: "Squats", icon: Target, sets: "4x12", calories: 150, duration: "20 min" },
    { id: 4, name: "Shoulder Press", icon: TrendingUp, sets: "3x10", calories: 100, duration: "15 min" },
  ];

  return (
    <div className="min-h-screen bg-gradient-dark">
      {/* Header */}
      <header className="border-b border-border bg-card/30 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Dumbbell className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold text-foreground">FitAI Coach</span>
          </div>
          <nav className="hidden md:flex gap-6">
            <Button variant="ghost" onClick={() => navigate('/dashboard')}>Home</Button>
            <Button variant="ghost" onClick={() => navigate('/workout-plan')}>Workout Plan</Button>
            <Button variant="ghost" onClick={() => navigate('/diet')}>Diet</Button>
            <Button variant="ghost" onClick={() => navigate('/analytics')}>Analytics</Button>
          </nav>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8 space-y-8">
        {/* Welcome Section */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-foreground">
            Good Morning, {userName}! 👋
          </h1>
          <p className="text-muted-foreground">Ready to crush today's workout?</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatCard 
            icon={<Flame className="w-6 h-6" />}
            label="Current Streak"
            value={`${streak} days`}
            gradient="bg-gradient-primary"
          />
          <StatCard 
            icon={<Activity className="w-6 h-6" />}
            label="Calories Burned"
            value="1,240"
            gradient="bg-gradient-secondary"
          />
          <StatCard 
            icon={<Target className="w-6 h-6" />}
            label="Weekly Goal"
            value="70%"
            gradient="bg-gradient-success"
          />
          <StatCard 
            icon={<TrendingUp className="w-6 h-6" />}
            label="Form Score"
            value="92%"
            gradient="bg-gradient-primary"
          />
        </div>

        {/* Today's Workout Plan */}
        <Card className="bg-card border-border shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-foreground">Today's Workouts</h2>
              <Button variant="outline" onClick={() => navigate('/workout-plan')}>
                View Full Plan
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {workouts.map((workout) => (
                <WorkoutCard key={workout.id} workout={workout} navigate={navigate} />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ActionCard 
            icon={<Dumbbell className="w-8 h-8" />}
            title="Start Workout"
            description="Begin your AI-guided session"
            onClick={() => navigate('/workout/bicep-curls')}
            gradient="bg-gradient-primary"
          />
          <ActionCard 
            icon={<Apple className="w-8 h-8" />}
            title="Diet Plan"
            description="View today's meal plan"
            onClick={() => navigate('/diet')}
            gradient="bg-gradient-success"
          />
          <ActionCard 
            icon={<BarChart3 className="w-8 h-8" />}
            title="Analytics"
            description="Track your progress"
            onClick={() => navigate('/analytics')}
            gradient="bg-gradient-secondary"
          />
        </div>

        {/* Daily Progress */}
        <Card className="bg-card border-border shadow-card">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-4 text-foreground">Daily Progress</h3>
            <div className="space-y-4">
              <ProgressItem label="Workouts Completed" value={60} total={100} />
              <ProgressItem label="Calories Burned" value={1240} total={2000} />
              <ProgressItem label="Active Minutes" value={35} total={60} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, gradient }: any) => (
  <Card className="bg-card border-border shadow-card hover:shadow-glow transition-shadow">
    <CardContent className="p-6">
      <div className={`${gradient} w-12 h-12 rounded-xl flex items-center justify-center text-white mb-4`}>
        {icon}
      </div>
      <p className="text-sm text-muted-foreground mb-1">{label}</p>
      <p className="text-2xl font-bold text-foreground">{value}</p>
    </CardContent>
  </Card>
);

const WorkoutCard = ({ workout, navigate }: any) => (
  <Card className="bg-muted/50 border-border hover:bg-muted/70 transition-colors cursor-pointer" onClick={() => navigate(`/workout/${workout.name.toLowerCase().replace(/\s+/g, '-')}`)}>
    <CardContent className="p-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="bg-gradient-primary w-12 h-12 rounded-lg flex items-center justify-center text-white">
          <workout.icon className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">{workout.name}</h3>
          <p className="text-sm text-muted-foreground">{workout.sets} • {workout.duration}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm text-muted-foreground">Est. Calories</p>
        <p className="font-semibold text-accent">{workout.calories}</p>
      </div>
    </CardContent>
  </Card>
);

const ActionCard = ({ icon, title, description, onClick, gradient }: any) => (
  <Card className="bg-card border-border shadow-card hover:shadow-glow transition-all hover:scale-105 cursor-pointer" onClick={onClick}>
    <CardContent className="p-6 text-center">
      <div className={`${gradient} w-16 h-16 rounded-2xl flex items-center justify-center text-white mx-auto mb-4`}>
        {icon}
      </div>
      <h3 className="font-semibold text-lg text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </CardContent>
  </Card>
);

const ProgressItem = ({ label, value, total }: any) => (
  <div>
    <div className="flex justify-between mb-2">
      <span className="text-sm text-foreground">{label}</span>
      <span className="text-sm text-muted-foreground">{value}/{total}</span>
    </div>
    <Progress value={(value / total) * 100} className="h-2" />
  </div>
);

export default Dashboard;
