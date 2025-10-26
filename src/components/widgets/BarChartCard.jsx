import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

function BarChartCard({ low, medium, high }) {
  ChartJS.register(
    ArcElement,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
  );

  const barData = {
    labels: ["Low", "Medium", "High"],
    datasets: [
      {
        label: "Count",
        data: [low, medium, high],
        backgroundColor: ["#10B981", "#F59E0B", "#EF4444"],
        borderWidth: 0,
        barThickness: 50,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 2, max: 10 },
      },
    },
    plugins: {
      legend: { display: false },
    },
  };

  return (
    <div className="bg-white p-4 shadow rounded w-49/100">
      <p className="text-slate-800 md:font-medium">Task Priority Levels</p>
      <div className="h-40 mt-5 xl:h-40">
        <Bar data={barData} options={barOptions} />
      </div>
    </div>
  );
}

export default BarChartCard;
