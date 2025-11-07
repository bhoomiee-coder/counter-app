import { useState } from "react";
import "./App.css";
import react from "react";


function App() {
  const [count, setCount] = useState(0);
  const [isDark, setIsDark] = useState(false);

  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count - 1);
  const reset = () => setCount(0);
  const toggleTheme = () => setIsDark(!isDark);

  const themeStyle = {
    backgroundColor: isDark ? "black" : "white",
    color: isDark ? "white" : "black",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    transition: "0.3s",
    width: "100vw",
  };

  return (
    <div style={themeStyle}>
      <h1>HI BHOOMIKA..!</h1>
      <h3> React Counter App </h3>
      
      <p>You clicked {count} times</p>

      <div>
        <button
          onClick={increase}
          style={{
            padding: "10px 20px",
            fontSize: "18px",
            borderRadius: "10px",
            backgroundColor: "purple",
            color: "white",
            border: "none",
            cursor: "pointer",
            margin: "5px",
          }}
        >
          ➕ Increase
        </button>

        <button
          onClick={decrease}
          style={{
            padding: "10px 20px",
            fontSize: "18px",
            borderRadius: "10px",
            backgroundColor: "crimson",
            color: "white",
            border: "none",
            cursor: "pointer",
            margin: "5px",
          }}
        >
          ➖ Decrease
        </button>

        <button
          onClick={reset}
          style={{
            padding: "10px 20px",
            fontSize: "18px",
            borderRadius: "10px",
            backgroundColor: "gray",
            color: "white",
            border: "none",
            cursor: "pointer",
            margin: "5px",
          }}
        >
          🔁 Reset
        </button>
      </div>

      <br />

      <button
        onClick={toggleTheme}
        style={{
          padding: "10px 20px",
          fontSize: "18px",
          borderRadius: "10px",
          backgroundColor: isDark ? "yellow" : "black",
          color: isDark ? "black" : "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        {isDark ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>
    </div>
  );
}

export default App;
