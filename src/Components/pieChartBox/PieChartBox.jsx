import React from "react";
import "./pieChartBox.scss";
import { Pie, PieChart, Tooltip } from "recharts";
const data = [
  { name: "Group A", value: 400, fill: "#0088FE" },
  { name: "Group B", value: 300, fill: "#00C49F" },
  { name: "Group C", value: 300, fill: "#FFBB28" },
  { name: "Group D", value: 200, fill: "#FF8042" },
];
const PieChartBox = () => {
  return (
    <div className="pieChartBox">
      <h1>Lead by Source</h1>
      <div className="chart">
        <PieChart
          style={{
            width: "100%",
            maxWidth: "500px",
            maxHeight: "80vh",
            aspectRatio: 1,
          }}
          responsive
        >
          <Tooltip
            contentStyle={{ background: "white", borderRadius: "5px" }}
          />
          <Pie
            data={data}
            innerRadius="70%"
            outerRadius="90%"
            // Corner radius is the rounded edge of each pie slice

            fill="#8884d8"
            // padding angle is the gap between each pie slice
            paddingAngle={5}
            dataKey="value"
            // isAnimationActive={isAnimationActive}
          />
          {/* <RechartsDevtools /> */}
        </PieChart>
      </div>
      <div className="options">
        {data.map((item) => (
          <div className="option" key={item.name}>
            <div className="title">
              <div className="dot" style={{ background: item.fill }}></div>
              <span>{item.name}</span>
            </div>
            <span>{item.value}</span>  
          </div>
        ))}
      </div>
    </div>
  );
};

export default PieChartBox;
