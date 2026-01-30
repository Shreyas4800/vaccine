import * as faceapi from "face-api.js";
import * as posedetection from "@tensorflow-models/pose-detection";
import * as tf from "@tensorflow/tfjs";
import { useEffect, useRef, useState } from "react";

export default function VisionDetection({ onReady }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [faceDetected, setFaceDetected] = useState(false);
  const [deltoidDetected, setDeltoidDetected] = useState(false);

  useEffect(() => {
    startCamera();
    loadFaceModel();
    loadPoseModel();
  }, []);

  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    videoRef.current.srcObject = stream;
  };

  const loadFaceModel = async () => {
    await faceapi.nets.tinyFaceDetector.loadFromUri("/models/face-api");
    detectFace();
  };

  const loadPoseModel = async () => {
    const detector = await posedetection.createDetector(
      posedetection.SupportedModels.MoveNet
    );
    detectPose(detector);
  };

  const detectFace = async () => {
    if (!videoRef.current) return;

    const detection = await faceapi.detectSingleFace(
      videoRef.current,
      new faceapi.TinyFaceDetectorOptions()
    );

    setFaceDetected(!!detection);
    requestAnimationFrame(detectFace);
  };

  const detectPose = async (detector) => {
    if (!videoRef.current) return;

    const poses = await detector.estimatePoses(videoRef.current);
    const ctx = canvasRef.current.getContext("2d");
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

    if (poses[0]) {
      const kp = poses[0].keypoints.reduce((a, k) => {
        a[k.name] = k;
        return a;
      }, {});

      if (kp.left_shoulder && kp.right_shoulder) {
        setDeltoidDetected(true);

        ctx.fillStyle = "lime";
        ctx.beginPath();
        ctx.arc(kp.left_shoulder.x, kp.left_shoulder.y, 8, 0, Math.PI * 2);
        ctx.fill();
      } else {
        setDeltoidDetected(false);
      }
    }

    requestAnimationFrame(() => detectPose(detector));
  };

  useEffect(() => {
    onReady(faceDetected && deltoidDetected);
  }, [faceDetected, deltoidDetected]);

  return (
    <div className="bg-slate-900 p-4 rounded-xl">
      <h2 className="mb-2 font-semibold">📷 Vision Detection</h2>

      <div className="relative">
        <video ref={videoRef} autoPlay muted className="rounded-lg" />
        <canvas ref={canvasRef} className="absolute top-0 left-0" />
      </div>

      <div className="mt-3 text-sm space-y-1">
        <p>
          Face:{" "}
          <span className={faceDetected ? "text-green-400" : "text-red-400"}>
            {faceDetected ? "Detected" : "Not Detected"}
          </span>
        </p>

        <p>
          Deltoid:{" "}
          <span className={deltoidDetected ? "text-green-400" : "text-red-400"}>
            {deltoidDetected ? "Detected" : "Not Detected"}
          </span>
        </p>
      </div>
    </div>
  );
}
