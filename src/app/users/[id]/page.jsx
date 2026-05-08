import { getElementById } from "@/app/lib/data";
import React from "react";

const UserDetailsPage = async ({ params }) => {
  const { id } = await params;
  const matchedUser = await getElementById(id);
  return (
    <div className="max-w-7xl mx-auto w-full py-10">
      <div className="border p-5 rounded">
        <h1 className="font-semibold">{matchedUser.name}</h1>
        <p>{matchedUser.email}</p>
        <p>{matchedUser.role}</p>
        <p>{matchedUser.status}</p>
      </div>
    </div>
  );
};

export default UserDetailsPage;
