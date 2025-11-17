// Utility functions for pose detection and angle calculations

export interface Point {
  x: number;
  y: number;
  z?: number;
}

/**
 * Calculate angle between three points (in degrees)
 * @param a First point (e.g., shoulder)
 * @param b Middle point (e.g., elbow)
 * @param c Last point (e.g., wrist)
 */
export const calculateAngle = (a: Point, b: Point, c: Point): number => {
  const radians = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
  let angle = Math.abs(radians * 180.0 / Math.PI);
  
  if (angle > 180.0) {
    angle = 360 - angle;
  }
  
  return angle;
};

/**
 * Calculate distance between two points
 */
export const calculateDistance = (a: Point, b: Point): number => {
  return Math.sqrt(Math.pow(b.x - a.x, 2) + Math.pow(b.y - a.y, 2));
};

/**
 * Check if angle is within range
 */
export const isAngleInRange = (angle: number, min: number, max: number): boolean => {
  return angle >= min && angle <= max;
};

/**
 * Get exercise-specific landmarks
 */
export const getExerciseLandmarks = (landmarks: any[], exercise: string) => {
  // MediaPipe Pose Landmark indices
  const LEFT_SHOULDER = 11;
  const RIGHT_SHOULDER = 12;
  const LEFT_ELBOW = 13;
  const RIGHT_ELBOW = 14;
  const LEFT_WRIST = 15;
  const RIGHT_WRIST = 16;
  const LEFT_HIP = 23;
  const RIGHT_HIP = 24;
  const LEFT_KNEE = 25;
  const RIGHT_KNEE = 26;
  const LEFT_ANKLE = 27;
  const RIGHT_ANKLE = 28;

  switch (exercise) {
    case 'bicep-curls':
      return {
        leftArm: {
          shoulder: landmarks[LEFT_SHOULDER],
          elbow: landmarks[LEFT_ELBOW],
          wrist: landmarks[LEFT_WRIST]
        },
        rightArm: {
          shoulder: landmarks[RIGHT_SHOULDER],
          elbow: landmarks[RIGHT_ELBOW],
          wrist: landmarks[RIGHT_WRIST]
        }
      };
    
    case 'push-ups':
      return {
        leftArm: {
          shoulder: landmarks[LEFT_SHOULDER],
          elbow: landmarks[LEFT_ELBOW],
          wrist: landmarks[LEFT_WRIST]
        },
        rightArm: {
          shoulder: landmarks[RIGHT_SHOULDER],
          elbow: landmarks[RIGHT_ELBOW],
          wrist: landmarks[RIGHT_WRIST]
        },
        body: {
          leftShoulder: landmarks[LEFT_SHOULDER],
          rightShoulder: landmarks[RIGHT_SHOULDER],
          leftHip: landmarks[LEFT_HIP],
          rightHip: landmarks[RIGHT_HIP]
        }
      };
    
    case 'squats':
      return {
        leftLeg: {
          hip: landmarks[LEFT_HIP],
          knee: landmarks[LEFT_KNEE],
          ankle: landmarks[LEFT_ANKLE]
        },
        rightLeg: {
          hip: landmarks[RIGHT_HIP],
          knee: landmarks[RIGHT_KNEE],
          ankle: landmarks[RIGHT_ANKLE]
        },
        body: {
          leftShoulder: landmarks[LEFT_SHOULDER],
          leftHip: landmarks[LEFT_HIP],
          leftAnkle: landmarks[LEFT_ANKLE]
        }
      };
    
    default:
      return null;
  }
};

/**
 * Bicep curl detection logic
 */
