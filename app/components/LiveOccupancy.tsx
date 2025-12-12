"use client";

export default function LiveOccupancy() {
  const current = 120; // example live occupancy
  const previous = 100; // yesterday’s occupancy
  const diff = current - previous;
  const isIncrease = diff > 0;

  return (
    <div className="p-4 bg-white rounded shadow-md text-center">
      <h2 className="text-lg font-bold">Live Occupancy</h2>
      <p className="text-2xl">{current}</p>
      <p className={isIncrease ? "text-green-600" : "text-red-600"}>
        {isIncrease ? "▲" : "▼"} {Math.abs(diff)} vs yesterday
      </p>
    </div>
  );
}
