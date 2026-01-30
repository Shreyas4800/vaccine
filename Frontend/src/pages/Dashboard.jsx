import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatusCards from "../components/StatusCards";
import LiveFeed from "../components/LiveFeed";
import ControlPanel from "../components/ControlPanel";
import SessionLogs from "../components/SessionLogs";

import VisionDetection from "../components/VisionDetection";


export default function Dashboard() {
const [battery, setBattery] = useState(100);
const [status, setStatus] = useState("Idle");
const [logs, setLogs] = useState([]);
const [ready, setReady] = useState(false);


// Battery drain simulation
useEffect(() => {
if (status === "In Mission") {
const interval = setInterval(() => {
setBattery((prev) => (prev > 0 ? prev - 1 : 0));
}, 1500);
return () => clearInterval(interval);
}
}, [status]);


const approveVaccination = () => {
setStatus("In Mission");
setLogs((prev) => [
...prev,
{
id: `VAC-${prev.length + 1}`,
date: new Date().toLocaleString(),
location: "Remote Camp",
status: "Completed",
},
]);
};


return (
<div className="flex min-h-screen bg-slate-950 text-white">
<Sidebar />
<main className="flex-1 p-6">
<Header status={status} />
<StatusCards battery={battery} status={status} />


<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<VisionDetection onReady={setReady} />
<ControlPanel onApprove={approveVaccination} disabled={!ready} />
</div>


<SessionLogs logs={logs} />
</main>
</div>
);
}