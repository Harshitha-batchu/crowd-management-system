"use client";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function OccupancyOverTime() {
  const data = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Occupancy",
        data: [120, 150, 130, 170, 200, 250, 220],
        borderColor: "rgba(54, 162, 235, 1)",
        backgroundColor: "rgba(54, 162, 235, 0.2)",
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // allows custom sizing
    plugins: {
      title: {
        display: true,
        text: "Occupancy timeline chart  ",
      },
    },
  };

  return (
    <div className="p-4 bg-white rounded shadow-md flex justify-center">
      {/* ✅ Smaller fixed size */}
      <div style={{ width: "400px", height: "250px" }}>
        <Line data={data} options={options} />
      </div>
    </div>
  );
}
