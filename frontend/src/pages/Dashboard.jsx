import { useEffect, useState } from "react";
import api from "../services/api";
import { Bar } from "react-chartjs-2";
import { Chart, BarElement, CategoryScale, LinearScale } from "chart.js";

Chart.register(BarElement, CategoryScale, LinearScale);

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/analytics/overview").then((res) => {
      setData(res.data.data);
    });
  }, []);

  if (!data) return <div>Loading...</div>;

  const chartData = {
    labels: ["Posts", "Likes", "Comments"],
    datasets: [
      {
        label: "Analytics",
        data: [data.totalPosts, data.totalLikes, data.totalComments],
      },
    ],
  };

  return (
    <div className="bg-[#1f2937] p-6 rounded-xl">
      <Bar data={chartData} />
    </div>
  );
}
