import React, { useEffect, useState } from "react";
import { getTopLeastPopulatedCountry } from "../api/api";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const TopTenPop = () => {
  const [topTen, setTopTen] = useState([]);

  async function fetchData() {
    try {
      const res = await getTopLeastPopulatedCountry();
      setTopTen(res || []);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div
      style={{
        width: "95%",
        maxWidth: "1300px",
        margin: "30px auto",
        padding: "25px",
        background: "#ffffff",
        borderRadius: "20px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
      }}
    >
      <div
        style={{
          textAlign: "center",
          marginBottom: "25px",
        }}
      >
        <h2
          style={{
            margin: 0,
            color: "#2c3e50",
            fontSize: "30px",
          }}
        >
          🌎 Top 10 Least Populated Countries
        </h2>

        <p
          style={{
            color: "#7f8c8d",
            marginTop: "8px",
          }}
        >
          Countries with the lowest population
        </p>
      </div>

      <div style={{ width: "100%", height: "500px" }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={topTen}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 60,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis
              dataKey="Name"
              angle={-20}
              textAnchor="end"
              interval={0}
            />

            <YAxis />

            <Tooltip
              formatter={(value) => [
                Number(value).toLocaleString(),
                "Population",
              ]}
            />

            <Bar
              dataKey="Population"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TopTenPop;