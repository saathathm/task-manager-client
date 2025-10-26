import { createSlice } from "@reduxjs/toolkit";

const taskSlice = createSlice({
  name: "task",
  initialState: {
    loading: false,
  },
  reducers: {
    updateTaskRequest(state, actions) {
      return {
        loading: true,
      };
    },

    updateTaskSuccess(state, actions) {
      return {
        ...state,
        loading: false,
        message: actions.payload,
      };
    },

    updateTaskFail(state, actions) {
      return {
        ...state,
        loading: false,
        error: actions.payload,
      };
    },

    updateTaskChecklistRequest(state, actions) {
      return {
        ...state,
        loading: true,
      };
    },

    updateTaskChecklistSuccess(state, actions) {
      return {
        ...state,
        loading: false,
        task: actions.payload,
      };
    },

    updateTaskChecklistFail(state, actions) {
      return {
        ...state,
        loading: false,
        error: actions.payload,
      };
    },

    getTaskRequest(state, action) {
      return {
        loading: true,
      };
    },

    getTaskSuccess(state, action) {
      return {
        ...state,
        loading: false,
        task: action.payload,
      };
    },

    getTaskFail(state, action) {
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    },
    clearErrorRequest(state, action) {
      return {
        ...state,
        error: null,
      };
    },
    clearTask(state, action) {
      return { loading: false, task: null, error: null, message: null };
    },
  },
});

export const {
  updateTaskRequest,
  updateTaskSuccess,
  updateTaskFail,
  updateTaskChecklistRequest,
  updateTaskChecklistSuccess,
  updateTaskChecklistFail,
  getTaskRequest,
  getTaskSuccess,
  getTaskFail,
  clearErrorRequest,
  clearTask,
} = taskSlice.actions;
export default taskSlice.reducer;
