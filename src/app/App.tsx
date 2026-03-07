import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar"; // <-- import SidebarProvider
import { ThemeProvider } from "@/components/theme-provider";
import AppSidebar from "@/components/layout/AppSidebar";
import Header from "@/components/layout/Header";

// Pages
import DashboardPage from "@/features/dashboard/DashboardPage";
import ProductsPage from "@/features/products/ProductsPage";
import RawMaterialsPage from "@/features/rawMaterials/RawMaterialsPage";
import Vendors from "@/features/rawMaterials/Vendors";
import OrdersPage from "@/features/orders/OrdersPage";
import InventoryPage from "@/features/inventory/InventoryPage";
import ReportsPage from "@/features/reports/ReportsPage";
import PendingOrders from "@/features/orders/PendingOrders";
import CategoriesPage from "@/features/products/CategoriesPage";
import BOMPage from "@/features/production/BOMPage";
import MRPPage from "@/features/production/MRPPage";
import StockMovementPage from "@/features/inventory/StockMovementPage";
import ReplenishmentPage from "@/features/inventory/ReplenishmentPage";


export default function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <BrowserRouter>
        {/* Wrap your layout in SidebarProvider */}
        <SidebarProvider>
          <div className="flex h-screen w-full">
            <AppSidebar />
            <div className="flex flex-col flex-1 overflow-hidden w-full relative">
              <Header />
              <main className="flex-1 overflow-y-auto p-6 bg-background">
                <Routes>
                  <Route path="/" element={<DashboardPage />} />
                  <Route path="/products" element={<ProductsPage />} />
                  <Route path="/products/categories" element={<CategoriesPage />} />
                  <Route path="/raw-materials" element={<RawMaterialsPage />} />
                  <Route path="/raw-materials/vendors" element={<Vendors />} />
                  <Route path="/orders" element={<OrdersPage />} />
                  <Route path="/orders/pending" element={<PendingOrders />} />
                  <Route path="/inventory" element={<InventoryPage />} />
                  <Route path="/reports" element={<ReportsPage />} />
                  <Route path="/production/bom" element={<BOMPage />} />
                  <Route path="/production/mrp" element={<MRPPage />} />
                  <Route path="/inventory/movements" element={<StockMovementPage />} />
                  <Route path="/inventory/replenishment" element={<ReplenishmentPage />} />
                </Routes>
              </main>
            </div>
          </div>
        </SidebarProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}