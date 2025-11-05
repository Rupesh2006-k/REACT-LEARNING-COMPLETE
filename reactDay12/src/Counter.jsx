import React, { useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false); // start with Light

  function toggleTheme() {
    setIsDark(!isDark);
  }

  return (
    <div>
    {/* condition ? true        :     false  */}
      <h1>{isDark ? "Dark Mode" : "Light Mode"}</h1>
      <button onClick={toggleTheme}>
        Change Theme
      </button>
    </div>
  );
}
