import React, { useState } from "react";
import { getCountriesWithPopulationGreaterThanx } from "../api/api";

function CountriesByPopulation() {
    const [population, setPopulation] = useState("");
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleSearch = async () => {
        if (!population) {
            alert("Please enter a population value");
            return;
        }

        try {
            setLoading(true);

            const data =
                await getCountriesWithPopulationGreaterThanx(population);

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
    width: "60%",
    minWidth: "600px",
    padding: "35px",
    borderRadius: "24px",
    background: "linear-gradient(135deg, #ffffff, #f8f9ff)",
    boxShadow: "0 15px 35px rgba(0, 0, 0, 0.15)",
    textAlign: "center",
    margin: "40px auto",
    border: "1px solid #e5e7eb",
    transition: "all 0.3s ease",
}}
            >
                <h1
                    style={{
                        textAlign: "center",
                        color: "#222",
                        marginBottom: "10px",
                    }}
                >
                    🌍 Countries With Population Grater Than X 
                </h1>

                <p
                    style={{
                        textAlign: "center",
                        color: "#666",
                        marginBottom: "30px",
                    }}
                >
                    Find countries with population greater than a given value.
                </p>

                <div
                    style={{
                        display: "flex",
                        gap: "15px",
                        justifyContent: "center",
                        marginBottom: "30px",
                        flexWrap: "wrap",
                    }}
                >
                    <input
                        type="number"
                        placeholder="Enter population..."
                        value={population}
                        onChange={(e) => setPopulation(e.target.value)}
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
                    <div style={{ textAlign: "center" }}>
                        <h3>Loading Countries...</h3>
                    </div>
                )}

                {!loading && countries.length > 0 && (
                    <>
                        <h3
                            style={{
                                marginBottom: "15px",
                                color: "#333",
                            }}
                        >
                            Results ({countries.length} Countries)
                        </h3>

                        <div style={{ overflowX: "auto" }}>
                            <table
                                style={{
                                    width: "100%",
                                    borderCollapse: "collapse",
                                    borderRadius: "12px",
                                    overflow: "hidden",
                                }}
                            >
                                <thead>
                                    <tr
                                        style={{
                                            background: "#4c51bf",
                                            color: "#fff",
                                        }}
                                    >
                                        <th
                                            style={{
                                                padding: "15px",
                                                textAlign: "left",
                                            }}
                                        >
                                            Country Name
                                        </th>
                                        <th
                                            style={{
                                                padding: "15px",
                                                textAlign: "left",
                                            }}
                                        >
                                            Population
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
                                                        ? "#f8f9ff"
                                                        : "#ffffff",
                                            }}
                                        >
                                            <td
                                                style={{
                                                    padding: "14px",
                                                    borderBottom:
                                                        "1px solid #eee",
                                                }}
                                            >
                                                {country.Name}
                                            </td>

                                            <td
                                                style={{
                                                    padding: "14px",
                                                    borderBottom:
                                                        "1px solid #eee",
                                                }}
                                            >
                                                {Number(
                                                    country.Population
                                                ).toLocaleString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

                {!loading &&
                    countries.length === 0 &&
                    population !== "" && (
                        <div
                            style={{
                                textAlign: "center",
                                padding: "20px",
                                color: "#777",
                            }}
                        >
                            <h3>🔍 No countries found</h3>
                        </div>
                    )}
            </div>
        
    );
}

export default CountriesByPopulation;