import { combineReducers, configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice.js"
import taskReducer from "./slices/taskSlice.js"
import tasksReducer from "./slices/tasksSlice.js"
import usersReducer from "./slices/usersSlice.js"

const reducer = combineReducers({
    authState: authReducer,
    taskState: taskReducer,
    tasksState: tasksReducer,
    usersState: usersReducer,
});

const store = configureStore({ reducer });

export default store;
