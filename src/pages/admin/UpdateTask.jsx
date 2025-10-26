import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { FormInputBox } from "../../components/forms/inputs/FormInputBox";
import { FormTextArea } from "../../components/forms/inputs/FormTextArea";
import { FormDatePicker } from "../../components/forms/inputs/FormDatePicker";
import { format } from "date-fns";
import { FormDropdownBox } from "../../components/forms/inputs/FormDropdownBox";
import { FormAddMembers } from "../../components/forms/inputs/FormAddMembers";
import { FormAddLists } from "../../components/forms/inputs/FormAddLists";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { getAllUsers } from "../../actions/userActions";
import { getTask, updateTask } from "../../actions/taskAction";

function UpdateTask() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { users } = useSelector((state) => state.usersState);
  const { message, task, error } = useSelector((state) => state.taskState);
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
    dispatch(updateTask($data, id));
  };

  const handleDate = (date) => {
    const formattedDate = format(date, "yyyy-MM-dd");
    setDueDate(formattedDate);
  };

  useEffect(() => {
    document.title = "Update Task - TaskToDo";

    if (!users || users.length === 0) {
      dispatch(getAllUsers());
    }

    dispatch(getTask(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (message) {
      navigate("/tasks/manage");
    }
  }, [message, navigate]);

  useEffect(() => {
    if (task) {
      setTitle(task.title || "");
      setDescription(task.description || "");
      setPriority(task.priority || "Low");
      setDueDate(task.due_date || "");
      setSelectedAssignees(task.assigned_users?.map((u) => u.id) || []);
      setTodoList(
        task.check_lists?.map((c) => ({ title: c.title, id: c.id })) || []
      );
      setAttachmentList(
        task.attachments?.map((url) => ({ url: url.attachment_url })) || []
      );
    }
  }, [task]);

  return (
    <div
      className="bg-white p-6 rounded-lg shadow-md sm:w-80/100 xl:w-70/100 2xl:w-55/100 mx-auto"
      onClick={() => {
        assignToOpen ? setAssignToOpen(false) : "";
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Update Task</h2>
        <div
          className="flex items-center gap-1 px-2 py-0.5 rounded bg-red-100 hover:bg-red-200"
          onClick={() => {}}
        >
          <Trash2 className="w-3 h-3 text-red-500" />
          <button className="text-red-500 font-medium text-xs" type="button">
            Delete
          </button>
        </div>
      </div>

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
          <FormDatePicker
            label="Due Date"
            onChange={handleDate}
            value={dueDate}
          />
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
          UPDATE TASK
        </button>
      </form>
    </div>
  );
}

export default UpdateTask;
