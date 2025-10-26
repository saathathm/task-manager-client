import { Fragment, useEffect, useState } from "react";
import TaskCard from "../../components/widgets/TaskCard";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getUserSummary, getUserTasks } from "../../actions/taskAction";
import Loader from "../../components/layout/Loader";

function MyTasks() {
  const dispatch = useDispatch();
  const { loading, summary, tasks } = useSelector((state) => state.tasksState);
  const [keyword, setKeyword] = useState("All");

  useEffect(() => {
    dispatch(getUserSummary());
    if (keyword) dispatch(getUserTasks(keyword));
  }, [dispatch, keyword]);

  const filterButtons = [
    {
      label: "All",
      count: summary?.total,
      className: "bg-gray-100 text-gray-800",
      badgeClass: "bg-gray-200 text-gray-800",
    },
    {
      label: "Pending",
      count: summary?.pending,
      className: "pending-color pending-bg-color",
      badgeClass: "pending-badge",
    },
    {
      label: "In Progress",
      count: summary?.inprogress,
      className: "inprogress-color inprogress-bg-color",
      badgeClass: "inprogress-badge",
    },
    {
      label: "Completed",
      count: summary?.completed,
      className: "completed-color completed-bg-color",
      badgeClass: "completed-badge",
    },
  ];
  const navigate = useNavigate();
  const handleEdit = (id) => {
    navigate(`/user/mytask/${id}`);
  };

  return (
    <Fragment>
      {loading ? (
        <Loader />
      ) : (
        <div className="p-4">
          <div className="bg-white p-4 rounded-lg shadow-md mb-4">
            <div className="flex flex-col justify-between items-center mt-2 lg:flex-row">
              <h2 className="text-xl font-semibold text-gray-800">My Tasks</h2>
              <div className="flex space-x-2 my-3 lg:my-0">
                {filterButtons.map((btn, index) => (
                  <div className="flex flex-col items-center" key={btn.label}>
                    <button
                      key={index}
                      className={`${btn.className} px-3 py-1 rounded cursor-pointer text-xs font-medium whitespace-nowrap flex flex-col gap-1 sm:flex-row sm:gap-0 lg:text-sm`}
                      onClick={() => {
                        setKeyword(btn.label);
                      }}
                    >
                      {btn.label}{" "}
                      <span className={`${btn.badgeClass} px-2 rounded-full`}>
                        {btn.count}
                      </span>
                    </button>
                    <div
                      className={`w-[98%] h-[3px] bg-gray-500 mt-[4px] rounded ${
                        btn.label === keyword ? "block" : "hidden"
                      }`}
                    ></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {tasks?.length > 0 ? (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {tasks?.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    handleEdit={() => {
                      handleEdit(task.id);
                    }}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center bg-white p-10 rounded-2xl shadow-md border border-gray-100 text-center">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 text-gray-400 text-3xl font-bold mb-4">
                📋
              </div>
              <h2 className="text-xl font-semibold text-gray-700">
                No {keyword} Tasks
              </h2>
              <p className="text-sm text-gray-500 mt-2 max-w-xs">
                There are no {keyword.toLowerCase()} tasks right now. Try
                selecting a different status or check back later!
              </p>
            </div>
          )}
        </div>
      )}
    </Fragment>
  );
}

export default MyTasks;
