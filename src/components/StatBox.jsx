export default function StatBox({ label, value }) {
  return (
    <div className="flex flex-col items-center rounded-2xl bg-gray-50 px-4 py-3 shadow-sm">
      <div className="text-xl font-semibold tabular-nums">{value}</div>
      <div className="text-xs text-gray-500">{label}</div>
    </div>
  );
}
