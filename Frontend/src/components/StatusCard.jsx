import { motion } from "framer-motion";

export default function StatusCard({ title, value }) {
  const isBattery = title === "Battery";
  const batteryValue = isBattery ? parseInt(value) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-slate-900 p-4 rounded-xl"
    >
      <p className="text-sm text-gray-400">{title}</p>
      <h3 className="text-xl font-semibold mb-2">{value}</h3>

      {isBattery && (
        <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
          <motion.div
            className={`h-2 ${
              batteryValue > 30 ? "bg-green-500" : "bg-red-500"
            }`}
            initial={{ width: 0 }}
            animate={{ width: `${batteryValue}%` }}
            transition={{ duration: 0.6 }}
          />
        </div>
      )}
    </motion.div>
  );
}
