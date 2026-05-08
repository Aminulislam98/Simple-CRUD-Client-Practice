import { updateUser } from "@/app/lib/actions";
import { getElementById } from "@/app/lib/data";
import { Button, Input, Label, TextField } from "@heroui/react";
import React from "react";

const UpdatePage = async ({ params }) => {
  const { id } = await params;
  const user = await getElementById(id);

  const updateUserWrapper = async (formData) => {
    "use server";
    return updateUser(id, formData);
  };
  return (
    <div className="max-w-7xl mx-auto w-full py-10">
      <h1 className="font-bold text-2xl text-center text-green-700 uppercase mb-10">
        update user
      </h1>
      <div className="max-w-2xl w-full mx-auto py-10 border px-10 rounded-4xl overflow-hidden">
        <form className="flex flex-col gap-4" action={updateUserWrapper}>
          <TextField
            className="w-full"
            name="name"
            type="text"
            defaultValue={user?.name}
          >
            <Label>Name</Label>
            <Input placeholder="Enter your name" />
          </TextField>
          <TextField
            className="w-full"
            name="role"
            type="text"
            defaultValue={user?.role}
          >
            <Label>Role</Label>
            <Input placeholder="Enter your role" />
          </TextField>
          <TextField
            className="w-full"
            name="email"
            type="email"
            defaultValue={user?.email}
          >
            <Label>Email</Label>
            <Input placeholder="Enter your email" />
          </TextField>
          <TextField
            className="w-full"
            name="status"
            defaultValue={user?.status}
          >
            <Label>Status</Label>
            <Input placeholder="Enter your status" />
          </TextField>
          <div className="w-full flex flex-row justify-between items-center pt-5">
            <Button slot="close" variant="secondary">
              Cancel
            </Button>
            <Button type="submit" slot="close">
              Update
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdatePage;
