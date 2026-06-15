import React, { useEffect, useState } from "react";
import { getAveLifeOfAllCountries } from "../api/api";

function AvgLifeExpecOfAllCount() {
  const [averageLife, setAverageLife] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAveLifeOfAllCountries();
        setAverageLife(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  return (
    <div
      style={{
        width: "100%",
        height: "220px",
        padding: "25px",
        borderRadius: "18px",
        background: "linear-gradient(135deg, #4fdbfe, #00bafe)",
        color: "#fff",
        boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <h3
        style={{
          margin: 0,
          fontSize: "18px",
          fontWeight: "500",
        }}
      >
        🌍 Average Life Expectancy
      </h3>

      <h1
        style={{
          margin: 0,
          fontSize: "42px",
          fontWeight: "bold",
        }}
      >
        {averageLife === null
          ? "Loading..."
          : `${Number(averageLife).toFixed(2)} yrs`}
      </h1>

      <p
        style={{
          margin: 0,
          opacity: 0.9,
          fontSize: "14px",
        }}
      >
        Average life expectancy across all countries
      </p>
    </div>
  );
}

export default AvgLifeExpecOfAllCount;