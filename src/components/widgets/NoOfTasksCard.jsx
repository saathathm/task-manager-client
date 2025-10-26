import { List, Clock, Loader2, CheckCircle } from "lucide-react";
import { useEffect, useState } from "react";

function NoOfTasksCard({ total, pending, inprogress, completed, name }) {
  const [greeting, setGreeting] = useState("");
  const [currenDate, setCurrentDate] = useState("");
  const getGreeting = (name) => {
    const hour = new Date().getHours();
    if (hour < 12) return `Good Morning! ${name}`;
    if (hour < 17) return `Good Afternoon! ${name}`;
    return `Good Evening! ${name}`;
  };

  const formatDateWithSuffix = () => {
    const date = new Date();
    const day = date.getDate();
    const suffix =
      day % 10 === 1 && day !== 11
        ? "st"
        : day % 10 === 2 && day !== 12
        ? "nd"
        : day % 10 === 3 && day !== 13
        ? "rd"
        : "th";

    const weekday = date.toLocaleString("en-US", { weekday: "long" });
    const month = date.toLocaleString("en-US", { month: "short" });
    const year = date.getFullYear();

    return `${weekday} ${day}${suffix} ${month} ${year}`;
  };

  useEffect(() => {
    setGreeting(getGreeting(name));
    setCurrentDate(formatDateWithSuffix());
  }, [name]);

  return (
    <div className="bg-white rounded shadow-sm p-4">
      <p className="text-sm font-medium md:text-lg capitalize">{greeting}</p>
      <p className="text-xs text-slate-500 mt-0.5 md:text-sm">{currenDate}</p>
      <div className="flex items-center justify-between mt-5">
        <div className="flex items-center justify-between w-full">
          <div className="text-center">
            <List className="h-5 w-5 md:h-6 md:w-6 mx-auto text-blue-600" />
            <p className="text-slate-500 text-xs font-normal mt-1 md:text-sm">
              <span className="text-slate-700 font-medium">{total} </span>Total
              Tasks
            </p>
          </div>
          <div className="text-center">
            <Clock className="h-5 w-5 md:h-6 md:w-6 mx-auto pending-color" />
            <p className="text-slate-500 text-xs font-normal mt-1 md:text-sm">
              <span className="text-slate-700 font-medium">{pending} </span>
              Pending Tasks
            </p>
          </div>
          <div className="text-center">
            <Loader2 className="h-5 w-5 md:h-6 md:w-6 mx-auto inprogress-color" />
            <p className="text-slate-500 text-xs font-normal mt-1 md:text-sm">
              <span className="text-slate-700 font-medium">{inprogress} </span>
              In Progress
            </p>
          </div>
          <div className="text-center">
            <CheckCircle className="h-5 w-5 md:h-6 md:w-6 mx-auto completed-color" />
            <p className="text-slate-500 text-xs font-normal mt-1 md:text-sm">
              <span className="text-slate-700 font-medium">{completed} </span>
              Completed Tasks
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NoOfTasksCard;
