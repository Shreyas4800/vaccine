export default function Sidebar() {
return (
<aside className="w-64 bg-slate-900 p-6 hidden md:block">
<h2 className="text-xl font-bold mb-6">Dashboard</h2>
<nav className="space-y-4 text-gray-300">
<p className="text-white">▸ Dashboard</p>
<p>▸ Live Feed</p>
<p>▸ Logs</p>
<p>▸ Analytics</p>
<p>▸ Settings</p>
</nav>
</aside>
);
}