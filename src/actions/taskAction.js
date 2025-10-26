import {
  clearTask,
  getTaskFail,
  getTaskRequest,
  getTaskSuccess,
  updateTaskChecklistFail,
  updateTaskChecklistRequest,
  updateTaskChecklistSuccess,
  updateTaskFail,
  updateTaskRequest,
  updateTaskSuccess,
} from "../slices/taskSlice.js";
import {
  getTasksFail,
  getTasksRequest,
  getTasksSuccess,
  getSummaryFail,
  getSummaryRequest,
  getSummarySuccess,
  clearErrorRequest,
  clearTasks,
  createTaskRequest,
  createTaskSuccess,
  createTaskFail,
  getUserSummaryRequest,
  getUserSummarySuccess,
  getUserSummaryFail,
  getUserTasksRequest,
  getUserTasksSuccess,
  getUserTasksFail,
} from "../slices/tasksSlice.js";
import axiosInstance from "../utils/axiosInstance";

export const createTask = ($data) => async (dispatch) => {
  try {
    dispatch(createTaskRequest());
    const { data } = await axiosInstance.post("/api/v1/tasks", $data);
    dispatch(createTaskSuccess(data.message));
  } catch (error) {
    dispatch(
      createTaskFail(
        Object.values(error.response.data.errors || {})
          .flat()
          .join("\n")
      )
    );
  }
};

export const updateTask = ($data, $id) => async (dispatch) => {
  try {
    dispatch(updateTaskRequest());
    const { data } = await axiosInstance.put(`/api/v1/task/${$id}`, $data);
    dispatch(updateTaskSuccess(data.message));
  } catch (error) {
    dispatch(
      updateTaskFail(
        Object.values(error.response.data.errors || {})
          .flat()
          .join("\n")
      )
    );
  }
};

export const updateTaskChecklist = ($cid, $id) => async (dispatch) => {
  try {
    dispatch(updateTaskChecklistRequest());
    const { data } = await axiosInstance.put(
      `/api/v1/task/${$id}/checklist/${$cid}`
    );
    dispatch(updateTaskChecklistSuccess(data));
  } catch (error) {
    dispatch(
      updateTaskChecklistFail(
        Object.values(error.response.data.errors || {})
          .flat()
          .join("\n")
      )
    );
  }
};

export const getSummary = () => async (dispatch) => {
  try {
    dispatch(getSummaryRequest());
    const { data } = await axiosInstance.get("/api/v1/tasks/summary");
    dispatch(getSummarySuccess(data));
  } catch (error) {
    dispatch(getSummaryFail(error.response.data.message));
  }
};

export const getUserSummary = () => async (dispatch) => {
  try {
    dispatch(getUserSummaryRequest());
    const { data } = await axiosInstance.get("/api/v1/user/tasks/summary");
    dispatch(getUserSummarySuccess(data));
  } catch (error) {
    dispatch(getUserSummaryFail(error.response.data.message));
  }
};

export const getTask = ($id) => async (dispatch) => {
  try {
    dispatch(getTaskRequest());
    const { data } = await axiosInstance.get(`/api/v1/task/${$id}`);
    dispatch(getTaskSuccess(data));
  } catch (error) {
    dispatch(getTaskFail(error.response.data.message));
  }
};

export const getTasks =
  ($keyword = "All") =>
  async (dispatch) => {
    let link = "/api/v1/tasks";
    if ($keyword && $keyword !== "All") link += `?status=${$keyword}`;
    try {
      dispatch(getTasksRequest());
      const { data } = await axiosInstance.get(link);
      dispatch(getTasksSuccess(data));
    } catch (error) {
      dispatch(getTasksFail(error.response.data.message));
    }
  };

export const getUserTasks =
  ($keyword = "All") =>
  async (dispatch) => {
    let link = "/api/v1/user/tasks";
    if ($keyword && $keyword !== "All") link += `?status=${$keyword}`;
    try {
      dispatch(getUserTasksRequest());
      const { data } = await axiosInstance.get(link);
      dispatch(getUserTasksSuccess(data));
    } catch (error) {
      dispatch(getUserTasksFail(error.response.data.message));
    }
  };

export const clearError = () => async (dispatch) => {
  dispatch(clearErrorRequest());
};

export const clearTasksInfo = () => async (dispatch) => {
  dispatch(clearTasks());
  dispatch(clearTask());
};