export const detectBicepCurl = (landmarks: any[], prevState: any) => {
  const exerciseLandmarks = getExerciseLandmarks(landmarks, 'bicep-curls');
  if (!exerciseLandmarks) return { reps: prevState.reps, stage: prevState.stage, feedback: [] };

  // Use right arm for detection (can be extended for left arm)
  const { shoulder, elbow, wrist } = exerciseLandmarks.rightArm;
  const angle = calculateAngle(shoulder, elbow, wrist);

  const feedback: string[] = [];
  let stage = prevState.stage;
  let reps = prevState.reps;

  // Check elbow position (should be close to body)
  const shoulderToElbow = { x: elbow.x - shoulder.x, y: elbow.y - shoulder.y };
  if (Math.abs(shoulderToElbow.x) > 0.15) {
    feedback.push("Keep elbows close to body");
  }

  // Rep counting logic
  if (angle > 160) {
    if (stage === 'up') {
      reps += 1;
    }
    stage = 'down';
  } else if (angle < 50) {
    stage = 'up';
  }

  // Form feedback
  if (angle < 30) {
    feedback.push("Don't curl too high");
  }

  return { reps, stage, feedback, angle, form: feedback.length === 0 ? 'perfect' : 'warning' };
};

/**
 * Push-up detection logic
 */
export const detectPushUp = (landmarks: any[], prevState: any) => {
  const exerciseLandmarks = getExerciseLandmarks(landmarks, 'push-ups');
  if (!exerciseLandmarks) return { reps: prevState.reps, stage: prevState.stage, feedback: [] };

  const { shoulder, elbow, wrist } = exerciseLandmarks.rightArm;
  const { leftShoulder, rightShoulder, leftHip, rightHip } = exerciseLandmarks.body;
  
  const elbowAngle = calculateAngle(shoulder, elbow, wrist);
  
  // Check body alignment (should be straight)
  const bodyAngle = calculateAngle(rightShoulder, rightHip, 
    { x: rightHip.x, y: rightHip.y + 0.1, z: rightHip.z });

  const feedback: string[] = [];
  let stage = prevState.stage;
  let reps = prevState.reps;

  // Body alignment check
  if (bodyAngle < 160 || bodyAngle > 200) {
    feedback.push("Keep body straight");
  }

  // Rep counting
  if (elbowAngle < 90) {
    stage = 'down';
  } else if (elbowAngle > 160 && stage === 'down') {
    reps += 1;
    stage = 'up';
  }

  // Form feedback
  if (elbowAngle < 70) {
    feedback.push("Go lower");
  }

  return { reps, stage, feedback, angle: elbowAngle, form: feedback.length === 0 ? 'perfect' : 'warning' };
};

/**
 * Squat detection logic
 */
export const detectSquat = (landmarks: any[], prevState: any) => {
  const exerciseLandmarks = getExerciseLandmarks(landmarks, 'squats');
  if (!exerciseLandmarks) return { reps: prevState.reps, stage: prevState.stage, feedback: [] };

  const { hip, knee, ankle } = exerciseLandmarks.rightLeg;
  const { leftShoulder, leftHip, leftAnkle } = exerciseLandmarks.body;
  
  const kneeAngle = calculateAngle(hip, knee, ankle);
  const bodyAngle = calculateAngle(leftShoulder, leftHip, leftAnkle);

  const feedback: string[] = [];
  let stage = prevState.stage;
  let reps = prevState.reps;

  // Back posture check
  if (bodyAngle < 150) {
    feedback.push("Keep back straight");
  }

  // Rep counting
  if (kneeAngle < 90) {
    stage = 'down';
  } else if (kneeAngle > 160 && stage === 'down') {
    reps += 1;
    stage = 'up';
  }

  // Depth feedback
  if (kneeAngle > 100 && stage === 'down') {
    feedback.push("Go deeper");
  }

  return { reps, stage, feedback, angle: kneeAngle, form: feedback.length === 0 ? 'perfect' : 'warning' };
};

/**
 * Main exercise detector
 */
export const detectExercise = (exercise: string, landmarks: any[], prevState: any) => {
  const normalizedExercise = exercise.toLowerCase();
  
  if (normalizedExercise.includes('bicep') || normalizedExercise.includes('curl')) {
    return detectBicepCurl(landmarks, prevState);
  } else if (normalizedExercise.includes('push-up') || normalizedExercise.includes('pushup')) {
    return detectPushUp(landmarks, prevState);
  } else if (normalizedExercise.includes('squat')) {
    return detectSquat(landmarks, prevState);
  }
  
  return { 
    reps: prevState.reps, 
    stage: prevState.stage, 
    feedback: ['Exercise not yet supported'], 
    angle: 0,
    form: 'warning' as const
  };
};
