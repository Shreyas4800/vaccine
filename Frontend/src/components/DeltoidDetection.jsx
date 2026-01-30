import * as posedetection from "@tensorflow-models/pose-detection";
import * as tf from "@tensorflow/tfjs";
import { useEffect, useRef } from "react";


export default function DeltoidDetection() {
const videoRef = useRef();
const canvasRef = useRef();


useEffect(() => {
start();
}, []);


const start = async () => {
const detector = await posedetection.createDetector(
posedetection.SupportedModels.MoveNet
);


const stream = await navigator.mediaDevices.getUserMedia({ video: true });
videoRef.current.srcObject = stream;


detectPose(detector);
};


const detectPose = async (detector) => {
const poses = await detector.estimatePoses(videoRef.current);


const ctx = canvasRef.current.getContext("2d");
ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);


if (poses[0]) {
const { left_shoulder, right_shoulder } = poses[0].keypoints.reduce((acc, k) => {
acc[k.name] = k;
return acc;
}, {});


// DELTOID REGION = shoulder area
ctx.fillStyle = "lime";
ctx.beginPath();
ctx.arc(left_shoulder.x, left_shoulder.y, 10, 0, 2 * Math.PI);
ctx.fill();


ctx.beginPath();
ctx.arc(right_shoulder.x, right_shoulder.y, 10, 0, 2 * Math.PI);
ctx.fill();
}


requestAnimationFrame(() => detectPose(detector));
};


return (
<div className="relative">
<video ref={videoRef} autoPlay muted />
<canvas ref={canvasRef} className="absolute top-0" />
</div>
);
}