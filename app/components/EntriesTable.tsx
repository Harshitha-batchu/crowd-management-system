"use client";
import { useEffect, useState } from "react";

interface EntryRecord {
  id: number;
  visitorName: string;
  gender: string;
  entryTime: string;
  exitTime: string;
  dwellTime: number;
}

export default function EntriesTable() {
  const [records, setRecords] = useState<EntryRecord[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch(`/api/entries?page=${page}&limit=10`);
      const json = await res.json();
      setRecords(json.data);
      setTotalPages(json.totalPages);
    }
    fetchData();
  }, [page]);

  return (
    <div className="p-6 bg-white rounded shadow-md">
      <h2 className="text-xl font-bold mb-4">Visitor Entry/Exit Records</h2>

      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Visitor Name</th>
            <th className="border p-2">Gender</th>
            <th className="border p-2">Entry Time</th>
            <th className="border p-2">Exit Time</th>
            <th className="border p-2">Dwell Time (mins)</th>
          </tr>
        </thead>
        <tbody>
          {records.map((rec) => (
            <tr key={rec.id}>
              <td className="border p-2 text-center">{rec.visitorName}</td>
              <td className="border p-2 text-center">{rec.gender}</td>
              <td className="border p-2 text-center">
                {new Date(rec.entryTime).toLocaleTimeString()}
              </td>
              <td className="border p-2 text-center">
                {new Date(rec.exitTime).toLocaleTimeString()}
              </td>
              <td className="border p-2 text-center">{rec.dwellTime}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ✅ Pagination controls */}
      <div className="flex justify-between items-center mt-4">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Previous
        </button>

        <span className="text-gray-700">
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
