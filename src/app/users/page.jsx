import React from "react";
import { getUser } from "../lib/data";

import UsersTableData from "@/components/UsersTableData";
import { AddUserModal } from "@/components/AddUserModal";
import { createUser } from "../lib/actions";

const UsersPage = async () => {
  const usersData = await getUser();
  console.log("usersData:", usersData.length);
  return (
    <div className="max-w-7xl mx-auto w-full">
      <h1 className="font-bold text-2xl text-center py-5">Users page</h1>
      <div className="">
        <AddUserModal createUser={createUser}></AddUserModal>
      </div>
      <UsersTableData user={usersData} />
    </div>
  );
};

export default UsersPage;
