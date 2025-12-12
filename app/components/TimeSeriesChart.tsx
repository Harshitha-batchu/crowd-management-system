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

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

type Point = {
  time: string;
  count: number;
};

export default function TimeSeriesChart({ data }: { data: Point[] }) {
  const chartData = {
    labels: data.map((point) => point.time),
    datasets: [
      {
        label: "Occupancy",
        data: data.map((point) => point.count),
        borderColor: "rgba(75, 192, 192, 1)",
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        pointRadius: data.map((point) => (point.time === "16:00" ? 6 : 3)),
        pointBackgroundColor: data.map((point) =>
          point.time === "16:00" ? "red" : "rgba(75, 192, 192, 1)"
        ),
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: "Overall Occupancy",
      },
      legend: {
        display: false,
      },
    },
  };

  return <Line data={chartData} options={options} />;
}
