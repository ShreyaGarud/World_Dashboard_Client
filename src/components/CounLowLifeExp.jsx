import React, { useState } from "react";
import { getCountriesLowestLifeExpectancy } from "../api/api";

function CounLowLifeExp() {
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleFetchCountries = async () => {
        try {
            setLoading(true);

            const data = await getCountriesLowestLifeExpectancy();

            console.log(data);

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
                    color: "#080808",
                    marginBottom: "10px",
                }}
            >
                📉 Top 10 Countries with Lowest Life Expectancy
            </h1>

            <p
                style={{
                    textAlign: "center",
                    color: "#666",
                    marginBottom: "25px",
                }}
            >
                View countries having the lowest life expectancy.
            </p>

            <div style={{ textAlign: "center" }}>
                <button
                    onClick={handleFetchCountries}
                    style={{
                        padding: "12px 24px",
                        border: "none",
                        borderRadius: "10px",
                        background: "#c63838",
                        color: "white",
                        cursor: "pointer",
                        fontSize: "16px",
                        fontWeight: "bold",
                    }}
                >
                    Show Countries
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
                                    background: "#0a0a0a",
                                    color: "white",
                                }}
                            >
                                <th style={{ padding: "12px" }}>Rank</th>
                                <th style={{ padding: "12px" }}>Country</th>
                                <th style={{ padding: "12px" }}>
                                    Life Expectancy
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {countries.map((country, index) => (
                                <tr key={index}>
                                    <td
                                        style={{
                                            padding: "12px",
                                            borderBottom:
                                                "1px solid #ddd",
                                            textAlign: "center",
                                        }}
                                    >
                                        {index + 1}
                                    </td>

                                    <td
                                        style={{
                                            padding: "12px",
                                            borderBottom:
                                                "1px solid #ddd",
                                        }}
                                    >
                                        {country.name}
                                        {country.lifeexpectancy}
                                    </td>

                                    <td
                                        style={{
                                            padding: "12px",
                                            borderBottom:
                                                "1px solid #ddd",
                                            textAlign: "center",
                                        }}
                                    >
                                        {country.lifeexpectancy
                                            ? Number(
                                                  country.lifeexpectancy
                                              ).toFixed(1)
                                            : "N/A"}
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

export default CounLowLifeExp;