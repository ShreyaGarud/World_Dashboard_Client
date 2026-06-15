import React, { useState } from "react";
import { getCountriesGDPPerCapita } from "../api/api";

function CountriesGDPPerCapita() {
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleFetchGDP = async () => {
        try {
            setLoading(true);

            const data = await getCountriesGDPPerCapita();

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
                💰 Countries GDP Per Capita
            </h1>

            <p
                style={{
                    textAlign: "center",
                    color: "#666",
                    marginBottom: "20px",
                }}
            >
                View GDP Per Capita for all countries.
            </p>

            <div style={{ textAlign: "center" }}>
                <button
                    onClick={handleFetchGDP}
                    style={{
                        padding: "12px 24px",
                        border: "none",
                        borderRadius: "10px",
                        background: "#2563eb",
                        color: "#fff",
                        cursor: "pointer",
                        fontSize: "16px",
                    }}
                >
                    Show GDP Per Capita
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
                <div
                    style={{
                        marginTop: "25px",
                        maxHeight: "500px",
                        overflowY: "auto",
                    }}
                >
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
                                    position: "sticky",
                                    top: 0,
                                }}
                            >
                                <th style={{ padding: "12px" }}>
                                    Country
                                </th>

                                <th style={{ padding: "12px" }}>
                                    GDP Per Capita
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
                                                ? "#f8fafc"
                                                : "#ffffff",
                                    }}
                                >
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
                                        }}
                                    >
                                        {Number(
                                            country.gdppercapita
                                        ).toFixed(2)}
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

export default CountriesGDPPerCapita;