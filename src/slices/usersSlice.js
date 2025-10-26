import { createSlice } from "@reduxjs/toolkit";

const usersSlice = createSlice({
  name: "users",
  initialState: {
    loading: false
  },
  reducers: {
    getAllUsersRequest(state, action) {
      return {
        ...state,
        loading: true,
      };
    },

    getAllUsersSuccess(state, action) {
      return {
        loading: false,
        users: action.payload,
      };
    },

    getAllUsersFail(state, action) {
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    },
    clearAllUsers(state, action) {
      return {
        loading: false
      };
    },
  },
});

export const {
  getAllUsersRequest,
  getAllUsersSuccess,
  getAllUsersFail,
  clearAllUsers,
} = usersSlice.actions;
export default usersSlice.reducer;