"use client";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Title,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend, Title);

export default function DemographicsBreakdown() {
  const data = {
    labels: ["Male", "Female", "Other"],
    datasets: [
      {
        label: "Demographics",
        data: [45, 50, 5],
        backgroundColor: [
          "rgba(54, 162, 235, 0.6)",
          "rgba(255, 99, 132, 0.6)",
          "rgba(255, 206, 86, 0.6)",
        ],
        borderColor: [
          "rgba(54, 162, 235, 1)",
          "rgba(255, 99, 132, 1)",
          "rgba(255, 206, 86, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: "Demographics timeline chart (Male vs Female over time)",
      },
    },
  };

  return (
    <div className="p-4 bg-white rounded shadow-md flex justify-center">
      {/* Centered fixed size */}
      <div style={{ width: "250px", height: "250px" }}>
        <Pie data={data} options={options} />
      </div>
    </div>
  );
}
