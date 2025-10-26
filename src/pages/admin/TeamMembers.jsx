import React, { Fragment, useEffect } from "react";
import TeamMemberCard from "../../components/widgets/TeamMemberCard";
import { useDispatch, useSelector } from "react-redux";
import { getAllUsers } from "../../actions/userActions";
import Loader from "../../components/layout/Loader";

function TeamMembers() {
  const dispatch = useDispatch();
  const { users, loading } = useSelector((state) => state.usersState);

  useEffect(() => {
    dispatch(getAllUsers());
  }, [dispatch]);

  return (
    <Fragment>
      {loading ? (
        <Loader />
      ) : (
        <div>
          {users?.length > 0 ? (
            <>
              <p>Team Members</p>
              <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                {users &&
                  users.map((team, index) => (
                    <TeamMemberCard team={team} index={index} key={index} />
                  ))}
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center bg-white p-10 rounded-2xl shadow-md border border-gray-100 text-center mt-[1%]">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 text-gray-400 text-3xl font-bold mb-4">
                🕓
              </div>
              <h2 className="text-xl font-semibold text-gray-700">
                No Team Members Yet
              </h2>
            </div>
          )}
        </div>
      )}
    </Fragment>
  );
}

export default TeamMembers;
