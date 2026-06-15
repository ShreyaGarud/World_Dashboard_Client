import React, { useState } from "react";
import { getTopMostSpokenLangWordwide } from "../api/api";

function TopLanguages() {
    const [languages, setLanguages] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleGetLanguages = async () => {
        try {
            setLoading(true);

            const data = await getTopMostSpokenLangWordwide();

            setLanguages(data || []);
        } catch (error) {
            console.error(error);
            setLanguages([]);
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
            <h1>🌎 Top 10 Most Spoken Languages Worldwide</h1>

            <p
                style={{
                    color: "#666",
                    marginBottom: "20px",
                }}
            >
                Languages spoken in the highest number of countries.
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
                Show Top Languages
            </button>

            {loading && (
                <h3 style={{ marginTop: "20px" }}>
                    Loading...
                </h3>
            )}

            {!loading && languages.length > 0 && (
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
                                <th style={{ padding: "12px" }}>Language</th>
                                <th style={{ padding: "12px" }}>
                                    Countries Spoken
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {languages.map((lang, index) => (
                                <tr key={index}>
                                    <td
                                        style={{
                                            padding: "12px",
                                            borderBottom:
                                                "1px solid #ddd",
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
                                        {lang.language}
                                    </td>

                                    <td
                                        style={{
                                            padding: "12px",
                                            borderBottom:
                                                "1px solid #ddd",
                                        }}
                                    >
                                        {lang.countrycount}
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

export default TopLanguages;