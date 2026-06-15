import React, { useState } from "react";
import { getTotalNoOfCitiesInDatabase } from "../api/api";

function TotalCities() {
    const [totalCities, setTotalCities] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleFetchCities = async () => {
        try {
            setLoading(true);

            const data = await getTotalNoOfCitiesInDatabase();

            setTotalCities(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
  style={{
    width: "100%",
    padding: "30px",
    borderRadius: "20px",
    background: "#ffffff",
    color: "white",
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
  }}
>
            <h1
    style={{
        color: "black",
    }}
>
    🏙️ Total Cities Database
</h1>

<p
    style={{
      color: "#666",
                    marginBottom: "20px",
    }}
>
    Find the total number of cities available in the
    database.
</p>

<button
    onClick={handleFetchCities}
    style={{
        padding: "12px 24px",
        border: "none",
        borderRadius: "10px",
        background: "#2563eb",
        color: "white",
        fontWeight: "bold",
        cursor: "pointer",
        marginTop: "10px",
        fontSize: "16px",
    }}
>
    Get Total Cities
</button>

            {loading && (
                <h3 style={{ marginTop: "20px" }}>
                    Loading...
                </h3>
            )}

            {!loading && totalCities !== null && (
                <div
                    style={{
                        marginTop: "30px",
                        padding: "20px",
                        borderRadius: "15px",
                        background: "#f3f4f6",
                    }}
                >
                   <h2
  style={{
    color: "black",
  }}
>
  Total Cities
</h2>

                    <h1
                        style={{
                            color: "#2563eb",
                            fontSize: "50px",
                            margin: "10px 0",
                        }}
                    >
                        {totalCities}
                    </h1>
                </div>
            )}
        </div>
    );
}

export default TotalCities;