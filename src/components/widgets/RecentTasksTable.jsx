function RecentTasksTable({ tasks }) {
  const statusColors = {
    Pending: "text-violet-800 bg-violet-200",
    Completed: "text-green-500 bg-green-100",
    "In Progress": "text-blue-500 bg-blue-200",
  };

  const priorityColors = {
    Low: "text-green-500 bg-green-100",
    Medium: "text-orange-500 bg-orange-200",
    High: "text-red-400 bg-red-200",
  };

  return (
    <div className="mt-5 overflow-x-auto shadow-md sm:rounded-lg">
      <table className="w-full text-sm text-left rtl:text-right text-gray-500">
        <thead className="text-xs text-gray-700 uppercase">
          <tr>
            <th className="px-6 py-3 bg-gray-50 border-b border-gray-200">
              Name
            </th>
            <th className="px-6 py-3 border-b border-gray-200">Status</th>
            <th className="px-6 py-3 bg-gray-50 border-b border-gray-200">
              Priority
            </th>
            <th className="px-6 py-3 border-b border-gray-200">Due Date</th>
          </tr>
        </thead>
        <tbody>
          {tasks && tasks.map((task, index) => (
              <tr key={index} className="border-b border-gray-200">
                <th
                  scope="row"
                  className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50"
                >
                  {task.title}
                </th>
                <td className="px-6 py-4">
                  <p
                    className={`font-mono text-xs rounded px-2 py-1 whitespace-nowrap ${
                      statusColors[task.status]
                    }`}
                  >
                    {task.status}
                  </p>
                </td>
                <td className="px-6 py-4 bg-gray-50">
                  <p
                    className={`font-mono text-xs rounded px-2 py-1 whitespace-nowrap ${
                      priorityColors[task.priority]
                    }`}
                  >
                    {task.priority}
                  </p>
                </td>
                <td className="px-6 py-4 font-medium whitespace-nowrap text-xs">
                  {task.due_date}
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentTasksTable;
