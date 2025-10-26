import {
  loginFail,
  loginRequest,
  loginSuccess,
  registerFail,
  registerRequest,
  registerSuccess,
  clearErrorRequest,
  getUserRequest,
  getUserSuccess,
  getUserFail,
  clearGetUser as clearAuth,
} from "../slices/authSlice";
import {
  clearAllUsers,
  getAllUsersFail,
  getAllUsersRequest,
  getAllUsersSuccess,
} from "../slices/usersSlice";
import axiosInstance from "../utils/axiosInstance";

export const register = (name, email, password) => async (dispatch) => {
  try {
    dispatch(registerRequest());
    const { data } = await axiosInstance.post("/api/v1/register", {
      name,
      email,
      password,
    });
    dispatch(registerSuccess(data));
  } catch (error) {
    dispatch(registerFail(error.response.data.message));
  }
};

export const login = (email, password) => async (dispatch) => {
  try {
    dispatch(loginRequest());
    const { data } = await axiosInstance.post("/api/v1/login", {
      email,
      password,
    });
    dispatch(loginSuccess(data));
  } catch (error) {
    dispatch(loginFail(error.response.data.message));
  }
};

export const clearError = () => async (dispatch) => {
  dispatch(clearErrorRequest());
};

export const getUser = () => async (dispatch) => {
  try {
    dispatch(getUserRequest());
    const { data } = await axiosInstance.get("/api/v1/me");
    dispatch(getUserSuccess(data));
  } catch (error) {
    dispatch(getUserFail(error.response.data.error));
  }
};

export const clearGetUser = () => async (dispatch) => {
  dispatch(clearAuth());
  dispatch(clearAllUsers());
};

export const getAllUsers = () => async (dispatch) => {
  try {
    dispatch(getAllUsersRequest());
    const { data } = await axiosInstance.get("/api/v1/users");
    dispatch(getAllUsersSuccess(data));
  } catch (error) {
    dispatch(getAllUsersFail(error.response.data.error));
  }
};
