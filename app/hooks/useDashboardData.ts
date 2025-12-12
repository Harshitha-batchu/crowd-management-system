"use client";
import { useEffect, useState } from "react";

type Demographics = {
  male: number;
  female: number;
};

type OccupancyPoint = {
  time: string;
  count: number;
};

export default function useDashboardData(): {
  dwellTime: number | null;
  footfall: number | null;
  occupancyData: OccupancyPoint[];
  demographicsData: Demographics;
} {
  const [dwellTime, setDwellTime] = useState<number | null>(null);
  const [footfall, setFootfall] = useState<number | null>(null);
  const [occupancyData, setOccupancyData] = useState<OccupancyPoint[]>([]);
  const [demographicsData, setDemographicsData] = useState<Demographics>({ male: 0, female: 0 });

  useEffect(() => {
    const fetchData = async () => {
      // ✅ Using sample data instead of API calls
      setDwellTime(22); // average dwell time in minutes
      setFootfall(180); // today's footfall
      setOccupancyData([
        { time: "10:00", count: 20 },
        { time: "11:00", count: 35 },
        { time: "12:00", count: 42 },
      ]);
      setDemographicsData({ male: 60, female: 40 });
    };

    fetchData();
  }, []);

  return { dwellTime, footfall, occupancyData, demographicsData };
}
