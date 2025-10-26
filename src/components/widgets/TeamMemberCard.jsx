function TeamMemberCard({ team, index }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md" key={`user${index}`}>
      <div className="flex gap-4 items-center">
        <div className="w-11 h-11 rounded-full border-1 border-white bg-amber-300 flex items-center justify-center font-mono">
          {team.name
            .split(" ")
            .map((name) => name.substring(0, 1).toUpperCase())}
        </div>
        <div className="">
          <p className="font-medium text-sm">{team.name}</p>
          <p className="font-medium text-xs text-slate-600">{team.email}</p>
        </div>
      </div>
      <div className="flex items-center justify-between mt-4">
        <div className="bg-gray-100 py-1 px-4 rounded-md text-xs text-violet-500 font-medium w-30/100">
          <p>{team.assigned_tasks.filter((item) => (item.status === "Pending")).length}</p>
          <span>Pending</span>
        </div>
        <div className="bg-gray-100 py-1 px-4 rounded-md text-xs text-cyan-500 font-medium w-30/100">
          <p>{team.assigned_tasks.filter((item) => (item.status === "In Progress")).length}</p>
          <span>In Progress</span>
        </div>
        <div className="bg-gray-100 py-1 px-4 rounded-md text-xs text-green-600 font-medium w-30/100">
          <p>{team.assigned_tasks.filter((item) => (item.status === "Completed")).length}</p>
          <span>Completed</span>
        </div>
      </div>
    </div>
  );
}

export default TeamMemberCard;
