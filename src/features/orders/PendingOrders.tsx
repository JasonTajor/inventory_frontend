import { useState, useEffect } from "react";
import { toast, Toaster } from "sonner";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Eye, Edit2, LayoutGrid, List, Clock, Package, Truck, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { STAGE_TO_STATUS } from "@/data/mockOrders";
import type { Order, OrderStage } from "@/data/mockOrders";
import { ordersApi } from "@/api/ordersApi";

const STAGES: { id: OrderStage; label: string; icon: any; color: string }[] = [
    { id: "New", label: "New Pending Orders", icon: Clock, color: "bg-yellow-100/10 text-yellow-200" },
    { id: "Preparing", label: "Preparing", icon: Package, color: "bg-blue-100/10 text-blue-200" },
    { id: "Packing", label: "Packing", icon: Package, color: "bg-purple-100/10 text-purple-200" },
    { id: "On Hold", label: "On Hold", icon: Clock, color: "bg-orange-100/10 text-orange-200" },
    { id: "For Delivery", label: "For Delivery", icon: Truck, color: "bg-green-100/10 text-green-200" },
];

const STATUS_TO_STAGE: Record<string, OrderStage> = {
    "Pending": "New",
    "Preparing": "Preparing",
    "Packing": "Packing",
    "On Hold": "On Hold",
    "For Delivery": "For Delivery",
    "Delivered": "Delivered",
    "Ready": "Packing" // Map 'Ready' to Packing as a fallback
};

