import { useSelector } from "react-redux";
import { selectUser } from "../redux/selectors";
import React from "react";

const UserProfile = () => {
  const currentUser = useSelector(selectUser);
  const theme = "light"; 
  const language = "en";

  return (
    <div className="user-profile">
      <h3>Профіль користувача</h3>
      {currentUser ? (
        <>
          <p><strong>ID:</strong> {currentUser.id}</p>
          <p><strong>Name:</strong> {currentUser.name}</p>
          <p><strong>Username:</strong> {currentUser.username}</p>
          <p><strong>Email:</strong> {currentUser.email}</p>
          <p><strong>Theme:</strong> {theme}</p>
          <p><strong>Language:</strong> {language}</p>
        </>
      ) : (
        <p>Оберіть користувача зі списку</p>
      )}
    </div>
  );
};

export default React.memo(UserProfile);