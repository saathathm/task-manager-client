import { useNavigate } from "react-router-dom";

function TaskCard({ task, handleEdit }) {
  return (
    <div
      onClick={handleEdit}
      key={task.id}
      className="bg-white p-4 rounded-lg shadow-md"
    >
      <div className="flex gap-2 items-center mb-2">
        <span
          className={`${
            task.status === "In Progress"
              ? "inprogress-bg-color inprogress-color"
              : task.status === "Pending"
              ? "pending-bg-color pending-color"
              : "completed-bg-color completed-color"
          } text-xs font-medium px-2 py-1 rounded whitespace-nowrap`}
        >
          {task.status}
        </span>
        <span
          className={`${
            task.priority === "High"
              ? "high-bg-color high-color"
              : task.priority === "Medium"
              ? "medium-bg-color medium-color"
              : task.priority === "Low"
              ? "low-bg-color low-color"
              : ""
          } text-xs font-medium px-2 py-1 rounded  whitespace-nowrap`}
        >
          {task.priority}
        </span>
      </div>
      <h3 className="text-md font-semibold text-gray-800">{task.title}</h3>
      <p className="text-gray-600 text-xs mt-1">{task.description}</p>
      <span className="mt-2 text-xs text-gray-600">
        Task Done: {task.check_lists.filter((item) => (item.is_completed === 1)).length}/{task.check_lists.length}
      </span>
      <div className="w-full h-1 bg-gray-300 rounded-full mt-1">
        <div
          className="h-1 bg-blue-400 rounded-full transition-all duration-300"
          style={{ width: `${(task.check_lists.filter((item) => (item.is_completed === 1)).length / task.check_lists.length) * 100}%` }}
        ></div>
      </div>
      <div className="flex justify-between items-center mt-2 text-xs text-gray-600">
        <div className="flex flex-col">
          <span className="text-xs text-gray-600">Start Date: </span>
          <span className="text-xs text-gray-700 mt-0.5 font-medium">
            {new Date(task.created_at).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
          </span>
        </div>
        <div className="flex flex-col">
          <span className="text-xs text-gray-600">Due Date: </span>
          <span className="text-xs text-gray-700 mt-0.5 font-medium">
            {task.due_date}
          </span>
        </div>
      </div>
      <div className="flex -space-x-2">
        {task.assigned_users.map((assignee, index) => (
          <div
            className="w-6 h-6 rounded-full border-1 border-white bg-amber-300 flex items-center justify-center mt-3 text-xs"
            key={`user${index}`}
          >
            {assignee.name
              .split(" ")
              .map((name) => name.substring(1, 0).toUpperCase())}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TaskCard;
