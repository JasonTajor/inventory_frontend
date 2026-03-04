import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "@/features/auth/Login";
import Register from "@/features/auth/Register";
import Dashboard from "@/pages/Dashboard";

import ProtectedRoute from "@/shared/ProtectedRoute";
import DashboardLayout from "@/components/layout/DashboardLayout";

export default function Router() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Protected Routes with Layout */}
                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <DashboardLayout>
                                <Dashboard />
                            </DashboardLayout>
                        </ProtectedRoute>
                    }
                />

                {/* Future Protected Pages Example */}
                {/* 
        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <Products />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        */}

                {/* Catch All */}
                <Route path="*" element={<Navigate to="/login" />} />
            </Routes>
        </BrowserRouter>
    );
}