import React, { useState } from "react";
import { getCountriesWithPopulationLessThanx } from "../api/api";

function CountriesByPopulationLess() {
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
                await getCountriesWithPopulationLessThanx(population);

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
                margin: "40px auto",
                padding: "30px",
                borderRadius: "20px",
                background: "#fff",
                boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
            }}
        >
            <h1
                style={{
                    textAlign: "center",
                    marginBottom: "10px",
                }}
            >
                🌍 Countries With Population Less Than X
            </h1>

            <p
                style={{
                    textAlign: "center",
                    color: "#666",
                    marginBottom: "25px",
                }}
            >
                Search countries having population less than a specified value.
            </p>

            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "15px",
                    marginBottom: "25px",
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
                <h3 style={{ textAlign: "center" }}>
                    Loading...
                </h3>
            )}

            {!loading && countries.length > 0 && (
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
                            <th
                                style={{
                                    padding: "12px",
                                    textAlign: "left",
                                }}
                            >
                                Country
                            </th>
                            <th
                                style={{
                                    padding: "12px",
                                    textAlign: "left",
                                }}
                            >
                                Population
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
                                    }}
                                >
                                    {country.Name}
                                </td>

                                <td
                                    style={{
                                        padding: "12px",
                                        borderBottom:
                                            "1px solid #ddd",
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
            )}

            {!loading &&
                countries.length === 0 &&
                population !== "" && (
                    <h3
                        style={{
                            textAlign: "center",
                            color: "#666",
                        }}
                    >
                        No countries found
                    </h3>
                )}
        </div>
    );
}

export default CountriesByPopulationLess;