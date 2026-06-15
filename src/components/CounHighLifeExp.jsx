import React, { useState } from "react";
import { getCounteriesHighestLifeExpectancy } from "../api/api";

function HighestLifeExpectancy() {
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleFetchCountries = async () => {
        try {
            setLoading(true);

            const data =
                await getCounteriesHighestLifeExpectancy();

            setCountries(data || []);
        } catch (error) {
            console.error(error);
            setCountries([]);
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
                    marginBottom: "10px",
                }}
            >
                🌍 Top 10 Countries with Highest Life Expectancy
            </h1>

            <p
                style={{
                    textAlign: "center",
                    color: "#666",
                    marginBottom: "20px",
                }}
            >
                View the countries having the highest life expectancy.
            </p>

            <div style={{ textAlign: "center" }}>
                <button
                    onClick={handleFetchCountries}
                    style={{
                        padding: "12px 24px",
                        border: "none",
                        borderRadius: "10px",
                        background: "#16a34a",
                        color: "#fff",
                        cursor: "pointer",
                        fontSize: "16px",
                    }}
                >
                    Show Top 10 Countries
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

            {!loading && countries.length > 0 && (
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
                                    background: "#16a34a",
                                    color: "white",
                                }}
                            >
                                <th style={{ padding: "12px" }}>
                                    Rank
                                </th>

                                <th style={{ padding: "12px" }}>
                                    Country
                                </th>

                                <th style={{ padding: "12px" }}>
                                    Life Expectancy (Years)
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {countries.map((country, index) => (
                                <tr
                                    key={index}
                                    style={{
                                        background:
                                            index % 2 === 0
                                                ? "#f0fdf4"
                                                : "#ffffff",
                                    }}
                                >
                                    <td
                                        style={{
                                            padding: "12px",
                                            borderBottom:
                                                "1px solid #ddd",
                                            textAlign: "center",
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
                                        {country.name}
                                    </td>

                                    <td
                                        style={{
                                            padding: "12px",
                                            borderBottom:
                                                "1px solid #ddd",
                                            textAlign: "center",
                                        }}
                                    >
                                        {country.lifeexpectancy}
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

export default HighestLifeExpectancy;