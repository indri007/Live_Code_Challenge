import "./styles.css";
import { useState, useEffect } from "react";
import axios from "axios";

export default function App() {
  const [counts, setCounts] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      const url =
        "https://www.random.org/strings/?num=10&len=32&upperalpha=on&unique=off&format=plain";
      try {
        // 1. Fetch result using axios
        const response = await axios.get(url);
        const textData = response.data;

        // 2. Convert fetch result to an array of string
        const stringArray = textData.trim().split("\n");

        // 3. Count the total letters for each alphabet
        const letterCounts = {};
        const allChars = stringArray.join("");

        for (const char of allChars) {
          letterCounts[char] = (letterCounts[char] || 0) + 1;
        }

        setCounts(letterCounts);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  // Sort keys alphabetically for the result list
  const sortedLetters = Object.keys(counts).sort();

  return (
    <div className="App">
      <h1>Hello Purwadhika Student !</h1>
      <ol style={{ textAlign: "left" }}>
        <li>Fetch a random strings from API</li>
        <li>
          Convert fetch result to an array of string (ex : [“abs”, “def”])
        </li>
        <li>
          Count the total letters for each alphabet (ex : A → 10, B → 15, …)
        </li>
        <li>Print the result</li>
        <li>[BONUS] Change color to red for every even row</li>
      </ol>

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <strong>Result:</strong>
        <div style={{ marginTop: "10px", fontFamily: "monospace" }}>
          {sortedLetters.length > 0
            ? sortedLetters.map((letter, index) => (
                <div
                  key={letter}
                  // BONUS: Change color to red for every even row (index 1, 3, 5...)
                  style={{ color: (index + 1) % 2 === 0 ? "red" : "black" }}
                >
                  {letter} → {counts[letter]}
                </div>
              ))
            : "Loading..."}
        </div>
      </div>
    </div>
  );
}
