import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "@/features/auth/Login";
import Register from "@/features/auth/Register";
import Dashboard from "@/pages/Dashboard";

// Feature Pages
import ProductsPage from "@/features/products/ProductsPage";
import CategoriesPage from "@/features/products/CategoriesPage";

import RawMaterialsPage from "@/features/rawMaterials/RawMaterialsPage";
import VendorsPage from "@/features/rawMaterials/Vendors";

import OrdersPage from "@/features/orders/OrdersPage";
import PendingOrdersPage from "@/features/orders/PendingOrders";

import InventoryPage from "@/features/inventory/InventoryPage";

import SuppliersPage from "@/features/suppliers/SuppliersPage";
import ReportsPage from "@/features/reports/ReportsPage";
import BOMPage from "@/features/production/BOMPage";
import MRPPage from "@/features/production/MRPPage";
import StockMovementPage from "@/features/inventory/StockMovementPage";
import ReplenishmentPage from "@/features/inventory/ReplenishmentPage";

import ProtectedRoute from "@/shared/ProtectedRoute";
import DashboardLayout from "@/components/layout/DashboardLayout";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard Layout Base Routes */}
        <Route path="/" element={<ProtectedRoute><DashboardLayout><Dashboard /></DashboardLayout></ProtectedRoute>} />

        {/* Products Module */}
        <Route path="/products" element={<ProtectedRoute><DashboardLayout><ProductsPage /></DashboardLayout></ProtectedRoute>} />
        <Route path="/products/categories" element={<ProtectedRoute><DashboardLayout><CategoriesPage /></DashboardLayout></ProtectedRoute>} />

        {/* Raw Materials Module */}
        <Route path="/raw-materials" element={<ProtectedRoute><DashboardLayout><RawMaterialsPage /></DashboardLayout></ProtectedRoute>} />
        <Route path="/raw-materials/vendors" element={<ProtectedRoute><DashboardLayout><VendorsPage /></DashboardLayout></ProtectedRoute>} />

        {/* Orders Module */}
        <Route path="/orders" element={<ProtectedRoute><DashboardLayout><OrdersPage /></DashboardLayout></ProtectedRoute>} />
        <Route path="/orders/pending" element={<ProtectedRoute><DashboardLayout><PendingOrdersPage /></DashboardLayout></ProtectedRoute>} />

        {/* Inventory Module */}
        <Route path="/inventory" element={<ProtectedRoute><DashboardLayout><InventoryPage /></DashboardLayout></ProtectedRoute>} />
        <Route path="/inventory/movements" element={<ProtectedRoute><DashboardLayout><StockMovementPage /></DashboardLayout></ProtectedRoute>} />
        <Route path="/inventory/replenishment" element={<ProtectedRoute><DashboardLayout><ReplenishmentPage /></DashboardLayout></ProtectedRoute>} />

        {/* Suppliers Module */}
        <Route path="/suppliers" element={<ProtectedRoute><DashboardLayout><SuppliersPage /></DashboardLayout></ProtectedRoute>} />

        {/* Reports Module */}
        <Route path="/reports" element={<ProtectedRoute><DashboardLayout><ReportsPage /></DashboardLayout></ProtectedRoute>} />

        {/* Production Module */}
        <Route path="/production/bom" element={<ProtectedRoute><DashboardLayout><BOMPage /></DashboardLayout></ProtectedRoute>} />
        <Route path="/production/mrp" element={<ProtectedRoute><DashboardLayout><MRPPage /></DashboardLayout></ProtectedRoute>} />

        {/* Catch All */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}