import React, { useEffect, useState } from "react";
import { getTotalPopulation } from "../api/api";

const TotalPop = () => {
  const [totalPop, setTotalPop] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getTotalPopulation();
        setTotalPop(data);
      } catch (error) {
        console.error("Error fetching population:", error);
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
    background: "linear-gradient(135deg,#11998e,#38ef7d)",
    color: "#fff",
    boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  }}
>

      <h3
        style={{
          margin: "0",
          fontSize: "18px",
          fontWeight: "500",
          letterSpacing: "1px",
        }}
      >
         🌎 Total Population
      </h3>

      <h1
        style={{
          marginTop: "15px",
          fontSize: "42px",
          fontWeight: "bold",
        }}
      >
        {totalPop === null
          ? "Loading..."
          : Number(totalPop).toLocaleString()}
      </h1>

      <p
        style={{
          marginTop: "10px",
          opacity: "0.9",
          fontSize: "14px",
        }}
      >
        Current population in database
      </p>
    </div>
  );
};

export default TotalPop;