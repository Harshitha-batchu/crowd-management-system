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

type PieData = {
  labels: string[];
  values: number[];
};

export default function CustomPieChart({ data }: { data: PieData }) {
  const chartData = {
    labels: data.labels,
    datasets: [
      {
        data: data.values,
        backgroundColor: [
          "rgba(54, 162, 235, 0.6)",   // Blue
          "rgba(255, 99, 132, 0.6)",   // Red
          "rgba(255, 206, 86, 0.6)",   // Yellow
          "rgba(75, 192, 192, 0.6)",   // Teal
        ],
      },
    ],
  };

  const options = {
    responsive: false, // fixed size
    plugins: {
      title: {
        display: true,
        text: "Pie Chart Visualization",
      },
    },
  };

  // Set chart size here
  return <Pie data={chartData} options={options} width={300} height={300} />;
}
