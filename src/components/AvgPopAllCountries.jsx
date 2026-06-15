import React, { useEffect, useState } from "react";
import { getAvgPopulationOfAllCountries } from "../api/api";

const AvgPopAllCountries = () => {
  const [avgPop, setAvgPop] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getAvgPopulationOfAllCountries();
        setAvgPop(res);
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
        background: "linear-gradient(135deg, #ffa544, #fcc360)",
        color: "white",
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
        📊 Average Population
      </h3>

      <h1
        style={{
          margin: 0,
          fontSize: "42px",
          fontWeight: "700",
        }}
      >
        {avgPop !== null
          ? Number(avgPop).toLocaleString()
          : "Loading..."}
      </h1>

      <p
        style={{
          margin: 0,
          opacity: 0.9,
        }}
      >
        Average population across all countries
      </p>
    </div>
  );
};

export default AvgPopAllCountries;