export default function PendingOrders() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const [viewMode, setViewMode] = useState<"list" | "kanban">("kanban");
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    // Modal State
    const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

    const fetchOrders = async () => {
        setIsLoading(true);
        try {
            const data = await ordersApi.getAllOrders();
            // Transform backend orders to frontend Order format
            const transformedOrders: Order[] = data
                .filter(o => o.status !== "Delivered" && o.status !== "Cancelled")
                .map(o => ({
                    orderId: o._id.substring(o._id.length - 6).toUpperCase(),
                    customer: o.customerName,
                    product: o.items.map(i => i.product?.name || "Unknown").join(", "),
                    quantity: o.items.reduce((acc, i) => acc + i.quantity, 0),
                    total: o.totalAmount,
                    status: o.status,
                    stage: STATUS_TO_STAGE[o.status] || "New",
                    date: new Date(o.createdAt).toLocaleDateString(),
                    originalId: o._id, // Keep original ID for API calls
                    fulfillmentStatus: o.fulfillmentStatus,
                    missingMaterials: o.missingMaterials
                }));
            setOrders(transformedOrders);
        } catch (error) {
            console.error("Failed to fetch orders:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const filteredData = orders.filter(item => {
        const query = searchQuery.toLowerCase();
        const matchesSearch = item.customer.toLowerCase().includes(query) ||
            item.orderId.toLowerCase().includes(query) ||
            item.product.toLowerCase().includes(query) ||
            item.status.toLowerCase().includes(query) ||
            item.date.toLowerCase().includes(query);

        const matchesStatus = statusFilter === "All" || item.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const kanbanData = orders.filter(item => {
        const query = searchQuery.toLowerCase();
        return item.customer.toLowerCase().includes(query) ||
            item.orderId.toLowerCase().includes(query) ||
            item.product.toLowerCase().includes(query);
    });

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    const handleDragStart = (e: React.DragEvent, originalId: string) => {
        e.dataTransfer.setData("text/plain", originalId);
        e.dataTransfer.effectAllowed = "move";
    };

    const handleDrop = async (e: React.DragEvent, targetStage: OrderStage) => {
        e.preventDefault();
        const originalId = e.dataTransfer.getData("text/plain");
        if (!originalId) return;

        const order = orders.find(o => o.originalId === originalId);
        if (!order) return;

        const newStatus = STAGE_TO_STATUS[targetStage];
        // Optimistic update
        const previousOrders = [...orders];
        setOrders(prev => prev.map(o =>
            o.originalId === originalId ? { ...o, stage: targetStage, status: newStatus } : o
        ));

        try {
            await ordersApi.updateOrderStatus(originalId, newStatus);
            toast.success(`Order moved to ${targetStage}`);
        } catch (error: any) {
            const message = error.response?.data?.message || "Failed to update order status";
            toast.error(message);
            console.error("Failed to update order status:", error);
            setOrders(previousOrders); // Rollback on failure
        }
    };

    const handleDelivered = async (orderId: string) => {
        const order = orders.find(o => o.orderId === orderId);
        if (!order || !order.originalId) return;

        const previousOrders = [...orders];
        setOrders(prev => prev.filter(o => o.orderId !== orderId));

        try {
            await ordersApi.updateOrderStatus(order.originalId, "Delivered");
        } catch (error) {
            console.error("Failed to mark order as delivered:", error);
            setOrders(previousOrders); // Rollback on failure
        }
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    const openStatusModal = (order: Order) => {
        setSelectedOrder(order);
        setIsStatusModalOpen(true);
    };

    return (
        <div className="p-4 w-full">
            <div className="pb-4 mb-4 border-b border-dashed">
                <div className="flex flex-row justify-between w-full items-end" >
                    <div>
                        <h1 className="text-3xl font-semibold mb-2 pt-2 text-foreground">Pending Orders</h1>
                        <p className="text-sm text-muted-foreground italic">Manage and update orders through the production pipeline</p>
                    </div>
                    <div className="flex border rounded-lg p-1 bg-muted/20 shadow-sm transition-all duration-200">
                        <Button
                            variant={viewMode === "list" ? "secondary" : "ghost"}
                            size="sm"
                            className={`flex gap-2 rounded-md ${viewMode === 'list' ? 'bg-background shadow-sm' : ''}`}
                            onClick={() => setViewMode("list")}
                        >
                            <List className="h-4 w-4 text-primary" />
                            <span className="font-medium">List</span>
                        </Button>
                        <Button
                            variant={viewMode === "kanban" ? "secondary" : "ghost"}
                            size="sm"
                            className={`flex gap-2 rounded-md ${viewMode === 'kanban' ? 'bg-background shadow-sm' : ''}`}
                            onClick={() => setViewMode("kanban")}
                        >
                            <LayoutGrid className="h-4 w-4 text-primary" />
                            <span className="font-medium">Kanban</span>
                        </Button>
                    </div>
                </div>
            </div>

            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center w-full justify-between gap-4">
                    <Input
                        placeholder="Search active orders..."
                        value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="w-full max-w-sm border-primary/20 focus:border-primary transition-all duration-200"
                    />
                    <div className="flex items-center gap-3">
                        <Select value={statusFilter} onValueChange={(val) => {
                            setStatusFilter(val);
                            setCurrentPage(1);
                        }}>
                            <SelectTrigger className="w-[180px] border-primary/20">
                                <SelectValue placeholder="Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="All">All Active Statuses</SelectItem>
                                <SelectItem value="Pending">Pending</SelectItem>
                                <SelectItem value="Preparing">Preparing</SelectItem>
                                <SelectItem value="Packing">Packing</SelectItem>
                                <SelectItem value="On Hold">On Hold</SelectItem>
                                <SelectItem value="For Delivery">For Delivery</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </div>

            {isLoading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                    <div className="h-12 w-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                    <p className="font-medium animate-pulse text-primary">Syncing with database...</p>
                </div>
            ) : viewMode === "list" ? (
                <>
                    <div className="rounded-xl border shadow-sm overflow-hidden bg-background">
                        <Table>
                            <TableHeader className="bg-muted/30">
                                <TableRow>
                                    <TableHead className="w-12 px-4"><Checkbox /></TableHead>
                                    <TableHead className="font-semibold text-primary">Order ID</TableHead>
                                    <TableHead className="font-semibold text-primary">Customer</TableHead>
                                    <TableHead className="font-semibold text-primary">Product</TableHead>
                                    <TableHead className="font-semibold text-primary">Quantity</TableHead>
                                    <TableHead className="font-semibold text-primary text-right">Total Price</TableHead>
                                    <TableHead className="font-semibold text-primary text-center">Stage</TableHead>
                                    <TableHead className="font-semibold text-primary">Date</TableHead>
                                    <TableHead className="w-24 text-center font-semibold text-primary">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {paginatedData.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={9} className="text-center py-12 text-muted-foreground animate-pulse">
                                            No pending orders found matching your criteria.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    paginatedData.map((item) => (
                                        <TableRow key={item.orderId} className="hover:bg-muted/10 transition-colors duration-150">
                                            <TableCell className="px-4"><Checkbox /></TableCell>
                                            <TableCell className="font-bold text-primary">{item.orderId}</TableCell>
                                            <TableCell className="font-medium">{item.customer}</TableCell>
                                            <TableCell>
                                                <Badge variant="outline" className="font-normal py-2 px-4 border-primary/10">
                                                    {item.product}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-center">{item.quantity}</TableCell>
                                            <TableCell className="text-right font-semibold">₱{item.total.toFixed(2)}</TableCell>
                                            <TableCell className="text-center">
                                                <Badge variant="secondary" className={`${STAGES.find(s => s.id === item.stage)?.color} px-3 py-1 w-[100px] rounded-sm text-[12px] font-semibold uppercase tracking-wider`}>
                                                    {item.stage}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-muted-foreground text-xs">{item.date}</TableCell>
                                            <TableCell className="text-center">
                                                <div className="flex items-center justify-center gap-1">
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                                                <MoreHorizontal className="h-4 w-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end" className="w-[200px]">
                                                            <DropdownMenuLabel>Stage Actions</DropdownMenuLabel>
                                                            <DropdownMenuSeparator />
                                                            {STAGES.map(s => (
                                                                <DropdownMenuItem
                                                                    key={s.id}
                                                                    disabled={item.stage === s.id}
                                                                    onClick={async () => {
                                                                        const newStatus = STAGE_TO_STATUS[s.id];
                                                                        if (item.originalId) {
                                                                            const previousOrders = [...orders];
                                                                            setOrders(prev => prev.map(o => o.orderId === item.orderId ? { ...o, stage: s.id, status: newStatus } : o));
                                                                            try {
                                                                                await ordersApi.updateOrderStatus(item.originalId, newStatus);
                                                                            } catch (error) {
                                                                                console.error("Failed to update status from table:", error);
                                                                                setOrders(previousOrders);
                                                                            }
                                                                        }
                                                                    }}
                                                                >
                                                                    <s.icon className="mr-2 h-4 w-4 opacity-70" />
                                                                    Move to {s.label}
                                                                </DropdownMenuItem>
                                                            ))}
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem onClick={() => openStatusModal(item)}>
                                                                <Edit2 className="mr-2 h-4 w-4" /> Edit Status
                                                            </DropdownMenuItem>
                                                            {item.stage === "For Delivery" && (
                                                                <DropdownMenuItem
                                                                    className="text-green-600 focus:text-green-600 focus:bg-green-50"
                                                                    onClick={() => handleDelivered(item.orderId)}
                                                                >
                                                                    <CheckCircle2 className="mr-2 h-4 w-4" /> Mark Delivered
                                                                </DropdownMenuItem>
                                                            )}
                                                            <DropdownMenuItem>
                                                                <Eye className="mr-2 h-4 w-4" /> View Details
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </div>

                    {totalPages > 1 && (
                        <div className="mt-4">
                            <Pagination>
                                <PaginationContent>
                                    <PaginationItem>
                                        <PaginationPrevious
                                            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                            className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                                        />
                                    </PaginationItem>
                                    {[...Array(totalPages)].map((_, i) => (
                                        <PaginationItem key={i}>
                                            <PaginationLink
                                                onClick={() => setCurrentPage(i + 1)}
                                                isActive={currentPage === i + 1}
                                                className="cursor-pointer"
                                            >
                                                {i + 1}
                                            </PaginationLink>
                                        </PaginationItem>
                                    ))}
                                    <PaginationItem>
                                        <PaginationNext
                                            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                            className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                                        />
                                    </PaginationItem>
                                </PaginationContent>
                            </Pagination>
                        </div>
                    )}
                </>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 min-h-[500px]">
                    {STAGES.map((stage) => (
                        <div
                            key={stage.id}
                            className="flex flex-col bg-muted/20 rounded-xl border border-dashed border-primary/20 p-4 transition-all duration-300 hover:bg-muted/30"
                            onDragOver={handleDragOver}
                            onDrop={(e) => handleDrop(e, stage.id)}
                        >
                            <div className="flex items-center justify-between mb-4 px-1">
                                <div className="flex items-center gap-2">
                                    <stage.icon className="h-5 w-5 text-primary opacity-80" />
                                    <h3 className="font-bold text-sm tracking-tight text-foreground/90 uppercase">{stage.label}</h3>
                                </div>
                                <Badge variant="secondary" className="bg-primary/5 text-primary font-bold px-2.5 py-0.5 rounded-full border-primary/10">
                                    {filteredData.filter(o => o.stage === stage.id).length}
                                </Badge>
                            </div>

                            <div className="space-y-3 flex-1">
                                {kanbanData
                                    .filter((order) => order.stage === stage.id)
                                    .map((order) => (
                                        <Card
                                            key={order.originalId || order.orderId}
                                            draggable
                                            onDragStart={(e) => order.originalId && handleDragStart(e, order.originalId)}
                                            className="cursor-move border-primary/5 shadow-premium hover:shadow-glow hover:-translate-y-1 transition-all duration-300 group bg-card"
                                        >
                                            <CardHeader className="p-4 flex flex-row items-start justify-between space-y-0 relative overflow-hidden">
                                                <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 rounded-bl-full -mr-8 -mt-8 transition-all duration-500 group-hover:bg-primary/10" />
                                                <div className="space-y-1.5 z-10 w-full">
                                                    <div className="flex justify-between w-full items-center">
                                                        <span className="text-[10px] uppercase font-black tracking-widest text-primary/60">{order.orderId}</span>
                                                        <span className="text-[10px] text-muted-foreground/60 font-medium">{order.date}</span>
                                                    </div>
                                                    <CardTitle className="text-base font-extrabold group-hover:text-primary transition-colors pr-4">{order.customer}</CardTitle>
                                                </div>
                                            </CardHeader>
                                            <CardContent className="p-4 pt-0 space-y-3">
                                                <div className="flex items-center gap-2 bg-muted/30 p-2 rounded-lg border border-primary/5 transition-colors group-hover:bg-muted/50">
                                                    <div className="h-8 w-8 bg-primary/10 rounded-md flex items-center justify-center text-primary font-bold text-xs ring-4 ring-primary/5 group-hover:scale-110 transition-transform">
                                                        {order.quantity}
                                                    </div>
                                                    <span className="text-sm font-semibold truncate leading-tight">{order.product}</span>
                                                </div>
                                                <div className="flex justify-between items-center bg-primary/5 p-2 rounded-lg border border-primary/10">
                                                    <span className="text-xs font-bold text-muted-foreground/80 uppercase tracking-tighter">TOTAL</span>
                                                    <span className="text-sm font-black text-primary">₱{order.total.toFixed(2)}</span>
                                                </div>

                                                {/* Fulfillment Alert */}
                                                {order.fulfillmentStatus && (
                                                    <div className={`p-2 rounded-lg border flex flex-col gap-1 ${order.fulfillmentStatus === "In Stock"
                                                        ? "bg-green-500/5 border-green-500/10"
                                                        : order.fulfillmentStatus === "Can Manufacture"
                                                            ? "bg-blue-500/5 border-blue-500/10"
                                                            : "bg-red-500/5 border-red-500/10"
                                                        }`}>
                                                        <div className="flex justify-between items-center">
                                                            <span className="text-[10px] font-black uppercase tracking-tighter opacity-60">Fulfillment</span>
                                                            <Badge variant="outline" className={`text-[9px] uppercase font-black px-1.5 h-4 border-none ${order.fulfillmentStatus === "In Stock"
                                                                ? "text-green-500"
                                                                : order.fulfillmentStatus === "Can Manufacture"
                                                                    ? "text-blue-500"
                                                                    : "text-red-500"
                                                                }`}>
                                                                {order.fulfillmentStatus}
                                                            </Badge>
                                                        </div>
                                                        {order.fulfillmentStatus === "Insufficient Materials" && order.missingMaterials && order.missingMaterials.length > 0 && (
                                                            <p className="text-[9px] text-red-500/80 font-medium italic">
                                                                Missing: {order.missingMaterials.join(", ")}
                                                            </p>
                                                        )}
                                                    </div>
                                                )}
                                                <div className="pt-2 flex justify-between items-center border-t border-primary/5 group-hover:border-primary/20 transition-all duration-300">
                                                    <Badge variant="secondary" className={`${STAGES.find(s => s.id === order.stage)?.color} px-3 py-1 w-[100px] rounded-sm text-[12px] font-semibold uppercase tracking-wider`}>
                                                        {order.stage}
                                                    </Badge>
                                                    <div className="flex gap-1">
                                                        {order.stage === "For Delivery" && (
                                                            <Button
                                                                variant="outline"
                                                                size="sm"
                                                                className="h-7 px-2 text-[10px] font-black uppercase tracking-tighter bg-green-500/10 text-green-500 border-green-500/20 hover:bg-green-500 hover:text-white transition-all transform hover:scale-105"
                                                                onClick={() => handleDelivered(order.orderId)}
                                                            >
                                                                Delivered
                                                            </Button>
                                                        )}
                                                        <Button variant="ghost" size="icon" className="h-7 w-7 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-primary hover:text-primary-foreground" onClick={() => openStatusModal(order)}>
                                                            <CheckCircle2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Update Status Modal */}
            <Dialog open={isStatusModalOpen} onOpenChange={setIsStatusModalOpen}>
                <DialogContent className="sm:max-w-md border-primary/10 shadow-glow overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-16 -mt-16 pointer-events-none" />
                    <DialogHeader className="relative z-10 pb-4 border-b border-primary/5">
                        <DialogTitle className="text-2xl font-black tracking-tight text-primary">Update Pipeline Stage</DialogTitle>
                    </DialogHeader>
                    {selectedOrder && (
                        <div className="space-y-6 py-6 relative z-10">
                            <div className="p-5 bg-muted/40 rounded-xl space-y-4 text-sm border border-primary/10 shadow-inner">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <p className="text-[10px] uppercase font-black text-muted-foreground tracking-widest">Order ID</p>
                                        <p className="font-bold text-primary">{selectedOrder.orderId}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] uppercase font-black text-muted-foreground tracking-widest">Customer</p>
                                        <p className="font-bold">{selectedOrder.customer}</p>
                                    </div>
                                </div>
                                <div className="space-y-1 pt-2 border-t border-primary/5">
                                    <p className="text-[10px] uppercase font-black text-muted-foreground tracking-widest">Product Details</p>
                                    <p className="font-medium">{selectedOrder.product} <span className="text-primary font-black ml-1">× {selectedOrder.quantity}</span></p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <Label htmlFor="newStage" className="text-xs font-black uppercase text-foreground/70 tracking-tighter">Current Stage</Label>
                                <Select
                                    value={selectedOrder.stage}
                                    onValueChange={async (val: OrderStage) => {
                                        const newStatus = STAGE_TO_STATUS[val];
                                        if (selectedOrder.originalId) {
                                            const previousOrders = [...orders];
                                            const previousSelected = { ...selectedOrder };

                                            // Optimistic update
                                            setOrders(prev => prev.map(o => o.orderId === selectedOrder.orderId ? { ...o, stage: val, status: newStatus } : o));
                                            setSelectedOrder(prev => prev ? { ...prev, stage: val, status: newStatus } : null);

                                            try {
                                                await ordersApi.updateOrderStatus(selectedOrder.originalId, newStatus);
                                                toast.success(`Order moved to ${val}`);
                                                fetchOrders(); // Refresh to ensure data consistency
                                            } catch (error: any) {
                                                const message = error.response?.data?.message || "Failed to update status";
                                                toast.error(message);
                                                console.error("Failed to update status in modal:", error);
                                                setOrders(previousOrders);
                                                setSelectedOrder(previousSelected);
                                            }
                                        }
                                    }}
                                >
                                    <SelectTrigger id="newStage" className="h-12 border-primary/20 shadow-sm focus:ring-primary/20 bg-background/50 backdrop-blur-sm transition-all text-base font-bold">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="border-primary/10 shadow-premium">
                                        {STAGES.map(s => (
                                            <SelectItem key={s.id} value={s.id} className="font-bold py-3 focus:bg-primary/10 focus:text-primary transition-colors cursor-pointer">
                                                <div className="flex items-center gap-2">
                                                    <s.icon className="h-4 w-4 opacity-70" />
                                                    {s.label}
                                                </div>
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    )}
                    <div className="flex justify-end gap-3 pt-6 border-t border-primary/5">
                        <Button variant="ghost" className="font-bold uppercase tracking-widest text-xs hover:bg-muted transition-all" onClick={() => setIsStatusModalOpen(false)}>Close</Button>
                        <Button className="bg-primary hover:bg-primary-dark shadow-glow px-8 font-black uppercase tracking-widest text-xs transition-all active:scale-95" onClick={() => setIsStatusModalOpen(false)}>Done</Button>
                    </div>
                </DialogContent>
            </Dialog>

            <style>{`
                .shadow-premium {
                    box-shadow: 0 4px 20px -5px rgba(0, 0, 0, 0.05), 0 2px 10px -5px rgba(0, 0, 0, 0.02);
                }
                .shadow-glow {
                    box-shadow: 0 0 20px -5px rgba(var(--primary-rgb), 0.15);
                }
            `}</style>
            <Toaster position="top-right" richColors />
        </div>
    );
}
