"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export const createUser = async (formData) => {
  const newUser = Object.fromEntries(formData.entries());
  const res = await fetch("http://localhost:4000/users", {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify(newUser),
  });
  const data = await res.json();
  if (data.insertedId) {
    revalidatePath("/users");
  }
  return data;
};

// update user data
export const updateUser = async (id, formData) => {
  const updatedUser = Object.fromEntries(formData.entries());

  const res = await fetch(`http://localhost:4000/users/${id}`, {
    method: "PATCH",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(updatedUser),
  });
  const data = await res.json();
  if (data.modifiedCount > 0) {
    revalidatePath("/users");
    redirect("/users");
  }
  return data;
};

export const deleteUser = async (id) => {
  const res = await fetch(`http://localhost:4000/users/${id}`, {
    method: "DELETE",
  });
  const data = await res.json();

  if (data.deletedCount > 0) {
    revalidatePath("/users");
  }
  return data;
};
