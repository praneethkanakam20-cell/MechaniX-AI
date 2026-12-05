import React, { useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import SearchModal from "./components/SearchModal";
import LandingPage from "./pages/LandingPage";
import VehiclePage from "./pages/VehiclePage";
import DiagnosePage from "./pages/DiagnosePage";
import DigitalTwinPage from "./pages/DigitalTwinPage";
import HealthPage from "./pages/HealthPage";
import HistoryPage from "./pages/HistoryPage";

function AppContent() {
  const location = useLocation();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Show standard Navbar on all pages except the full-screen cinematic landing page
  const isLandingPage = location.pathname === "/";

  return (
    <div className="app-container">
      {!isLandingPage && (
        <Navbar onOpenSearch={() => setIsSearchOpen(true)} />
      )}

      <main className="main-content">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/vehicle" element={<VehiclePage />} />
          <Route path="/diagnose" element={<DiagnosePage />} />
          <Route path="/digital-twin" element={<DigitalTwinPage />} />
          <Route path="/health" element={<HealthPage />} />
          <Route path="/history" element={<HistoryPage />} />
        </Routes>
      </main>

      {/* Global Quick Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ThemeProvider>
  );
}
