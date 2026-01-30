export default function Header({ status }) {
return (
<header className="flex justify-between items-center mb-6">
<div>
<h1 className="text-2xl font-bold">🛰 Smart Vaccination System</h1>
<p className="text-sm text-gray-400">Admin: Medical Supervisor</p>
</div>
<span className="text-green-400">● {status}</span>
</header>
);
}