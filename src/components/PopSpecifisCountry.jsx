import React, { useEffect, useState } from "react";
import { getPopulationOfSepCountry } from "../api/api";

function PopSpecifisCountry() {
    const [countryName, setCountryName] = useState("");
    const [country, setCountry] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleSearch = async () => {
        if (!countryName.trim()) {
            alert("Please enter a country name");
            return;
        }

        try {
            setLoading(true);

            const data = await getPopulationOfSepCountry(countryName);

            setCountry(data || []);
        } catch (error) {
            console.error(error);
            setCountry([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            style={{
                width: "60%",
                margin: "40px auto",
                padding: "30px",
                borderRadius: "20px",
                background: "#fff",
                boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
                textAlign: "center",
            }}
        >
            <h1>🌍 Country Population </h1>

            <p style={{ color: "#666" }}>
                Enter a country name to view its population.
            </p>

            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "10px",
                    marginTop: "20px",
                }}
            >

                  <input
                        type="text"
                       placeholder="Enter Country Name"
                        value={countryName}
                        onChange={(e) => setCountryName(e.target.value)}
                        style={{
                            flex: 1,
                            minWidth: "250px",
                            maxWidth: "400px",
                            padding: "14px",
                            borderRadius: "10px",
                            border: "2px solid #ddd",
                            fontSize: "16px",
                            outline: "none",
                        }}
                    />

                    <button
                        onClick={handleSearch}
                        style={{
                            padding: "14px 25px",
                            border: "none",
                            borderRadius: "10px",
                            background: "#4c51bf",
                            color: "#fff",
                            fontSize: "16px",
                            fontWeight: "bold",
                            cursor: "pointer",
                        }}
                    >
                        Search
                    </button>
               
            </div>

            {loading && (
                <h3 style={{ marginTop: "20px" }}>
                    Loading...
                </h3>
            )}

            {!loading && country.length > 0 && (
                <div style={{ marginTop: "30px" }}>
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
                                <th style={{ padding: "12px" }}>
                                    Country Name
                                </th>
                                <th style={{ padding: "12px" }}>
                                    Population
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {country.map((item, index) => (
                                <tr key={index}>
                                    <td
                                        style={{
                                            padding: "12px",
                                            borderBottom:
                                                "1px solid #ddd",
                                        }}
                                    >
                                        {item.Name}
                                    </td>

                                    <td
                                        style={{
                                            padding: "12px",
                                            borderBottom:
                                                "1px solid #ddd",
                                        }}
                                    >
                                        {Number(
                                            item.Population
                                        ).toLocaleString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {!loading &&
                country.length === 0 &&
                countryName !== "" && (
                    <h3
                        style={{
                            marginTop: "20px",
                            color: "#666",
                        }}
                    >
                        No country found
                    </h3>
                )}
        </div>
    );
}

export default PopSpecifisCountry;