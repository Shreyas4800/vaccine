import * as faceapi from "face-api.js";
import { useEffect, useRef } from "react";


export default function FaceDetection() {
const videoRef = useRef();
const canvasRef = useRef();


useEffect(() => {
loadModels();
startVideo();
}, []);


const loadModels = async () => {
await faceapi.nets.tinyFaceDetector.loadFromUri("/models/face-api");
};


const startVideo = () => {
navigator.mediaDevices.getUserMedia({ video: true })
.then(stream => videoRef.current.srcObject = stream);
};


const detectFace = async () => {
const detections = await faceapi.detectAllFaces(
videoRef.current,
new faceapi.TinyFaceDetectorOptions()
);


const canvas = canvasRef.current;
faceapi.matchDimensions(canvas, videoRef.current);
const resized = faceapi.resizeResults(detections, videoRef.current);
faceapi.draw.drawDetections(canvas, resized);
};


return (
<div className="relative">
<video ref={videoRef} autoPlay muted onPlay={detectFace} />
<canvas ref={canvasRef} className="absolute top-0" />
</div>
);
}