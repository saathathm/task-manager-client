import { Trash2, Users } from "lucide-react";

export const FormAddMembers = ({
  users,
  assignToOpen,
  setAssignToOpen,
  selectedAssignees,
  setSelectedAssignees,
}) => {
  const handleSelectedAssignees = (id, isChecked) => {
    setSelectedAssignees(
      isChecked
        ? [...selectedAssignees, id]
        : selectedAssignees.filter((a) => a !== id)
    );
  };
  return (
    <div className="mb-4 w-1/2 relative">
      <label className="block text-sm font-medium text-gray-700">
        Assign To
      </label>
      <button
        type="button"
        className="flex items-center justify-center space-x-3 mt-1 px-2 py-1.5 w-full border rounded-md border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 cursor-pointer"
        onClick={() => {
          setAssignToOpen(!assignToOpen);
        }}
      >
        {!selectedAssignees[0] ? (
          <>
            <Users className="w-4 h-4" color="black" />
            <span className="font-medium text-sm">Add Members</span>
          </>
        ) : (
          <div className="flex -space-x-2">
            {selectedAssignees &&
              selectedAssignees.map((id, index) => (
                <div
                  className="w-6 h-6 rounded-full border-1 border-white bg-amber-300 flex items-center justify-center text-xs"
                  key={`user${index}`}
                >
                  {users &&
                    users
                      .find((m) => m.id === id)
                      .name.split(" ")
                      .map((name) => name.substring(1, 0).toUpperCase())}
                </div>
              ))}
          </div>
        )}
      </button>
      <Trash2
        onClick={() => {
          setSelectedAssignees([]);
        }}
        className={`absolute top-8.5 right-2 w-4 h-4 ${
          selectedAssignees[0] ? "block" : "hidden"
        }`}
        color="red"
      />
      <div
        className={`z-10 absolute top-14 w-full bg-gray-50 shadow-sm border border-gray-300 ${
          assignToOpen ? "block" : "hidden"
        }`}
      >
        <ul
          onClick={() => {
            setAssignToOpen(true);
          }}
          className="max-h-28 py-1 overflow-y-auto text-sm text-gray-700 "
        >
          {users &&
            users.map((member, index) => (
              <li key={index}>
                <div className="flex items-center px-5 rounded-sm hover:bg-blue-500">
                  <input
                    id={`checkbox-item-${index}`}
                    type="checkbox"
                    value={member.id}
                    checked={selectedAssignees.includes(member.id)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 focus:ring-2"
                    onChange={(e) => {
                      handleSelectedAssignees(member.id, e.target.checked);
                    }}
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
  );
};
