import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    height: "",
    weight: "",
    goal: "muscle_gain",
    experience: "beginner",
    bodyType: "mesomorph"
  });

  const handleSubmit = () => {
    // Store in localStorage for now
    localStorage.setItem('userProfile', JSON.stringify(formData));
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-dark flex items-center justify-center p-6">
      <Card className="w-full max-w-2xl bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="text-2xl text-center">
            {step === 1 ? "Tell us about yourself" : "Your fitness goals"}
          </CardTitle>
          <div className="flex gap-2 mt-4">
            <div className={`h-2 flex-1 rounded-full ${step >= 1 ? 'bg-gradient-primary' : 'bg-muted'}`} />
            <div className={`h-2 flex-1 rounded-full ${step >= 2 ? 'bg-gradient-primary' : 'bg-muted'}`} />
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {step === 1 ? (
            <>
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input 
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Enter your name"
                />
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input 
                    id="age"
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData({...formData, age: e.target.value})}
                    placeholder="25"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="height">Height (cm)</Label>
                  <Input 
                    id="height"
                    type="number"
                    value={formData.height}
                    onChange={(e) => setFormData({...formData, height: e.target.value})}
                    placeholder="175"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input 
                    id="weight"
                    type="number"
                    value={formData.weight}
                    onChange={(e) => setFormData({...formData, weight: e.target.value})}
                    placeholder="70"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Body Type</Label>
                <RadioGroup value={formData.bodyType} onValueChange={(value) => setFormData({...formData, bodyType: value})}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="ectomorph" id="ectomorph" />
                    <Label htmlFor="ectomorph" className="cursor-pointer">Ectomorph (Lean, fast metabolism)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="mesomorph" id="mesomorph" />
                    <Label htmlFor="mesomorph" className="cursor-pointer">Mesomorph (Athletic, builds muscle easily)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="endomorph" id="endomorph" />
                    <Label htmlFor="endomorph" className="cursor-pointer">Endomorph (Gains weight easily)</Label>
                  </div>
                </RadioGroup>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-2">
                <Label>Primary Goal</Label>
                <RadioGroup value={formData.goal} onValueChange={(value) => setFormData({...formData, goal: value})}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="weight_loss" id="weight_loss" />
                    <Label htmlFor="weight_loss" className="cursor-pointer">Weight Loss</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="muscle_gain" id="muscle_gain" />
                    <Label htmlFor="muscle_gain" className="cursor-pointer">Muscle Gain</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="general_fitness" id="general_fitness" />
                    <Label htmlFor="general_fitness" className="cursor-pointer">General Fitness</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label>Experience Level</Label>
                <RadioGroup value={formData.experience} onValueChange={(value) => setFormData({...formData, experience: value})}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="beginner" id="beginner" />
                    <Label htmlFor="beginner" className="cursor-pointer">Beginner (0-6 months)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="intermediate" id="intermediate" />
                    <Label htmlFor="intermediate" className="cursor-pointer">Intermediate (6 months - 2 years)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="advanced" id="advanced" />
                    <Label htmlFor="advanced" className="cursor-pointer">Advanced (2+ years)</Label>
                  </div>
                </RadioGroup>
              </div>
            </>
          )}

          <div className="flex gap-4 pt-4">
            {step > 1 && (
              <Button variant="outline" onClick={() => setStep(step - 1)} className="flex-1">
                Back
              </Button>
            )}
            <Button 
              onClick={() => step === 1 ? setStep(2) : handleSubmit()} 
              className="flex-1 bg-gradient-primary text-primary-foreground"
            >
              {step === 1 ? 'Continue' : 'Start Training'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Onboarding;
