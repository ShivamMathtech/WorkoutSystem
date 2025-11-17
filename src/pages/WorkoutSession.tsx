import { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate, useParams } from "react-router-dom";
import { Camera, Play, Pause, X, CheckCircle2, AlertCircle, RefreshCw } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { usePoseDetection } from "@/hooks/usePoseDetection";
import { toast } from "sonner";

const WorkoutSession = () => {
  const navigate = useNavigate();
  const { workoutName } = useParams();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [timer, setTimer] = useState(0);
  const [targetReps] = useState(15);

  const {
    isLoading,
    isReady,
    error,
    reps,
    stage,
    feedback,
    angle,
    form,
    calories,
    startDetection,
    stopDetection,
    reset
  } = usePoseDetection(workoutName || 'bicep-curls');

  // Timer effect
  useEffect(() => {
    if (isActive) {
      const interval = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isActive]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopDetection();
    };
  }, [stopDetection]);

  const handleStart = async () => {
    if (!videoRef.current || !canvasRef.current) {
      toast.error('Video elements not ready');
      return;
    }

    if (!isReady) {
      toast.error('Pose detection not initialized yet. Please wait...');
      return;
    }

    try {
      await startDetection(videoRef.current, canvasRef.current);
      setIsActive(true);
      toast.success('Workout started! Position yourself in frame.');
    } catch (error) {
      console.error('Failed to start workout:', error);
      toast.error('Failed to start camera. Please check permissions.');
    }
  };

  const handlePause = () => {
    setIsActive(false);
    stopDetection();
  };

  const handleReset = () => {
    reset();
    setTimer(0);
    toast.info('Workout reset');
  };

  const handleFinish = () => {
    stopDetection();
    toast.success(`Great work! ${reps} reps completed!`);
    navigate('/dashboard');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-dark">
      {/* Header */}
      <header className="border-b border-border bg-card/30 backdrop-blur-sm p-4">
        <div className="container mx-auto flex items-center justify-between">
          <h1 className="text-xl font-bold text-foreground capitalize">
            {workoutName?.replace(/-/g, ' ')}
          </h1>
          <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard')}>
            <X className="w-6 h-6" />
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Camera Feed */}
          <div className="lg:col-span-2">
            <Card className="bg-card border-border shadow-card">
              <CardContent className="p-0">
                <div className="relative aspect-video bg-muted rounded-t-lg overflow-hidden">
                  {/* Video element (hidden, used for processing) */}
                  <video
                    ref={videoRef}
                    className="absolute inset-0 w-full h-full object-cover"
                    playsInline
                  />
                  
                  {/* Canvas for pose visualization */}
                  <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full object-cover z-10"
                    width={1280}
                    height={720}
                  />

                  {/* Loading overlay */}
                  {isLoading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-background/80 z-20">
                      <div className="text-center">
                        <Camera className="w-16 h-16 text-primary animate-pulse mx-auto mb-4" />
                        <p className="text-foreground">Initializing AI pose detection...</p>
                      </div>
                    </div>
                  )}

                  {/* Error overlay */}
                  {error && (
                    <div className="absolute inset-0 flex items-center justify-center bg-background/80 z-20">
                      <div className="text-center max-w-md">
                        <AlertCircle className="w-16 h-16 text-destructive mx-auto mb-4" />
                        <p className="text-destructive font-semibold mb-2">Error</p>
                        <p className="text-muted-foreground text-sm">{error}</p>
                      </div>
                    </div>
                  )}

                  {/* Instructions overlay (before starting) */}
                  {!isActive && !isLoading && !error && (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20 z-20">
                      <div className="text-center">
                        <Camera className="w-16 h-16 text-primary mx-auto mb-4" />
                        <p className="text-foreground font-semibold mb-2">Ready to start!</p>
                        <p className="text-sm text-muted-foreground">Position yourself in frame and press Start</p>
                      </div>
                    </div>
                  )}
                  
                  {/* Form Status Indicator */}
                  {isActive && (
                    <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-30">
                      <div className="bg-card/90 backdrop-blur-sm rounded-lg px-4 py-2 border border-border">
                        <p className="text-xs text-muted-foreground mb-1">Form Feedback</p>
                        {feedback.length > 0 ? (
                          <div className="space-y-1">
                            {feedback.map((fb, i) => (
                              <p key={i} className="text-sm text-foreground">• {fb}</p>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-accent font-semibold">Perfect form! 🎯</p>
                        )}
                      </div>
                      
                      <div className={`px-4 py-2 rounded-lg font-semibold border-2 ${
                        form === "perfect" ? "bg-accent/90 text-accent-foreground border-accent" :
                        form === "warning" ? "bg-yellow-500/90 text-white border-yellow-600" :
                        "bg-destructive/90 text-destructive-foreground border-destructive"
                      }`}>
                        {form === "perfect" ? "Perfect! ✓" : 
                         form === "warning" ? "Adjust ⚠" : 
                         "Check Form ✗"}
                      </div>
                    </div>
                  )}

                  {/* Phase & Angle Indicator */}
                  {isActive && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30">
                      <div className="bg-card/90 backdrop-blur-sm rounded-full px-6 py-3 border border-border">
                        <div className="flex items-center gap-4">
                          <div className="text-center">
                            <p className="text-xs text-muted-foreground">Phase</p>
                            <p className="text-lg font-bold text-foreground uppercase">{stage}</p>
                          </div>
                          <div className="w-px h-8 bg-border" />
                          <div className="text-center">
                            <p className="text-xs text-muted-foreground">Angle</p>
                            <p className="text-lg font-bold text-primary">{Math.round(angle)}°</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Controls */}
                <div className="p-6 flex gap-4 justify-center flex-wrap">
                  {!isActive ? (
                    <>
                      <Button 
                        size="lg" 
                        className="bg-gradient-primary text-primary-foreground px-12"
                        onClick={handleStart}
                        disabled={isLoading || !isReady}
                      >
                        <Play className="w-5 h-5 mr-2" />
                        {isLoading ? 'Initializing...' : 'Start Workout'}
                      </Button>
                      {reps > 0 && (
                        <Button 
                          size="lg" 
                          variant="outline"
                          onClick={handleReset}
                        >
                          <RefreshCw className="w-5 h-5 mr-2" />
                          Reset
                        </Button>
                      )}
                    </>
                  ) : (
                    <>
                      <Button 
                        size="lg" 
                        variant="outline"
                        onClick={handlePause}
                      >
                        <Pause className="w-5 h-5 mr-2" />
                        Pause
                      </Button>
                      <Button 
                        size="lg" 
                        className="bg-gradient-success text-accent-foreground"
                        onClick={handleFinish}
                      >
                        <CheckCircle2 className="w-5 h-5 mr-2" />
                        Finish
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Stats Panel */}
          <div className="space-y-6">
            {/* Rep Counter */}
            <Card className="bg-gradient-primary text-primary-foreground shadow-glow">
              <CardContent className="p-8 text-center">
                <p className="text-sm uppercase tracking-wide mb-2 opacity-90">Rep Count</p>
                <p className="text-6xl font-bold">{reps}</p>
              </CardContent>
            </Card>

            {/* Workout Stats */}
            <Card className="bg-card border-border shadow-card">
              <CardContent className="p-6 space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Duration</span>
                    <span className="text-xl font-bold text-foreground">{formatTime(timer)}</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Calories</span>
                    <span className="text-xl font-bold text-accent">{calories.toFixed(0)}</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Form Accuracy</span>
                    <span className="text-xl font-bold text-secondary">
                      {form === "perfect" ? "95%" : form === "warning" ? "75%" : "50%"}
                    </span>
                  </div>
                  <Progress 
                    value={form === "perfect" ? 95 : form === "warning" ? 75 : 50} 
                    className="h-2"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Target Reps</span>
                    <span className="text-sm text-muted-foreground">{reps}/{targetReps}</span>
                  </div>
                  <Progress value={(reps / targetReps) * 100} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card className="bg-card border-border shadow-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-primary" />
                  Exercise Tips
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {workoutName?.includes('bicep') && (
                    <>
                      <li>• Keep elbows close to body</li>
                      <li>• Control the movement</li>
                      <li>• Full range of motion</li>
                      <li>• Don't swing your body</li>
                    </>
                  )}
                  {workoutName?.includes('push') && (
                    <>
                      <li>• Keep body straight</li>
                      <li>• Hands shoulder-width apart</li>
                      <li>• Lower until 90° angle</li>
                      <li>• Engage your core</li>
                    </>
                  )}
                  {workoutName?.includes('squat') && (
                    <>
                      <li>• Keep back straight</li>
                      <li>• Knees over toes</li>
                      <li>• Go parallel or lower</li>
                      <li>• Push through heels</li>
                    </>
                  )}
                  {!workoutName?.match(/bicep|push|squat/) && (
                    <>
                      <li>• Maintain proper form</li>
                      <li>• Control your breathing</li>
                      <li>• Focus on technique</li>
                      <li>• Stay consistent</li>
                    </>
                  )}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkoutSession;
