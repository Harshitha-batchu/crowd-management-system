"use client";

import Alerts from "../components/Alerts";
import LiveOccupancy from "../components/LiveOccupancy";
import TodaysFootfall from "../components/TodaysFootfall";
import AvgDwellTime from "../components/AvgDwellTime";
import OccupancyOverTime from "../components/OccupancyOverTime";
import DemographicsBreakdown from "../components/DemographicsBreakdown"; 
import EntriesTable from "../components/EntriesTable";  
export default function DashboardPage() {
  return (
    <main className="p-8 space-y-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center">
        Crowd Management Dashboard 🎉
      </h1>
      <p className="text-center text-gray-600">
        Welcome back! You are now logged in.
      </p>

      {/* Top section with Alerts + Live Occupancy */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Alerts />
        <LiveOccupancy />
      </div>

      {/* Metrics cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <TodaysFootfall />
        <AvgDwellTime />
      </div>

      {/* Time-series chart */}
      <div className="flex justify-center">
        <OccupancyOverTime />
      </div>
      {/* Demographics Breakdown */}
      <DemographicsBreakdown />
      {/* Entries Table */}
      <EntriesTable />
    </main>
  );
}
