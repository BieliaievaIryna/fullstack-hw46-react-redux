import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../redux/asyncActions/fetchUsers";
import type { AppDispatch, RootState } from "../redux/store";
import { setCurrentUser } from "../redux/slices/userSlice";
import UserProfile from "./UserProfile";

const UserList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const users = useSelector((state: RootState) => state.user.users);
  const isLoading = useSelector((state: RootState) => state.user.isLoading);
  const error = useSelector((state: RootState) => state.user.error);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div className="user-list">
      <h2>Список користувачів:</h2>
      {isLoading && <p>Завантаження...</p>}
      {error && <p className="error">{error}</p>}
      {!isLoading && !error && (
        <>
          <ul>
            {users.map((user) => (
              <li key={user.id}>
                <button onClick={() => dispatch(setCurrentUser(user))}>{user.name}</button>
              </li>
            ))}
          </ul>
          <UserProfile />
        </>
      )}
    </div>
  );
};

export default React.memo(UserList);