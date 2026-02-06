import React from "react";
import "./barhartBox.scss";
import { Bar, BarChart, Tooltip } from "recharts";
const BarChartBox = (props) => {
  return (
    <div className="barChartBox">
      <h1>{props.title}</h1>
      <div className="chart">
        <BarChart
          style={{
            width: "100%",
            maxWidth: "300px",
            maxHeight: "100px",
            aspectRatio: 1.618,
          }}
          responsive
          data={props.chartData}
        >
          <Tooltip
            contentStyle={{ background: "#2a3447", borderRadius: "10px" }}
            labelStyle={{ display: "none" }}
            cursor={{ fill: "none" }}
          />
          <Bar dataKey={props.dataKey} fill={props.color} />
          {/* <RechartsDevtools /> */}
        </BarChart>
      </div>
    </div>
  );
};

export default BarChartBox;
