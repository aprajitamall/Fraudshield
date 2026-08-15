import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Alerts from "./pages/Alerts";
import FraudNetworkPage from "./pages/FraudNetworkPage";
import AnalystReview from "./pages/AnalystReview";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import "./App.css";

function App() {
    return (
        <BrowserRouter>

            <div className="app">

                {/* Sidebar */}
                <Sidebar />

                {/* Main Application Area */}
                <div className="main-area">

                    {/* Top Navigation */}
                    <Topbar />

                    {/* Page Content */}
                    <main className="page-content">

                        <Routes>

                            {/* Dashboard */}
                            <Route
                                path="/"
                                element={<Dashboard />}
                            />

                            {/* Transactions */}
                            <Route
                                path="/transactions"
                                element={<Transactions />}
                            />

                            {/* Alerts */}
                            <Route
                                path="/alerts"
                                element={<Alerts />}
                            />

                            {/* Fraud Network */}
                            <Route
                                path="/fraud-network"
                                element={<FraudNetworkPage />}
                            />

                            {/* Analyst Review */}
                            <Route
                                path="/analyst-review"
                                element={<AnalystReview />}
                            />

                            {/* Unknown URL → Dashboard */}
                            <Route
                                path="*"
                                element={
                                    <Navigate
                                        to="/"
                                        replace
                                    />
                                }
                            />

                        </Routes>

                    </main>

                    {/* Footer */}
                    <footer className="footer">

                        <span>
                            © 2026 Team STAMPERS
                        </span>

                        <span>
                            FraudShield AI — Fraud Intelligence Platform
                        </span>

                    </footer>

                </div>

            </div>

        </BrowserRouter>
    );
}

export default App;
