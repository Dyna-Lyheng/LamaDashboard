import React from "react";
import "./add.scss";
const Add = (props) => {
  console.log(props);
  const handleSubmit = (e) => {
    e.preventDefault();
  };
  return (
    <div className="add">
      <div className="modal">
        <div className="close" onClick={() => props.setOpen(false)}>
          X
        </div>
        <h1>Add new {props.slug}</h1>
        <form onSubmit={handleSubmit}>
          {props.columns
            .filter(
              (column) =>
                column.field !== "id" &&
                column.field !== "action" &&
                column.field !== "avatar"&&
                column.field !== "fullName"
            )
            .map((column) => (
              <div className="item" key={column.field}>
                <label>{column.headerName}</label>
                <input type={column.type} placeholder={column.field} />
              </div>
            ))}
          <button type="submit">Add</button>
        </form>
      </div>
    </div>
  );
};

export default Add;
