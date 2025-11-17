import { useEffect, useRef, useState, useCallback } from 'react';
import { PoseLandmarker, FilesetResolver, DrawingUtils } from '@mediapipe/tasks-vision';
import { detectExercise } from '@/utils/poseUtils';

interface PoseDetectionState {
  isLoading: boolean;
  isReady: boolean;
  error: string | null;
  reps: number;
  stage: 'up' | 'down';
  feedback: string[];
  angle: number;
  form: 'perfect' | 'warning' | 'error';
  calories: number;
}

export const usePoseDetection = (exercise: string) => {
  const [state, setState] = useState<PoseDetectionState>({
    isLoading: true,
    isReady: false,
    error: null,
    reps: 0,
    stage: 'down',
    feedback: [],
    angle: 0,
    form: 'perfect',
    calories: 0
  });

  const poseLandmarkerRef = useRef<PoseLandmarker | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const lastVideoTimeRef = useRef<number>(-1);
  const streamRef = useRef<MediaStream | null>(null);

  // Initialize MediaPipe Pose Landmarker
  useEffect(() => {
    const initializePoseLandmarker = async () => {
      try {
        console.log('Initializing MediaPipe Pose Landmarker...');
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
        );

        const poseLandmarker = await PoseLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",
            delegate: "GPU"
          },
          runningMode: "VIDEO",
          numPoses: 1,
          minPoseDetectionConfidence: 0.5,
          minPosePresenceConfidence: 0.5,
          minTrackingConfidence: 0.5
        });

        poseLandmarkerRef.current = poseLandmarker;
        console.log('MediaPipe Pose Landmarker initialized successfully');
        
        setState(prev => ({
          ...prev,
          isLoading: false,
          isReady: true,
          error: null
        }));
      } catch (error) {
        console.error('Failed to initialize MediaPipe:', error);
        setState(prev => ({
          ...prev,
          isLoading: false,
          isReady: false,
          error: 'Failed to initialize pose detection'
        }));
      }
    };

    initializePoseLandmarker();

    return () => {
      if (poseLandmarkerRef.current) {
        poseLandmarkerRef.current.close();
      }
    };
  }, []);

  // Start camera and detection
  const startDetection = useCallback(async (
    videoElement: HTMLVideoElement,
    canvasElement: HTMLCanvasElement
  ) => {
    if (!poseLandmarkerRef.current || !state.isReady) {
      console.error('Pose landmarker not ready');
      return;
    }

    videoRef.current = videoElement;
    canvasRef.current = canvasElement;

    try {
      console.log('Requesting camera access...');
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user'
        },
        audio: false
      });

      streamRef.current = stream;
      videoElement.srcObject = stream;
      
      await new Promise((resolve) => {
        videoElement.onloadedmetadata = resolve;
      });

      await videoElement.play();
      console.log('Camera started successfully');

      // Start detection loop
      detectPose();
    } catch (error) {
      console.error('Failed to start camera:', error);
      setState(prev => ({
        ...prev,
        error: 'Failed to access camera. Please grant camera permissions.'
      }));
    }
  }, [state.isReady]);

  // Detection loop
  const detectPose = useCallback(() => {
    if (!videoRef.current || !canvasRef.current || !poseLandmarkerRef.current) {
      return;
    }

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const poseLandmarker = poseLandmarkerRef.current;

    // Only process if video time has changed (new frame)
    if (video.currentTime !== lastVideoTimeRef.current) {
      lastVideoTimeRef.current = video.currentTime;

      try {
        const results = poseLandmarker.detectForVideo(video, performance.now());

        // Clear canvas
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          if (results.landmarks && results.landmarks.length > 0) {
            const landmarks = results.landmarks[0];

            // Draw pose landmarks
            const drawingUtils = new DrawingUtils(ctx);
            drawingUtils.drawLandmarks(landmarks, {
              radius: 4,
              color: 'rgb(255, 255, 255)',
              fillColor: 'rgb(255, 87, 34)'
            });
            drawingUtils.drawConnectors(landmarks, PoseLandmarker.POSE_CONNECTIONS, {
              color: 'rgb(255, 87, 34)',
              lineWidth: 3
            });

            // Detect exercise and update state
            setState(prev => {
              const detection = detectExercise(exercise, landmarks, {
                reps: prev.reps,
                stage: prev.stage
              });

              // Calculate calories (rough estimate: 0.05 cal per rep)
              const calorieIncrement = detection.reps > prev.reps ? 0.05 : 0;

              return {
                ...prev,
                reps: detection.reps,
                stage: detection.stage as 'up' | 'down',
                feedback: detection.feedback,
                angle: detection.angle || 0,
                form: detection.form as 'perfect' | 'warning' | 'error',
                calories: prev.calories + calorieIncrement
              };
            });
          }
        }
      } catch (error) {
        console.error('Error during pose detection:', error);
      }
    }

    // Continue detection loop
    animationFrameRef.current = requestAnimationFrame(detectPose);
  }, [exercise]);

  // Stop detection and cleanup
  const stopDetection = useCallback(() => {
    console.log('Stopping pose detection...');
    
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      }
    }
  }, []);

  // Reset counters
  const reset = useCallback(() => {
    setState(prev => ({
      ...prev,
      reps: 0,
      stage: 'down',
      feedback: [],
      angle: 0,
      form: 'perfect',
      calories: 0
    }));
  }, []);

  return {
    ...state,
    startDetection,
    stopDetection,
    reset
  };
};
