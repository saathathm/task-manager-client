import { useDispatch, useSelector } from "react-redux";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import Loader from "../components/layout/Loader";
import HandleMainAndSidebarLayout from "../components/layout/HandleMainAndSidebarLayout";
import { useEffect } from "react";

function PrivateRoute() {
  const { notAllow, isAuthenticated } = useSelector((state) => state.authState);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [dispatch, navigate]);

  return (
    <div>
      {notAllow ? (
        <Loader />
      ) : !isAuthenticated ? (
        <Navigate to={"/login"} />
      ) : (
        <HandleMainAndSidebarLayout>
          <Outlet />
        </HandleMainAndSidebarLayout>
      )}
    </div>
  );
}

export default PrivateRoute;
