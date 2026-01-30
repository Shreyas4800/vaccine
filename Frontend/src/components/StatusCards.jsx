import StatusCard from "./StatusCard";

export default function StatusCards({ battery, status }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <StatusCard title="Drone Status" value={status} />
      <StatusCard title="Battery" value={`${battery}%`} />
      <StatusCard title="GPS" value="18.52°N, 73.85°E" />
      <StatusCard title="Mission" value="VAC-2026" />
    </div>
  );
}
