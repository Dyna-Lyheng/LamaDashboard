import React, { useState } from "react";
import DataTable from "../../Components/dataTable/DataTable";
import { userRows } from "../../data";
import "./user.scss";
import Add from "../../Components/add/Add";
const columns = [
  { field: "id", headerName: "ID", width: 90 },
  {
    field: "avatar",
    width: 100,
    headerName: "Avatar",
    renderCell: (params) => {
      return <img src={params.row.img || "noavatar.png"} alt="avatar" />;
    },
  },

  {
    field: "firstName",
    headerName: "First name",
    width: 150,
    editable: true,
  },
  {
    field: "lastName",
    headerName: "Last name",
    width: 150,
    editable: true,
  },

  {
    field: "fullName",
    headerName: "Full name",
    description: "This column has a value getter and is not sortable.",
    sortable: false,
    width: 160,
    valueGetter: (value, row) => `${row.firstName || ""} ${row.lastName || ""}`,
  },
  {
    field: "email",
    headerName: "Email",
    width: 200,
    editable: true,
  },
  {
    field: "phone",
    headerName: "Phone Number",
    width: 200,
    editable: true,
  },
  {
    field: "createdAt",
    headerName: "Created At",
    width: 100,
    editable: true,
  },
  {
    field: "status",
    headerName: "Status",
    width: 100,
    type: "boolean",
  },
];
const Users = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="users">
      <div className="info">
        <h1>Users</h1>
        <button onClick={() => setOpen(true)}>Add New User</button>
      </div>
      <DataTable slug="users" rows={userRows} columns={columns} />
      {open && <Add slug="user" columns={columns} setOpen={setOpen} />}
    </div>
  );
};

export default Users;
