"use client";

export default function TodaysFootfall() {
  const current = 1245; // today’s footfall
  const previous = 1100; // yesterday’s footfall
  const diff = current - previous;
  const isIncrease = diff > 0;

  return (
    <div className="p-4 bg-white rounded shadow-md text-center">
      <h2 className="text-lg font-bold">Today&apos;s Footfall</h2>
      <p className="text-2xl">{current}</p>
      <p className={isIncrease ? "text-green-600" : "text-red-600"}>
        {isIncrease ? "▲" : "▼"} {Math.abs(diff)} vs yesterday
      </p>
    </div>
  );
}
