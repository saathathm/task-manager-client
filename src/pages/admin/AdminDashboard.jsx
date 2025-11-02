import { useDispatch, useSelector } from "react-redux";
import BarChartCard from "../../components/widgets/BarChartCard";
import DoughnutChartCard from "../../components/widgets/DoughnutChartCard";
import NoOfTasksCard from "../../components/widgets/NoOfTasksCard";
import RecentTasksTable from "../../components/widgets/RecentTasksTable";
import { Fragment, useEffect } from "react";
import { getSummary, getTasks } from "../../actions/taskAction";
import Loader from "../../components/layout/Loader";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.authState);
  const { loading, summary, tasks } = useSelector((state) => state.tasksState);

  const handleCreateTask = () => {
    navigate("/task/create");
  };

  useEffect(() => {
    dispatch(getSummary());
    dispatch(getTasks());
  }, [dispatch]);

  return (
    <Fragment>
      {loading ? (
        <Loader />
      ) : (
        <div className="flex flex-col gap-5">
          <NoOfTasksCard
            total={summary?.total}
            pending={summary?.pending}
            inprogress={summary?.inprogress}
            completed={summary?.completed}
            name={user.name}
          />
          {tasks?.length > 0 ? (
            <>
              <div className="flex justify-between">
                <DoughnutChartCard
                  pending={summary?.pending}
                  inprogress={summary?.inprogress}
                  completed={summary?.completed}
                />
                <BarChartCard
                  low={summary?.low}
                  medium={summary?.medium}
                  high={summary?.high}
                />
              </div>
              <div className="p-4 bg-white rounded shadow">
                <div className="flex items-center justify-between">
                  <p className="text-slate-800 md:font-medium">Recent Tasks</p>
                  <div className="px-2 py-1 bg-gray-200 rounded text-sm cursor-pointer hover:bg-gray-300">
                    See All
                  </div>
                </div>
                <RecentTasksTable tasks={tasks} />
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center bg-white p-10 rounded-2xl shadow-md border border-gray-100 text-center">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-500 text-3xl font-bold mb-4">
                ✏️
              </div>
              <h2 className="text-xl font-semibold text-gray-700">
                No Tasks Created Yet
              </h2>
              <p className="text-sm text-gray-500 mt-2 max-w-xs">
                You haven’t created any tasks yet. Start by creating and
                assigning tasks to your team members to get things moving!
              </p>
              <button
                onClick={handleCreateTask}
                className="mt-5 px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg shadow hover:bg-blue-700 transition-colors"
              >
                + Create Task
              </button>
            </div>
          )}
        </div>
      )}
    </Fragment>
  );
}

export default AdminDashboard;
