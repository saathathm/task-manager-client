import { useSelector } from "react-redux";
import AdminDashboard from "../pages/admin/AdminDashboard";
import UserDashboard from "../pages/user/UserDashboard";
import { Fragment, useEffect, useState } from "react";
import Loader from "../components/layout/Loader";

export default function DashboardSelector() {
  const { loading, user } = useSelector((state) => state.authState);
  const [role, setRole] = useState(null);

  useEffect(() => {
    if (user?.role) {
      setRole(user.role);
    }
  }, [user]);

  if (loading || !role) {
    return <Loader />;
  }

  return (
    <Fragment>
      {role === "admin" && <AdminDashboard />}
      {role === "user" && <UserDashboard />}
    </Fragment>
  );
}