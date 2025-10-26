import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getUser } from "../actions/userActions";

export const useAuthInitializer = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      dispatch(getUser());
    }
  }, [dispatch]);
};