import NoOfTasksCard from "../../components/widgets/NoOfTasksCard";
import DoughnutChartCard from "../../components/widgets/DoughnutChartCard";
import BarChartCard from "../../components/widgets/BarChartCard";
import RecentTasksTable from "../../components/widgets/RecentTasksTable";
import { useDispatch, useSelector } from "react-redux";
import { Fragment, useEffect } from "react";
import { getUserSummary, getUserTasks } from "../../actions/taskAction";
import Loader from "../../components/layout/Loader";

function UserDashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.authState);
  const { loading, summary, tasks } = useSelector((state) => state.tasksState);

  useEffect(() => {
    dispatch(getUserSummary());
    dispatch(getUserTasks());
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
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 text-gray-400 text-3xl font-bold mb-4">
                🕓
              </div>
              <h2 className="text-xl font-semibold text-gray-700">
                No Tasks Yet
              </h2>
              <p className="text-sm text-gray-500 mt-2 max-w-xs">
                You don’t have any tasks assigned at the moment. Stay ready —
                your next task might be assigned soon!
              </p>
            </div>
          )}
        </div>
      )}
    </Fragment>
  );
}

export default UserDashboard;
