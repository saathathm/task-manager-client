import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PrivateRoute from "./routes/PrivateRoute";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import CreateTask from "./pages/admin/CreateTask";
import ManageTasks from "./pages/admin/ManageTasks";
import TeamMembers from "./pages/admin/TeamMembers";
import MyTasks from "./pages/user/MyTasks";
import UpdateTask from "./pages/admin/UpdateTask";
import ViewMyTask from "./pages/user/ViewMyTask";
import RoleBasedRoute from "./routes/RoleBasedRoute";
import DashboardSelector from "./routes/DashboardSelector";
import Unauthorized from "./pages/Unauthorized";
import { useAuthInitializer } from "./hooks/useAuthInitializer";

function App() {
  useAuthInitializer();
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          <Route element={<PrivateRoute />}>
            {/* for admin and users */}
            <Route index element={<DashboardSelector />} />
            <Route path="/dashboard" element={<DashboardSelector />} />

            {/* for admin */}
            <Route element={<RoleBasedRoute allowedRoles={["admin"]} />}>
              <Route path="/tasks/manage" element={<ManageTasks />} />
              <Route path="/task/create" element={<CreateTask />} />
              <Route path="/task/update/:id" element={<UpdateTask />} />
              <Route path="/team" element={<TeamMembers />} />
            </Route>

            {/* for users */}
            <Route element={<RoleBasedRoute allowedRoles={["user"]} />}>
              <Route path="/user/mytasks" element={<MyTasks />} />
              <Route path="/user/mytask/:id" element={<ViewMyTask />} />
            </Route>
            {/* </Route> */}
          </Route>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
