"use client";
import { useEffect, useState } from "react";
import axios from "../utils/api";

type EntryRecord = {
  id: string;
  name: string;
  entryTime: string;
  exitTime: string;
  dwellTime: number;
};

export default function useEntriesData(): {
  entries: EntryRecord[];
  loading: boolean;
} {
  const [entries, setEntries] = useState<EntryRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEntries = async () => {
      try {
        const res = await axios.post("/api/analytics/entries", {
          page: 1,
          limit: 10,
        });
        setEntries(res.data.entries);
      } catch (err) {
        console.error("Entries fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchEntries();
  }, []);

  return { entries, loading };
}
