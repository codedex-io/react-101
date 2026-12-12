// Our Universe 🌌
// Codédex

import React, { useState, useEffect } from "react";

export default function App() {
  const [apodData, setApodData] = useState(null);

  useEffect(function () {
    async function fetchAPOD() {
      const response = await fetch("https://science.nasa.gov/wp-json/wp/v2/apod-basic?per_page=1");
      const data = await response.json();
      setApodData(data[0]);
    }
    fetchAPOD();
  }, []);

  // Conditional rendering to avoid accessing properties of null
  return (
    <div style={{ maxHeight: "90vh", overflowY: "auto"}}>
      <h1>NASA Astronomy Picture of the Day (APOD)</h1>
      {apodData && <div>
        <h3>{apodData.title}</h3>
        <img src={apodData.hdurl} alt={apodData.title} style={{ maxWidth: "75%" }} />
      </div>}
    </div>
  );
};
