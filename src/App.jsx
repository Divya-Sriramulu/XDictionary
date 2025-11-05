import React, { useState } from "react";

function App() {
  const [dictionary] = useState([
    { word: "React", meaning: "A JavaScript library for building user interfaces." },
    { word: "Component", meaning: "A reusable building block in React." },
    { word: "State", meaning: "An object that stores data for a component." }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [result, setResult] = useState("");

  const handleSearch = () => {
    let found = false;

    for (let i = 0; i < dictionary.length; i++) {
      if (dictionary[i].word.toLowerCase() === searchTerm.toLowerCase()) {
        setResult(
          <>
            <h3>Definition:</h3>
            <p>{dictionary[i].meaning}</p>
          </>
        );
        found = true;
        break;
      }
    }

    if (!found) {
      setResult("Word not found in the dictionary.");
    }
  };

  return (
    <div>
      <h1>Dictionary App</h1>

      <input
        type="text"
        placeholder="Search for a word"
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <button onClick={handleSearch}>Search</button>

      <div>
        {result}
      </div>
    </div>
  );
}

export default App;