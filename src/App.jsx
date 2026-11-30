import { useTheme } from "./context/ThemeContext";

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-white p-8 text-black dark:bg-gray-900 dark:text-white">
      <h1 className="mb-4 text-2xl font-bold">Current Theme: {theme}</h1>

      <button
        onClick={toggleTheme}
        className="rounded-lg bg-yellow-600 px-5 py-2 text-white"
      >
        Toggle Theme
      </button>
    </div>
  );
}

export default App;
