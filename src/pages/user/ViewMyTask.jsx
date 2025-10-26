import { Fragment, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getTask, updateTaskChecklist } from "../../actions/taskAction";
import Loader from "../../components/layout/Loader";

function ViewMyTask() {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { loading, task } = useSelector((state) => state.taskState);
  const [assignToOpen, setAssignToOpen] = useState(false);
  useEffect(() => {
    document.title = "Update Your Task - TaskToDo";
    dispatch(getTask(id));
  }, [dispatch, id]);

  const handleToggle = async (cid) => {
    dispatch(updateTaskChecklist(cid, id));
  };
  const statusClasses = {
    Pending: "pending-bg-color pending-color",
    "In Progress": "inprogress-bg-color inprogress-color",
    Completed: "completed-bg-color completed-color",
  };
  const priorityClasses = {
    Low: "low-color",
    Medium: "medium-color",
    High: "high-color",
  };

  return (
    <Fragment>
      {loading ? (
        <Loader />
      ) : (
        <div
          onClick={() => {
            assignToOpen ? setAssignToOpen(false) : "";
          }}
          className="bg-white p-6 rounded-lg shadow-md sm:w-80/100 xl:w-70/100 2xl:w-55/100 mx-auto"
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">
              {task?.title}
            </h2>
            <span
              className={`text-xs font-medium px-2 py-1 rounded-full ${
                statusClasses[task?.status]
              }`}
            >
              {task?.status}
            </span>
          </div>

          <p className="text-gray-600 text-sm mb-4">{task?.description}</p>

          <div className="flex justify-start gap-5 items-center text-sm text-gray-700 mb-4 relative">
            <div className="flex flex-col items-start justify-center">
              <span className="text-sm font-medium text-gray-700">
                Priority
              </span>
              <span className={`${priorityClasses[task?.priority]}`}>
                {task?.priority}
              </span>
            </div>
            <div className="flex flex-col items-start justify-center">
              <span className="text-sm font-medium text-gray-700">
                Due Date
              </span>
              <span className="">{task?.due_date}</span>
            </div>
            <div
              onClick={() => {
                setAssignToOpen(!assignToOpen);
              }}
              className="flex flex-col items-start"
            >
              <span className="text-sm font-medium text-gray-700">
                Assigned To
              </span>
              <div className="flex -space-x-2 ">
                {task &&
                  task.assigned_users.map((assignee, index) => (
                    <div
                      className="w-6 h-6 rounded-full border-1 border-white bg-amber-300 flex items-center justify-center text-xs"
                      key={`user${index}`}
                    >
                      {assignee.name
                        .split(" ")
                        .map((name) => name.substring(1, 0).toUpperCase())}
                    </div>
                  ))}
              </div>
            </div>
            <div
              className={`absolute top-14 left-50 translate-x-[-50%] w-48 bg-gray-50 shadow-sm border border-gray-300 ${
                assignToOpen ? "block" : "hidden"
              }`}
            >
              <ul
                onClick={() => {
                  setAssignToOpen(true);
                }}
                className="max-h-28 py-1 overflow-y-auto text-sm text-gray-700 "
              >
                {task &&
                  task.assigned_users.map((member, index) => (
                    <li key={index}>
                      <div className="flex items-center px-5 rounded-sm hover:bg-blue-500">
                        <input
                          id={`checkbox-item-${index}`}
                          type="checkbox"
                          checked={true}
                          className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 focus:ring-2"
                          readOnly
                        />
                        <label
                          htmlFor={`checkbox-item-${index}`}
                          className="w-full py-2 ms-2 text-sm font-medium text-gray-900 rounded-sm"
                        >
                          {member.name}
                        </label>
                      </div>
                    </li>
                  ))}
              </ul>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              TODO Checklist
            </label>
            <div className="space-y-2">
              {task &&
                task.check_lists.map((item, index) => (
                  <div key={index} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={item.is_completed}
                      onChange={() => handleToggle(item.id)}
                      className="h-4 w-4 text-blue-600 focus:ring-0 focus:outline-none"
                    />
                    <span className="ml-2 text-sm text-gray-600">
                      {item.title}
                    </span>
                  </div>
                ))}
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Attachments
            </label>
            <div className="space-y-2">
              {task &&
                task.attachments.map((attachment, index) => (
                  <div key={index} className="flex items-center">
                    <a
                      href={attachment.attachment_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 text-sm truncate w-3/4"
                    >
                      {attachment.attachment_url}
                    </a>
                  </div>
                ))}
            </div>
          </div>

          <div className="text-sm text-gray-500">
            <span>
              Start Date:{" "}
              {new Date(task?.created_at).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>
        </div>
      )}
    </Fragment>
  );
}

export default ViewMyTask;
