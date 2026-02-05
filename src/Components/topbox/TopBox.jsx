import React from "react";
import {topDealUsers} from "../../data";
import "./topbox.scss";
const TopBox = () => {
  return (
    <div className="topBox">
      <h1>Top Deals</h1>
      <div className="listItem">
        {topDealUsers.map((user) => (
          <div className="list" key={user.id}>
            <div className="users">
              <img src={user.img} alt="" />
              <div className="userText">
                <div className="username">{user.username}</div>
                <div className="email">{user.email}</div>
              </div>
            </div>
            <span className="amount">{user.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopBox;
