import { useEffect, useState } from "react";
import task_img from "../assets/images/task-img.png";
import { validateEmail } from "../utils/helper";
import {
  clearError,
  getUser,
  login as loginUser,
} from "../actions/userActions";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function login() {
  const {
    user,
    isAuthenticated,
    error: authError,
  } = useSelector((state) => state.authState);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setError("Email is not valid");
      return;
    }

    if (!password) {
      setError("Password is required");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    setError("");
    dispatch(clearError());
    dispatch(loginUser(email, password));
  };

  useEffect(() => {
    if (isAuthenticated && localStorage.getItem("token")) {
      navigate("/dashboard");
      return;
    }

    if (authError) {
      setError(authError);
    }

    if (isAuthenticated) {
      localStorage.setItem("token", user.accessToken);
      dispatch(getUser());
      navigate("/dashboard");
      return;
    }
  }, [authError, isAuthenticated, navigate, user, dispatch]);

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="p-4 w-10/12 flex flex-col justify-center items-center">
        <div className="md:w-8/10">
          <h4 className="text-2xl font-bold">TaskToDo</h4>
          <div className="mt-10">
            <h1 className="text-xl font-medium">Welcome Back</h1>
            <p className="text-slate-500 text-sm mt-1 font-medium">
              Please enter your details to log in
            </p>
          </div>

          <form className="mt-10" onSubmit={onSubmit} autoComplete="on">
            <div className="flex flex-col my-3 gap-1">
              <span className="font-medium" htmlFor="email">
                Email Address
              </span>
              <input
                className="text-sm border border-gray-200 border-t-0 bg-gray-100 rounded p-2 w-90 md:w-4/5 2xl:w-3/5"
                type="text"
                placeholder="john@gmail.com"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="flex flex-col my-3 gap-1">
              <span className="font-medium" htmlFor="email">
                Password
              </span>
              <input
                className="text-sm border border-gray-200 border-t-0 bg-gray-100 rounded p-2 md:w-4/5 2xl:w-3/5"
                type="password"
                placeholder="Min 8 Characters"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {error && <p className="text-red-500 text-xs pb-1">{error}</p>}
            <button
              className="px-4 py-2 bg-blue-500 rounded my-3 md:w-4/5 2xl:w-3/5 hover:bg-blue-600"
              type="submit"
            >
              Login
            </button>
          </form>
          <div className="text-sm flex align-items-center gap-1">
            <p className="text-gray-500">Don't have an account?</p>
            <a className="font-semibold text-blue-600" href="/signup">
              SignUp
            </a>
          </div>
        </div>
      </div>
      <img
        className="hidden md:block h-full w-50/100 object-cover shadow-2xl"
        src={task_img}
        alt=""
      />
    </div>
  );
}

export default login;
