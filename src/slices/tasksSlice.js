import { createSlice } from "@reduxjs/toolkit";

const tasksSlice = createSlice({
  name: "tasks",
  initialState: {
    loading: false,
  },
  reducers: {
    createTaskRequest(state, actions) {
      return {
        loading: true,
      };
    },

    createTaskSuccess(state, actions) {
      return {
        ...state,
        loading: false,
        message: actions.payload,
      };
    },

    createTaskFail(state, actions) {
      return {
        ...state,
        loading: false,
        error: actions.payload,
      };
    },

    getSummaryRequest(state, action) {
      return {
        ...state,
        loading: true,
      };
    },

    getSummarySuccess(state, action) {
      return {
        ...state,
        loading: false,
        summary: action.payload,
      };
    },

    getSummaryFail(state, action) {
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    },

    getUserSummaryRequest(state, action) {
      return {
        ...state,
        loading: true,
      };
    },

    getUserSummarySuccess(state, action) {
      return {
        ...state,
        loading: false,
        summary: action.payload,
      };
    },

    getUserSummaryFail(state, action) {
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    },
    getTasksRequest(state, action) {
      return {
        ...state,
        loading: true,
      };
    },

    getTasksSuccess(state, action) {
      return {
        ...state,
        loading: false,
        tasks: action.payload,
      };
    },

    getTasksFail(state, action) {
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    },
    getUserTasksRequest(state, action) {
      return {
        ...state,
        loading: true,
      };
    },

    getUserTasksSuccess(state, action) {
      return {
        ...state,
        loading: false,
        tasks: action.payload,
      };
    },

    getUserTasksFail(state, action) {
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
    clearTasks(state, action) {
      return {
        loading: false,
        tasks: null,
        summary: null,
        error: null,
        message: null,
      };
    },
  },
});

export const {
  createTaskRequest,
  createTaskSuccess,
  createTaskFail,
  getSummaryRequest,
  getSummarySuccess,
  getSummaryFail,
  getUserSummaryRequest,
  getUserSummarySuccess,
  getUserSummaryFail,
  getTasksRequest,
  getTasksSuccess,
  getTasksFail,
  getUserTasksRequest,
  getUserTasksSuccess,
  getUserTasksFail,
  clearErrorRequest,
  clearTasks,
} = tasksSlice.actions;
export default tasksSlice.reducer;
