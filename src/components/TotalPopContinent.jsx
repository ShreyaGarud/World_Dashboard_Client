import React, { useEffect, useState } from "react";
import { getTotalPopulationByContinent } from "../api/api";

const TotalPopContinent = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getTotalPopulationByContinent();
        setData(result || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div
      style={{
        background: "#fff",
        padding: "24px",
        borderRadius: "16px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        marginBottom: "20px",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "20px",
          color: "#0f172a",
        }}
      >
        🌍 Total Population By Continent
      </h2>

      {loading ? (
        <p style={{ textAlign: "center" }}>Loading...</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(220px,1fr))",
            gap: "16px",
          }}
        >
          {data.map((item, index) => (
            <div
              key={index}
              style={{
                background: "#f8fafc",
                padding: "20px",
                borderRadius: "14px",
                textAlign: "center",
                border: "1px solid #e2e8f0",
              }}
            >
              <h3
                style={{
                  marginBottom: "10px",
                  color: "#648b6c",
                }}
              >
                {item.Continent}
              </h3>

              <h2
                style={{
                  color: "#b3eb25",
                  margin: 0,
                }}
              >
                {Number(item.totalPopulation).toLocaleString()}
              </h2>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TotalPopContinent;