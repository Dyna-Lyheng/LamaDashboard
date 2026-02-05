import React from "react";
import "./chartBox.scss";
import { Link } from "react-router-dom";
import { Line, LineChart, Tooltip } from "recharts";


const ChartBox = (props) => {
  return (
    <div className="chartBox">
      <div className="boxInfo">
        <div className="title">
          <img src={props.icon} alt="" />
          <span>{props.title}</span>
        </div>
        <h1>{props.number}</h1>
        <Link to="" style={{color:props.color}}>View all</Link>
      </div>
      <div className="chartInfo">
        <div className="chart">
          <LineChart
            style={{
              width: "100%",
              maxWidth: "100%",
              maxHeight: "100px",
              aspectRatio: 1.218,
            }}
            responsive
            data={props.chartData}
          >
            <Tooltip
              position={{ x: 10, y: 50 }}
              labelStyle={{ display: "none" }}
              contentStyle={{ background: "transparent", border: "none" }}
            />
            <Line
              type="monotone"
              dataKey={props.dataKey}
              stroke={props.color}
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </div>
        <div className="texts">
          <span
            className="percentage"
            style={{ color: props.percentage < 0 ? "tomato" : "limegreen" }}
          >
            {props.percentage}%
          </span>
          <span className="duration">this month</span>
        </div>
      </div>
    </div>
  );
};

export default ChartBox;
