import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

function PlaceholderPage({ title }) {
  return <div>{title}</div>;
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        <Route path="/login" element={<PlaceholderPage title="Login Page" />} />

        <Route
          path="/dashboard"
          element={<PlaceholderPage title="Dashboard Page" />}
        />

        <Route path="/pos" element={<PlaceholderPage title="POS Page" />} />

        <Route path="*" element={<PlaceholderPage title="Page Not Found" />} />
      </Routes>
    </BrowserRouter>
  );
}
