import React, { Suspense } from "react";
import { Button, Table } from "@heroui/react";
import Link from "next/link";
import { DeleteUserButton } from "./DeleteUser";
import { deleteUser } from "@/app/lib/actions";

const UsersTableData = ({ user }) => {
  return (
    <div className="max-w-7xl mx-auto w-full py-10">
      <Table>
        <Table.ScrollContainer>
          <Table.Content
            aria-label="Team members"
            className="max-w-full w-full"
          >
            <Table.Header>
              <Table.Column isRowHeader>Name</Table.Column>
              <Table.Column>Role</Table.Column>
              <Table.Column>Status</Table.Column>
              <Table.Column>Email</Table.Column>
              <Table.Column>Actions</Table.Column>
            </Table.Header>
            <Table.Body>
              {user.map((item) => (
                <Table.Row key={item._id}>
                  <Table.Cell>{item?.name}</Table.Cell>
                  <Table.Cell>{item?.role}</Table.Cell>
                  <Table.Cell>{item?.status}</Table.Cell>
                  <Table.Cell>{item?.email}</Table.Cell>
                  <Table.Cell className="flex flex-row gap-3">
                    <Link href={`/users/${item._id}`}>
                      <Button variant="outline">Details</Button>
                    </Link>
                    <Link href={`/users/${item._id}/updateUser`}>
                      <Button variant="outline">Edit</Button>
                    </Link>
                    {/* user delete button */}
                    <Suspense>
                      <DeleteUserButton
                        key={item._id}
                        userId={item._id}
                        deleteUserAction={deleteUser}
                      />
                    </Suspense>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </div>
  );
};

export default UsersTableData;
