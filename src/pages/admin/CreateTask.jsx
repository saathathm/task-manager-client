import { useEffect, useState } from "react";
import { FormInputBox } from "../../components/forms/inputs/FormInputBox";
import { FormTextArea } from "../../components/forms/inputs/FormTextArea";
import { FormDatePicker } from "../../components/forms/inputs/FormDatePicker";
import { format } from "date-fns";
import { FormDropdownBox } from "../../components/forms/inputs/FormDropdownBox";
import { FormAddMembers } from "../../components/forms/inputs/FormAddMembers";
import { FormAddLists } from "../../components/forms/inputs/FormAddLists";
import { useDispatch, useSelector } from "react-redux";
import { getAllUsers } from "../../actions/userActions";
import { createTask } from "../../actions/taskAction";
import { useNavigate } from "react-router-dom";

function CreateTask() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { users } = useSelector((state) => state.usersState);
  const { message, error } = useSelector((state) => state.tasksState);
  const [assignToOpen, setAssignToOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low");
  const [dueDate, setDueDate] = useState("");
  const [selectedAssignees, setSelectedAssignees] = useState([]);
  const [todoList, setTodoList] = useState([]);
  const [attachmentList, setAttachmentList] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const $data = {
      title: `${title}`,
      description: `${description}`,
      priority: `${priority}`,
      due_date: `${dueDate}`,
      assigned_user_ids: selectedAssignees,
      checklists: todoList.filter((t) => t.title !== ""),
      attachments: attachmentList.filter((a) => a.url !== ""),
    };

    dispatch(createTask($data));
  };

  const handleDate = (date) => {
    const formattedDate = format(date, "yyyy-MM-dd");
    setDueDate(formattedDate);
  };

  useEffect(() => {
    if (message) {
      navigate("/dashboard");
    }
    document.title = "Create Task - TaskToDo";
    dispatch(getAllUsers());
  }, [dispatch, message]);

  return (
    <div
      className="bg-white p-6 rounded-lg shadow-md sm:w-80/100 xl:w-70/100 2xl:w-55/100 mx-auto"
      onClick={() => {
        assignToOpen ? setAssignToOpen(false) : "";
      }}
    >
      <h2 className="mb-4 text-xl font-semibold text-gray-800">Create Task</h2>

      <form onSubmit={handleSubmit}>
        <FormInputBox
          title={"Task Title"}
          placeholder={"Enter task title"}
          setValue={setTitle}
          value={title}
        />
        <FormTextArea
          title={"Description"}
          placeholder={"Enter task description"}
          setValue={setDescription}
          value={description}
        />
        <div className="flex items-center space-x-4">
          <FormDropdownBox
            title={"Priority"}
            value={priority}
            setValue={setPriority}
            options={["Low", "Medium", "High"]}
          />
          <FormDatePicker label="Due Date" onChange={handleDate} />
        </div>

        <FormAddMembers
          users={users}
          selectedAssignees={selectedAssignees}
          assignToOpen={assignToOpen}
          setAssignToOpen={setAssignToOpen}
          setSelectedAssignees={setSelectedAssignees}
        />
        <FormAddLists
          title={"TODO Checklist"}
          setItemList={setTodoList}
          itemList={todoList}
          keyName={"title"}
        />
        <FormAddLists
          title={"Add Attachments"}
          setItemList={setAttachmentList}
          itemList={attachmentList}
          keyName={"url"}
        />
        {error && (
          <div className="mb-3 text-sm text-red-600 whitespace-pre-line">
            {error}
          </div>
        )}
        <button
          type="submit"
          className="w-full bg-blue-100 text-blue-800 p-2 rounded-md text-sm font-medium"
        >
          CREATE TASK
        </button>
      </form>
    </div>
  );
}

export default CreateTask;
