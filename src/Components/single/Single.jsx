import React from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import "./single.scss";
const data = [
  {
    name: "Page A",
    uv: 4000,
    pv: 2400,
    amt: 2400,
  },
  {
    name: "Page B",
    uv: 3000,
    pv: 1398,
    amt: 2210,
  },
  {
    name: "Page C",
    uv: 2000,
    pv: 9800,
    amt: 2290,
  },
  {
    name: "Page D",
    uv: 2780,
    pv: 3908,
    amt: 2000,
  },
  {
    name: "Page E",
    uv: 1890,
    pv: 4800,
    amt: 2181,
  },
  {
    name: "Page F",
    uv: 2390,
    pv: 3800,
    amt: 2500,
  },
  {
    name: "Page G",
    uv: 3490,
    pv: 4300,
    amt: 2100,
  },
];
const Single = (props) => {
    console.log("Single props:", props);
  return (
    <div className="single">
      <div className="view">
        <div className="info">
          <div className="topInfo">
            <img
              src="https://imgs.search.brave.com/nWplfaCBa6oHCkDY4AhYgATMuD6_9cKiLvenxaGlNnQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNjM4/OTcxNTYzL3Bob3Rv/L2RhaWx5LWluLXRo/ZS1saWZlLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz02Njgz/WUhIU3RTUkN6UG9s/bXNBb1BZY0o3SGRD/TXc4TWRORm4zOWFk/elhjPQ"
              alt=""
            />
            <h1>{props.title}</h1>
            <button>Update</button>
          </div>
          <div className="detail">
            <div className="item">
              <span className="itemTitle">Username:</span>
              <span className="itemValue">{props.username}</span>
            </div>
            
          </div>
        </div>
        <div className="chart">
          <LineChart
            style={{
              width: "100%",
              maxWidth: "700px",
              maxHeight: "70vh",
              aspectRatio: 1.618,
            }}
            responsive
            data={data}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis width="auto" />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="pv"
              stroke="#8884d8"
              //   isAnimationActive={isAnimationActive}
            />
            <Line
              type="monotone"
              dataKey="uv"
              stroke="#82ca9d"
              //   isAnimationActive={isAnimationActive}
            />
            {/* <RechartsDevtools /> */}
          </LineChart>
        </div>
      </div>
      <div className="activities">
        <h2>Latest Activities</h2>
        <ul>
          <li>
            <div>
              <p>John purchased a new laptop</p>
              <span>3 day ago</span>
            </div>
          </li>
          <li>
            <div>
              <p>John purchased a new laptop</p>
              <span>3 day ago</span>
            </div>
          </li>
          <li>
            <div>
              <p>John purchased a new laptop</p>
              <span>3 day ago</span>
            </div>
          </li>
          <li>
            <div>
              <p>John purchased a new laptop</p>
              <span>3 day ago</span>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Single;
