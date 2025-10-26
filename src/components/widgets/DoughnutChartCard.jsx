import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJs,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

function DoughnutChartCard({pending, inprogress, completed}) {
  ChartJs.register(
    ArcElement,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
  );

  const doughnutData = {
    labels: ["Pending", "In Progress", "Completed"],
    datasets: [
      {
        data: [pending, inprogress, completed],
        backgroundColor: ["#5d0ec0", "#2b7fff", "#008236"],
        borderWidth: 0,
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    cutout: "75%",
  };
  return (
    <div className="p-4 bg-white rounded shadow-sm w-49/100">
      <p className="text-slate-800 md:font-medium">Task Distribution</p>
      <div className="h-40 mt-4 xl:h-40">
        <Doughnut data={doughnutData} options={doughnutOptions} />
      </div>
      <div className="flex items-start justify-around mt-5 mx-auto lg:w-90">
        <div className="flex items-center justify-center flex-col gap-1">
          <div className="h-2 w-2 bg-violet-800 rounded"></div>
          <p className="text-[8px] ml-1 font-medium text-slate-800 xs:text-[10px] md:text-xs">Pending</p>
        </div>
        <div className="flex items-center justify-center flex-col gap-1">
          <div className="h-2 w-2 bg-blue-500 rounded"></div>
          <p className="text-[8px] ml-1 font-medium text-slate-800 xs:text-[10px] md:text-xs">In Progress</p>
        </div>
        <div className="flex items-center justify-center flex-col gap-1">
          <div className="h-2 w-2 bg-green-700 rounded"></div>
          <p className="text-[8px] ml-1 font-medium text-slate-800 xs:text-[10px] md:text-xs">Completed</p>
        </div>
      </div>
    </div>
  );
}

export default DoughnutChartCard;
