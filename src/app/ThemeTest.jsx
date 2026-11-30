import useTheme from "../context/useTheme";

function ThemeTest() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        backgroundColor: theme === "light" ? "#F8F5EF" : "#141311",
        color: theme === "light" ? "#211D19" : "#F5F0E7",
      }}
    >
      <h1>Current Theme: {theme}</h1>

      <button
        onClick={toggleTheme}
        style={{
          marginTop: "20px",
          padding: "12px 24px",
          backgroundColor: "#B89455",
          color: "#FFFFFF",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Toggle Theme
      </button>
    </div>
  );
}

export default ThemeTest;
