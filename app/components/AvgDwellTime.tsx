"use client";

export default function AvgDwellTime() {
  const current = 18; // minutes
  const previous = 20; // yesterday’s dwell time
  const diff = current - previous;
  const isIncrease = diff > 0;

  return (
    <div className="p-4 bg-white rounded shadow-md text-center">
      <h2 className="text-lg font-bold">Average Dwell Time</h2>
      <p className="text-2xl">{current} mins</p>
      <p className={isIncrease ? "text-green-600" : "text-red-600"}>
        {isIncrease ? "▲" : "▼"} {Math.abs(diff)} mins vs yesterday
      </p>
    </div>
  );
}
