export default function SessionLogs() {
return (
<div className="bg-slate-900 rounded-xl p-4 mt-6">
<h2 className="font-semibold mb-4">📑 Vaccination Session Logs</h2>


<table className="w-full text-sm text-gray-300">
<thead className="text-gray-400 border-b border-gray-700">
<tr>
<th className="py-2">Session ID</th>
<th>Date</th>
<th>Location</th>
<th>Status</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-800">
<td className="py-2">VAC-001</td>
<td>12/02/2026</td>
<td>Rural Camp</td>
<td className="text-green-400">Completed</td>
</tr>
<tr>
<td className="py-2">VAC-002</td>
<td>13/02/2026</td>
<td>Relief Zone</td>
<td className="text-yellow-400">Aborted</td>
</tr>
</tbody>
</table>
</div>
);
}