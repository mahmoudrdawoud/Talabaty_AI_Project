// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import OrderForm from "./pages/OrderForm";
import KitchenDashboard from "./pages/KitchenDashboard";

import CashierDashboard from "./pages/CashierDashboard";
import LoginPage from "./pages/LoginPage";
import WaiterDashboard from "./pages/WaiterDashboard";
import { UserProvider } from "./context/UserContext";
import PrivateRoute from "./components/PrivateRoute"; // أنشأناها لحماية الصفحات

export default function App() {
  return (
    <Router>
      <UserProvider>
        <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/order" element={<OrderForm />} />

            {/* حماية صفحات اللوحات */}
            <Route
              path="/cashier-dashboard"
              element={
                <PrivateRoute role="cashier">
                  <CashierDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/kitchen-dashboard"
              element={
                <PrivateRoute role="kitchen">
                  <KitchenDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/waiter-dashboard"
              element={
                <PrivateRoute role="waiter">
                  <WaiterDashboard />
                </PrivateRoute>
              }
            />
          </Routes>
          <Footer />
        </div>
      </UserProvider>
    </Router>
  );
}
