import { useContext, useState } from "react";

import { ThemeContext } from "../../context/ThemeContext";

export const Home = () => {
  const context = useContext(ThemeContext);
  const [theme, setTheme] = useState("dark");

  return (
    <div>
      <h1>Welcome - {theme}</h1>
      <p>This is the home page.</p>
      <button
        onClick={() => {
          setTheme("light");
        }}
      >
        Switch to light theme
      </button>
    </div>
  );
};