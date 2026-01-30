export default function ControlPanel({ onApprove, disabled }) {
return (
<div className="bg-slate-900 rounded-xl p-4">
<h2 className="font-semibold mb-4">🛡 Safety & Control</h2>


<ul className="space-y-2 text-sm text-gray-300">
<li>Robotic Arm: <span className="text-green-400">Ready</span></li>
<li>Syringe: <span className="text-yellow-400">Unused</span></li>
<li>Pressure Sensor: <span className="text-green-400">Normal</span></li>
</ul>


<button
  onClick={onApprove}
  disabled={disabled}
  className={`mt-6 w-full p-3 rounded-xl font-semibold ${
    disabled
      ? "bg-gray-600 cursor-not-allowed"
      : "bg-green-600 hover:bg-green-700"
  }`}
>
  ✔ Approve Vaccination
</button>

<p className="text-xs text-gray-400 mt-2 text-center">
Manual confirmation required before action
</p>
</div>
);
}