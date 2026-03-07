// src/components/layout/AppSidebar.tsx
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarHeader,
    SidebarFooter,
    SidebarMenuSub,
    SidebarMenuSubItem,
    SidebarMenuSubButton,
} from "@/components/ui/sidebar";
import { Link, useLocation } from "react-router-dom";
import {
    LayoutDashboard,
    Package,
    Boxes,
    ShoppingCart,
    ClipboardList,
    ChevronRight,
} from "lucide-react";
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import logo from "../../assets/logo.jpg"

export default function AppSidebar() {
    const location = useLocation();

    return (
        <Sidebar className="w-55">
            <SidebarHeader className="h-16 border-b px-4 flex flex-row items-center justify-start gap-3">
                <div className="flex items-center justify-center">
                    <img src={logo} alt="Logo" className="h-7 w-7 object-fill  rounded-md" />                </div>
                <span className="font-bold text-sm tracking-tight ">Inventory Pro</span>
            </SidebarHeader>

            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu>

                            {/* Dashboard */}
                            <SidebarMenuItem>
                                <SidebarMenuButton
                                    asChild
                                    isActive={location.pathname === "/"}
                                >
                                    <Link to="/" className="flex items-center gap-2">
                                        <LayoutDashboard className="h-4 w-4" />
                                        <span>Dashboard</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>

                            {/* Products */}
                            <Collapsible defaultOpen={location.pathname.startsWith("/products")} className="group/collapsible">
                                <SidebarMenuItem>
                                    <CollapsibleTrigger asChild>
                                        <SidebarMenuButton isActive={location.pathname.startsWith("/products")}>
                                            <Package className="h-4 w-4" />
                                            <span>Products</span>
                                            <ChevronRight className="ml-auto h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-90" />
                                        </SidebarMenuButton>
                                    </CollapsibleTrigger>
                                    <CollapsibleContent>
                                        <SidebarMenuSub>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton asChild isActive={location.pathname === "/products"}>
                                                    <Link to="/products">All Products</Link>
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton asChild isActive={location.pathname === "/products/categories"}>
                                                    <Link to="/products/categories">Categories</Link>
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                        </SidebarMenuSub>
                                    </CollapsibleContent>
                                </SidebarMenuItem>
                            </Collapsible>

                            {/* Raw Materials */}
                            <Collapsible defaultOpen={location.pathname.startsWith("/raw-materials")} className="group/collapsible">
                                <SidebarMenuItem>
                                    <CollapsibleTrigger asChild>
                                        <SidebarMenuButton isActive={location.pathname.startsWith("/raw-materials")}>
                                            <Boxes className="h-4 w-4" />
                                            <span>Raw Materials</span>
                                            <ChevronRight className="ml-auto h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-90" />
                                        </SidebarMenuButton>
                                    </CollapsibleTrigger>
                                    <CollapsibleContent>
                                        <SidebarMenuSub>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton asChild isActive={location.pathname === "/raw-materials"}>
                                                    <Link to="/raw-materials">All Materials</Link>
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton asChild isActive={location.pathname === "/raw-materials/vendors"}>
                                                    <Link to="/raw-materials/vendors">Vendors</Link>
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                        </SidebarMenuSub>
                                    </CollapsibleContent>
                                </SidebarMenuItem>
                            </Collapsible>


                            {/* Production */}
                            <Collapsible defaultOpen={location.pathname.startsWith("/production")} className="group/collapsible">
                                <SidebarMenuItem>
                                    <CollapsibleTrigger asChild>
                                        <SidebarMenuButton isActive={location.pathname.startsWith("/production")}>
                                            <Package className="h-4 w-4" />
                                            <span>Production</span>
                                            <ChevronRight className="ml-auto h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-90" />
                                        </SidebarMenuButton>
                                    </CollapsibleTrigger>
                                    <CollapsibleContent>
                                        <SidebarMenuSub>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton asChild isActive={location.pathname === "/production/bom"}>
                                                    <Link to="/production/bom">BOM (Recipes)</Link>
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton asChild isActive={location.pathname === "/production/mrp"}>
                                                    <Link to="/production/mrp">MRP Planning</Link>
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                        </SidebarMenuSub>
                                    </CollapsibleContent>
                                </SidebarMenuItem>
                            </Collapsible>

                            {/* Orders */}
                            <Collapsible defaultOpen={location.pathname.startsWith("/orders")} className="group/collapsible">
                                <SidebarMenuItem>
                                    <CollapsibleTrigger asChild>
                                        <SidebarMenuButton isActive={location.pathname.startsWith("/orders")}>
                                            <ShoppingCart className="h-4 w-4" />
                                            <span>Orders</span>
                                            <ChevronRight className="ml-auto h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-90" />
                                        </SidebarMenuButton>
                                    </CollapsibleTrigger>
                                    <CollapsibleContent>
                                        <SidebarMenuSub>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton asChild isActive={location.pathname === "/orders"}>
                                                    <Link to="/orders">All Orders</Link>
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton asChild isActive={location.pathname === "/orders/pending"}>
                                                    <Link to="/orders/pending">Pending Orders</Link>
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                        </SidebarMenuSub>
                                    </CollapsibleContent>
                                </SidebarMenuItem>
                            </Collapsible>

                            {/* Inventory */}
                            <Collapsible defaultOpen={location.pathname.startsWith("/inventory")} className="group/collapsible">
                                <SidebarMenuItem>
                                    <CollapsibleTrigger asChild>
                                        <SidebarMenuButton isActive={location.pathname.startsWith("/inventory")}>
                                            <ClipboardList className="h-4 w-4" />
                                            <span>Inventory</span>
                                            <ChevronRight className="ml-auto h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-90" />
                                        </SidebarMenuButton>
                                    </CollapsibleTrigger>
                                    <CollapsibleContent>
                                        <SidebarMenuSub>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton asChild isActive={location.pathname === "/inventory"}>
                                                    <Link to="/inventory">Overview</Link>
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton asChild isActive={location.pathname === "/inventory/movements"}>
                                                    <Link to="/inventory/movements">Stock Movements</Link>
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton asChild isActive={location.pathname === "/inventory/replenishment"}>
                                                    <Link to="/inventory/replenishment">Replenishment</Link>
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                        </SidebarMenuSub>
                                    </CollapsibleContent>
                                </SidebarMenuItem>
                            </Collapsible>

                            {/* Reports */}
                            <Collapsible defaultOpen={location.pathname.startsWith("/reports")} className="group/collapsible">
                                <SidebarMenuItem>
                                    <CollapsibleTrigger asChild>
                                        <SidebarMenuButton isActive={location.pathname.startsWith("/reports")}>
                                            <ClipboardList className="h-4 w-4" />
                                            <span>Reports</span>
                                            <ChevronRight className="ml-auto h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-90" />
                                        </SidebarMenuButton>
                                    </CollapsibleTrigger>
                                    <CollapsibleContent>
                                        <SidebarMenuSub>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton asChild isActive={location.pathname === "/reports"}>
                                                    <Link to="/reports">All Reports</Link>
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                            <SidebarMenuSubItem>
                                                <SidebarMenuSubButton asChild isActive={location.pathname === "/reports/sales"}>
                                                    <Link to="/reports/sales">Sales Reports</Link>
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                        </SidebarMenuSub>
                                    </CollapsibleContent>
                                </SidebarMenuItem>
                            </Collapsible>

                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter className="border-t p-4">
                <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border shadow-sm">
                        <AvatarImage src="/placeholder-user.jpg" alt="User Avatar" />
                        <AvatarFallback className="bg-primary/10 text-primary font-medium">AD</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col overflow-hidden">
                        <span className="text-sm font-semibold truncate leading-none mb-1 text-foreground">Admin User</span>
                        <span className="text-xs text-muted-foreground truncate leading-none">Administrator</span>
                    </div>
                </div>
            </SidebarFooter>
        </Sidebar>
    );
}