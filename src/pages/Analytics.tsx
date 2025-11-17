import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Award, Flame, TrendingUp, Activity, Target } from "lucide-react";

const Analytics = () => {
  const navigate = useNavigate();

  const weeklyData = [
    { day: "Mon", reps: 85, calories: 320, accuracy: 88 },
    { day: "Tue", reps: 95, calories: 380, accuracy: 92 },
    { day: "Wed", reps: 78, calories: 290, accuracy: 85 },
    { day: "Thu", reps: 102, calories: 420, accuracy: 94 },
    { day: "Fri", reps: 88, calories: 350, accuracy: 90 },
    { day: "Sat", reps: 110, calories: 450, accuracy: 96 },
    { day: "Sun", reps: 0, calories: 0, accuracy: 0 }
  ];

  const achievements = [
    { title: "7-Day Streak", icon: Flame, earned: true },
    { title: "1000 Reps", icon: Target, earned: true },
    { title: "Perfect Form", icon: Award, earned: true },
    { title: "Early Bird", icon: TrendingUp, earned: false }
  ];

  const maxReps = Math.max(...weeklyData.map(d => d.reps));
  const maxCalories = Math.max(...weeklyData.map(d => d.calories));

  return (
    <div className="min-h-screen bg-gradient-dark">
      {/* Header */}
      <header className="border-b border-border bg-card/30 backdrop-blur-sm p-4">
        <div className="container mx-auto flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard')}>
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8 space-y-6">
        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatCard icon={<Activity />} label="Total Reps" value="558" change="+12%" />
          <StatCard icon={<Flame />} label="Calories Burned" value="2,210" change="+8%" />
          <StatCard icon={<Target />} label="Avg Accuracy" value="92%" change="+3%" />
          <StatCard icon={<TrendingUp />} label="Active Days" value="6/7" change="+1" />
        </div>

        {/* Weekly Progress Chart */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle>Weekly Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {/* Reps Chart */}
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-4">Reps Completed</h4>
                <div className="flex items-end gap-4 h-40">
                  {weeklyData.map((data, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center gap-2">
                      <div className="w-full bg-gradient-primary rounded-t-lg transition-all hover:opacity-80" 
                           style={{ height: `${(data.reps / maxReps) * 100}%` }}>
                      </div>
                      <span className="text-xs text-muted-foreground">{data.day}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Calories Chart */}
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-4">Calories Burned</h4>
                <div className="flex items-end gap-4 h-40">
                  {weeklyData.map((data, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center gap-2">
                      <div className="w-full bg-gradient-secondary rounded-t-lg transition-all hover:opacity-80" 
                           style={{ height: `${(data.calories / maxCalories) * 100}%` }}>
                      </div>
                      <span className="text-xs text-muted-foreground">{data.day}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-6 h-6 text-primary" />
              Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {achievements.map((achievement, index) => (
                <div key={index} 
                     className={`p-6 rounded-xl border-2 text-center transition-all ${
                       achievement.earned 
                         ? 'bg-gradient-primary border-primary shadow-glow' 
                         : 'bg-muted/50 border-border'
                     }`}>
                  <achievement.icon className={`w-8 h-8 mx-auto mb-2 ${
                    achievement.earned ? 'text-white' : 'text-muted-foreground'
                  }`} />
                  <p className={`text-sm font-semibold ${
                    achievement.earned ? 'text-white' : 'text-muted-foreground'
                  }`}>
                    {achievement.title}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Workout History */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle>Recent Workouts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { date: "Today", workout: "Bicep Curls", reps: 45, calories: 180, accuracy: 94 },
                { date: "Yesterday", workout: "Push-Ups", reps: 60, calories: 220, accuracy: 96 },
                { date: "2 days ago", workout: "Squats", reps: 48, calories: 210, accuracy: 90 },
                { date: "3 days ago", workout: "Shoulder Press", reps: 36, calories: 150, accuracy: 88 }
              ].map((workout, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-semibold text-foreground">{workout.workout}</p>
                    <p className="text-sm text-muted-foreground">{workout.date}</p>
                  </div>
                  <div className="flex gap-6 text-sm">
                    <div className="text-center">
                      <p className="text-muted-foreground">Reps</p>
                      <p className="font-semibold text-foreground">{workout.reps}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-muted-foreground">Calories</p>
                      <p className="font-semibold text-accent">{workout.calories}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-muted-foreground">Accuracy</p>
                      <p className="font-semibold text-secondary">{workout.accuracy}%</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, change }: any) => (
  <Card className="bg-card border-border shadow-card">
    <CardContent className="p-6">
      <div className="flex items-center justify-between mb-2">
        <div className="text-primary">{icon}</div>
        <span className="text-xs text-accent font-semibold">{change}</span>
      </div>
      <p className="text-sm text-muted-foreground mb-1">{label}</p>
      <p className="text-2xl font-bold text-foreground">{value}</p>
    </CardContent>
  </Card>
);

export default Analytics;
