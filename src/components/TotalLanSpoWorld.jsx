import React, { useState } from "react";
import { getTotalNoOfLangSpokenWorldwide } from "../api/api";

function TotalLanguages() {
    const [totalLanguages, setTotalLanguages] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleGetLanguages = async () => {
        try {
            setLoading(true);

            const data = await getTotalNoOfLangSpokenWorldwide();

            setTotalLanguages(data);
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
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    textAlign: "center",
  }}
>
            <h1>🌎 Total Languages Spoken Worldwide</h1>

            <p
                style={{
                    color: "#666",
                    marginBottom: "20px",
                }}
            >
                Find the total number of distinct languages spoken worldwide.
            </p>

            <button
                onClick={handleGetLanguages}
                style={{
                    padding: "12px 24px",
                    border: "none",
                    borderRadius: "10px",
                    background: "#2563eb",
                    color: "white",
                    fontSize: "16px",
                    cursor: "pointer",
                }}
            >
                Get Total Languages
            </button>

            {loading && (
                <h3 style={{ marginTop: "20px" }}>
                    Loading...
                </h3>
            )}

            {!loading && totalLanguages !== null && (
                <div
                    style={{
                        marginTop: "30px",
                        padding: "20px",
                        borderRadius: "15px",
                        background: "#f3f4f6",
                    }}
                >
                    <h2>Total Languages</h2>

                    <h1
                        style={{
                            color: "#2563eb",
                            fontSize: "50px",
                            margin: "10px 0",
                        }}
                    >
                        {totalLanguages}
                    </h1>
                </div>
            )}
        </div>
    );
}

export default TotalLanguages;