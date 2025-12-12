"use client";
import { useState, useEffect } from "react";

export default function Alerts() {
  const [occupancy, setOccupancy] = useState(0);
  const [alert, setAlert] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const randomOccupancy = Math.floor(Math.random() * 100); // demo data
      setOccupancy(randomOccupancy);

      if (randomOccupancy > 80) {
        setAlert("⚠️ High occupancy! Please manage crowd flow.");
      } else {
        setAlert("");
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-4 bg-yellow-100 rounded shadow">
      <h2 className="text-lg font-bold">Alerts</h2>
      <p className="text-2xl">Current: {occupancy} people</p>
      {alert && <p className="text-red-600 font-bold">{alert}</p>}
    </div>
  );
}
