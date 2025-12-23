import React from "react";
import { Bar, BarChart, XAxis, YAxis } from "recharts";

const barData = [
  { id: 1, name: "Rahim", physics: 78, chemistry: 82, math: 90 },
  { id: 2, name: "Karim", physics: 85, chemistry: 76, math: 88 },
  { id: 3, name: "Hasan", physics: 92, chemistry: 89, math: 95 },
  { id: 4, name: "Sumon", physics: 67, chemistry: 70, math: 72 },
  { id: 5, name: "Rafi", physics: 74, chemistry: 78, math: 80 },
  { id: 6, name: "Imran", physics: 88, chemistry: 84, math: 91 },
  { id: 7, name: "Nayeem", physics: 90, chemistry: 92, math: 94 },
  { id: 8, name: "Sakib", physics: 69, chemistry: 65, math: 70 },
  { id: 9, name: "Fahim", physics: 81, chemistry: 79, math: 86 },
  { id: 10, name: "Arif", physics: 95, chemistry: 93, math: 98 },
];

const BarCharts = () => {
  return (
    <div className="m-10">
      <BarChart width={700} height={300} data={barData}>
        <XAxis dataKey={"name"}></XAxis>
        <YAxis></YAxis>
        <Bar dataKey={"math"} fill="red"></Bar>
        <Bar dataKey={"physics"} fill="white"></Bar>
        <Bar dataKey={"chemistry"} fill="green"></Bar>
      </BarChart>
    </div>
  );
};

export default BarCharts;
