import React, { useState } from "react";
import { getLargestCitiesByPopulation } from "../api/api";

function LargestCities() {
    const [cities, setCities] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleFetchCities = async () => {
        try {
            setLoading(true);

            const data = await getLargestCitiesByPopulation();

            setCities(data || []);
        } catch (error) {
            console.error(error);
            setCities([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
  style={{
    width: "100%",
    margin: "0",
    padding: "24px",
    borderRadius: "20px",
    background: "#fff",
    boxShadow: "0 8px 24px rgba(15,23,42,0.08)",
  }}
>
            <h1
                style={{
                    textAlign: "center",
                    color: "#0b0b0b",
                    marginBottom: "10px",
                }}
            >
                🏙️ Top 10 Largest Cities By Population
            </h1>

            <p
                style={{
                    textAlign: "center",
                    color: "#666",
                    marginBottom: "25px",
                }}
            >
                View the world's most populated cities.
            </p>

            <div style={{ textAlign: "center" }}>
                <button
                    onClick={handleFetchCities}
                    style={{
                        padding: "12px 24px",
                        border: "none",
                        borderRadius: "10px",
                        background: "#2563eb",
                        color: "white",
                        fontSize: "16px",
                        cursor: "pointer",
                        fontWeight: "bold",
                    }}
                >
                    Show Top Cities
                </button>
            </div>

            {loading && (
                <h3
                    style={{
                        textAlign: "center",
                        marginTop: "20px",
                    }}
                >
                    Loading...
                </h3>
            )}

            {!loading && cities.length > 0 && (
                <div style={{ marginTop: "25px" }}>
                    <table
                        style={{
                            width: "100%",
                            borderCollapse: "collapse",
                        }}
                    >
                        <thead>
                            <tr
                                style={{
                                    background: "#2563eb",
                                    color: "white",
                                }}
                            >
                                <th style={{ padding: "12px" }}>Rank</th>
                                <th style={{ padding: "12px" }}>City Name</th>
                                <th style={{ padding: "12px" }}>Population</th>
                            </tr>
                        </thead>

                        <tbody>
                            {cities.map((city, index) => (
                                <tr
                                    key={index}
                                    style={{
                                        background:
                                            index % 2 === 0
                                                ? "#f8fafc"
                                                : "#ffffff",
                                    }}
                                >
                                    <td
                                        style={{
                                            padding: "12px",
                                            textAlign: "center",
                                            borderBottom:
                                                "1px solid #ddd",
                                        }}
                                    >
                                        🏆 {index + 1}
                                    </td>

                                    <td
                                        style={{
                                            padding: "12px",
                                            borderBottom:
                                                "1px solid #ddd",
                                        }}
                                    >
                                        {city.Name}
                                    </td>

                                    <td
                                        style={{
                                            padding: "12px",
                                            textAlign: "center",
                                            borderBottom:
                                                "1px solid #ddd",
                                        }}
                                    >
                                        {Number(
                                            city.Population
                                        ).toLocaleString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default LargestCities;