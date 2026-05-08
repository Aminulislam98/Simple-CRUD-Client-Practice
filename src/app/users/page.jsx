import React from "react";
import { getUser } from "../lib/data";

const UsersPage = async () => {
  const usersData = await getUser();
  console.log("usersData:", usersData.length);
  return (
    <div>
      <h1 className="font-bold text-2xl text-center py-5">Users page</h1>
      <div className="max-w-7xl mx-auto w-full gap-4 grid grid-cols-3">
        {usersData.map((user) => {
          return (
            <div className="border p-4 rounded" key={user._id}>
              <h1 className="font-semibold text-base">{user.name}</h1>
              <p>{user.email}</p>
              <p>{user.age}</p>
              <p>{user.country}</p>
              <div className="flex flex-row gap-3 rounded">
                {user.skills.map((skill, index) => (
                  <p key={index}>{skill}</p>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default UsersPage;
