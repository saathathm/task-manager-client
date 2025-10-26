import {
  LayoutDashboard,
  NotepadText,
  Plus,
  Users,
  LogOut,
} from "lucide-react";
import { Fragment, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { clearGetUser } from "../../actions/userActions";
import Loader from "./Loader";
import { clearTasksInfo } from "../../actions/taskAction";

function Sidebar({ isOpen, setIsOpen }) {
  const { user, loading } = useSelector((state) => state.authState);
  const dispatch = useDispatch();
  const links =
    user.role == "admin"
      ? [
          { name: "Dashboard", link: "/dashboard", icon: LayoutDashboard },
          { name: "Manage Tasks", link: "/tasks/manage", icon: NotepadText },
          { name: "Create Task", link: "/task/create", icon: Plus },
          { name: "Team Members", link: "/team", icon: Users },
        ]
      : [
          { name: "Dashboard", link: "/dashboard", icon: LayoutDashboard },
          { name: "My Task", link: "/user/mytasks", icon: NotepadText },
        ];
  const [selectedPage, setSelectedPage] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const current = links.find((link) => link.link === location.pathname);
    if (current) setSelectedPage(current.name);
  }, [location.pathname]);

  const handleLists = (link) => {
    navigate(link);
    setIsOpen(false);
  };

  const onLogout = () => {
    dispatch(clearGetUser());
    dispatch(clearTasksInfo());
    localStorage.removeItem("token");
    navigate("/login");
  };
  return (
    <Fragment>
      {loading ? (
        <Loader />
      ) : (
        <div
          className={`transform transition-transform duration-300 w-64 h-[calc(100vh-2.5rem)] py-4 bg-white shadow-2xl fixed z-100 top-10 left-0 overflow-y-auto md:shadow md:translate-x-0 ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          } md:top-20 md:h-[calc(100vh-5rem)]`}
        >
          <div className="mx-auto text-center">
            <div className="flex items-center justify-center gap-1">
              <p className="font-bold">{user?.name?.toUpperCase()}</p>
              <span className="text-sm font-semibold">
                {user.role == "admin" ? `(${user.role})` : ""}
              </span>
            </div>
            <p className="text-sm text-slate-600">{user.email}</p>
          </div>
          <hr className="text-slate-300 my-5" />
          <ul>
            {links.map(({ name, link, icon: Icon }) => (
              <li
                key={name}
                className={`flex items-center cursor-pointer gap-2 px-4 py-3 hover:bg-blue-100 my-0.5 border-blue-600 text-sm font-medium text-slate-800 ${
                  selectedPage == name ? "border-r-3 bg-blue-100" : ""
                }`}
                onClick={() => {
                  handleLists(link);
                }}
              >
                <span>
                  <Icon size={18} className="text-slate-600" />
                </span>
                {name}
              </li>
            ))}
            <li
              className={`flex items-center cursor-pointer gap-2 px-4 py-3 hover:bg-blue-100 my-0.5 border-blue-600 text-sm font-medium text-slate-800`}
              onClick={onLogout}
            >
              <span>
                <LogOut size={18} className="text-slate-600" />
              </span>
              Logout
            </li>
          </ul>
        </div>
      )}
    </Fragment>
  );
}

export default Sidebar;
