import React, { useEffect, useState } from "react";
import { getTotalNumberOfCountries } from "../api/api";

const TotalContriesCount = () => {
  const [tc, setTotalCountry] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await getTotalNumberOfCountries();
        setTotalCountry(res);
      } catch (err) {
        console.error(err);
      }
    }

    fetchData();
  }, []);

  return (
    <div
      style={{
        width: "100%",
        height: "220px",
        padding: "25px",
        borderRadius: "18px",
        background: "linear-gradient(135deg, #ea6690, #a24b82)",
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
        🌍 Total Countries
      </h3>

      <h1
        style={{
          margin: 0,
          fontSize: "52px",
          fontWeight: "700",
        }}
      >
        {tc ?? "..."}
      </h1>

      <p
        style={{
          margin: 0,
          opacity: 0.9,
        }}
      >
        Countries in Database
      </p>
    </div>
  );
};

export default TotalContriesCount;