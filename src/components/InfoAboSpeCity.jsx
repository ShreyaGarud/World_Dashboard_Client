import React, { useState } from "react";
import { getInfoAboutSpecificCity } from "../api/api";

function SpecificCityInfo() {
    const [cityName, setCityName] = useState("");
    const [city, setCity] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSearch = async () => {
        if (!cityName.trim()) {
            alert("Please enter a city name");
            return;
        }

        try {
            setLoading(true);

            const data = await getInfoAboutSpecificCity(cityName);

            if (data.length > 0) {
                setCity(data[0]);
            } else {
                setCity(null);
            }
        } catch (error) {
            console.error(error);
            setCity(null);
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
            }}
        >
            <h1
                style={{
                    textAlign: "center",
                    marginBottom: "20px",
                }}
            >
                🏙️ City Information Finder
            </h1>

            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "10px",
                }}
            >
                <input
                    type="text"
                    placeholder="Enter city name"
                    value={cityName}
                    onChange={(e) => setCityName(e.target.value)}
                    style={{
                        padding: "12px",
                        width: "300px",
                        borderRadius: "8px",
                        border: "1px solid #ccc",
                    }}
                />

                <button
                    onClick={handleSearch}
                    style={{
                        padding: "12px 20px",
                        border: "none",
                        borderRadius: "8px",
                        background: "#2563eb",
                        color: "#fff",
                        cursor: "pointer",
                    }}
                >
                    Search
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

            {!loading && city && (
                <div
                    style={{
                        marginTop: "30px",
                        padding: "20px",
                        borderRadius: "12px",
                        background: "#f8fafc",
                    }}
                >
                    <h2>{city.Name}</h2>

                    <p>
                        <strong>City ID:</strong> {city.ID}
                    </p>

                    <p>
                        <strong>Country Code:</strong>{" "}
                        {city.CountryCode}
                    </p>

                    <p>
                        <strong>District:</strong> {city.District}
                    </p>

                    <p>
                        <strong>Population:</strong>{" "}
                        {Number(
                            city.Population
                        ).toLocaleString()}
                    </p>
                </div>
            )}

            {!loading &&
                cityName &&
                city === null && (
                    <h3
                        style={{
                            textAlign: "center",
                            color: "red",
                            marginTop: "20px",
                        }}
                    >
                        City not found
                    </h3>
                )}
        </div>
    );
}

export default SpecificCityInfo;