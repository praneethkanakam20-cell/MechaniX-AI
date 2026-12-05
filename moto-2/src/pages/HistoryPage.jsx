import React from "react";
import { History as HistoryIcon, Clock, ShieldCheck, DownloadCloud } from "lucide-react";
import HistoryList from "../components/HistoryList";
import "../styles/history.css";

export default function HistoryPage() {
  return (
    <div className="history-page-container">
      {/* Top Header */}
      <div className="history-page-header glass-panel">
        <div className="header-left">
          <div className="header-title-row">
            <HistoryIcon size={20} className="header-icon" />
            <h1 className="header-title">DIAGNOSTIC HISTORY</h1>
          </div>
          <p className="header-subtitle">
            AUDIT TRAIL // CHRONOLOGICAL LOGS & PREVENTATIVE MAINTENANCE
          </p>
        </div>

        <div className="header-right">
          <div className="header-stats-box">
            <span className="stats-label">TOTAL LOGGED RUNS</span>
            <span className="stats-val code-font">24 SESSIONS</span>
          </div>
          <div className="header-stats-box">
            <span className="stats-label">ACTIVE ALERTS</span>
            <span className="stats-val success code-font">0 ZERO</span>
          </div>
        </div>
      </div>

      {/* Main Interactive History List & Detail Viewer */}
      <HistoryList />
    </div>
  );
}
