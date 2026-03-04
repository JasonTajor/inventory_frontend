// src/features/orders/OrdersPage.tsx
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
import { MoreHorizontal, Edit, Trash2, Eye } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";
import { useState } from "react";

export default function OrdersPage() {
    const data = [
        { orderId: "O001", customer: "Maria Santos", product: "Chocolate Muffin", quantity: 10, total: 25, status: "Delivered", date: "2026-03-01" },
        { orderId: "O002", customer: "Juan Dela Cruz", product: "Red Velvet Cupcake", quantity: 5, total: 17.5, status: "Pending", date: "2026-03-02" },
        { orderId: "O003", customer: "Ana Reyes", product: "Vanilla Cupcake", quantity: 12, total: 36, status: "Delivered", date: "2026-03-02" },
        { orderId: "O004", customer: "Pedro Lopez", product: "Blueberry Muffin", quantity: 8, total: 20, status: "Processing", date: "2026-03-03" },
        { orderId: "O001", customer: "Maria Santos", product: "Chocolate Muffin", quantity: 10, total: 25, status: "Delivered", date: "2026-03-01" },
        { orderId: "O002", customer: "Juan Dela Cruz", product: "Red Velvet Cupcake", quantity: 5, total: 17.5, status: "Pending", date: "2026-03-02" },
        { orderId: "O003", customer: "Ana Reyes", product: "Vanilla Cupcake", quantity: 12, total: 36, status: "Delivered", date: "2026-03-02" },
        { orderId: "O004", customer: "Pedro Lopez", product: "Blueberry Muffin", quantity: 8, total: 20, status: "Processing", date: "2026-03-03" },
        { orderId: "O001", customer: "Maria Santos", product: "Chocolate Muffin", quantity: 10, total: 25, status: "Delivered", date: "2026-03-01" },
        { orderId: "O002", customer: "Juan Dela Cruz", product: "Red Velvet Cupcake", quantity: 5, total: 17.5, status: "Pending", date: "2026-03-02" },
        { orderId: "O003", customer: "Ana Reyes", product: "Vanilla Cupcake", quantity: 12, total: 36, status: "Delivered", date: "2026-03-02" },
        { orderId: "O004", customer: "Pedro Lopez", product: "Blueberry Muffin", quantity: 8, total: 20, status: "Processing", date: "2026-03-03" },
        { orderId: "O001", customer: "Maria Santos", product: "Chocolate Muffin", quantity: 10, total: 25, status: "Delivered", date: "2026-03-01" },
        { orderId: "O002", customer: "Juan Dela Cruz", product: "Red Velvet Cupcake", quantity: 5, total: 17.5, status: "Pending", date: "2026-03-02" },
        {
            orderId: "O003",
            customer: "Ana Reyes", product: "Vanilla Cupcake", quantity: 12, total: 36, status: "Delivered", date: "2026-03-02"
        },
        { orderId: "O004", customer: "Pedro Lopez", product: "Blueberry Muffin", quantity: 8, total: 20, status: "Processing", date: "2026-03-03" },
    ];

    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const filteredData = data.filter(item => {
        const query = searchQuery.toLowerCase();
        const matchesSearch = item.customer.toLowerCase().includes(query) ||
            item.orderId.toLowerCase().includes(query) ||
            item.product.toLowerCase().includes(query);
        const matchesStatus = statusFilter === "All" || item.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    return (
        <div className="p-4 w-full">
            <div className="pb-4 mb-4 border-b border-dashed" style={{ borderSpacing: '60px' }}>
                <div className="flex flex-row justify-between w-full" >
                    <div>
                        <p className="text-sm text-muted-foreground"><Date></Date></p>
                        <h1 className="text-3xl font-semibold mb-4 pt-2">Orders</h1>
                        <p className="text-sm text-muted-foreground">Manage and track all customer orders</p>
                    </div>
                    <Button
                        variant={"outline"}
                        size={"sm"}
                    >Export As
                    </Button>
                </div>
            </div>

            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center w-full justify-between gap-2">
                    <Input
                        placeholder="Search orders..."
                        value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="w-64"
                    />
                    <div className=" flex items-center gap-2">
                        <Select value={statusFilter} onValueChange={(val) => {
                            setStatusFilter(val);
                            setCurrentPage(1);
                        }}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="All">All Statuses</SelectItem>
                                <SelectItem value="Pending">Pending</SelectItem>
                                <SelectItem value="Processing">Processing</SelectItem>
                                <SelectItem value="Delivered">Delivered</SelectItem>
                            </SelectContent>
                        </Select>
                        <Button
                            size={"sm"}
                        >Add Order</Button>

                    </div>

                </div>
            </div>

            <Table>
                <TableHeader>
                    <TableHead className="w-12">
                        <Checkbox />
                    </TableHead>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Total Price</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="w-12"></TableHead>
                </TableHeader>
                <TableBody>
                    {paginatedData.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={9} className="text-center py-4 text-muted-foreground">
                                No orders found.
                            </TableCell>
                        </TableRow>
                    ) : (
                        paginatedData.map((item, idx) => (
                            <TableRow key={idx}>
                                <TableCell>
                                    <Checkbox />
                                </TableCell>
                                <TableCell>{item.orderId}</TableCell>
                                <TableCell>{item.customer}</TableCell>
                                <TableCell>{item.product}</TableCell>
                                <TableCell>{item.quantity}</TableCell>
                                <TableCell>${item.total.toFixed(2)}</TableCell>
                                <TableCell>{item.status}</TableCell>
                                <TableCell>{item.date}</TableCell>
                                <TableCell>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" className="h-8 w-8 p-0">
                                                <span className="sr-only">Open menu</span>
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                            <DropdownMenuItem><Eye className="mr-2 h-4 w-4" /> View Details</DropdownMenuItem>
                                            <DropdownMenuItem><Edit className="mr-2 h-4 w-4" /> Edit</DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem className="text-red-600"><Trash2 className="mr-2 h-4 w-4" /> Delete</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>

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
        </div >
    );
}