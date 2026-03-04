// src/features/products/ProductsPage.tsx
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

export default function ProductsPage() {
    const data = [
        { id: "P001", name: "Chocolate Muffin", category: "Muffin", price: 2.5, stock: 50, status: "Available" },
        { id: "P002", name: "Blueberry Muffin", category: "Muffin", price: 2.5, stock: 35, status: "Available" },
        { id: "P003", name: "Vanilla Cupcake", category: "Cupcake", price: 3.0, stock: 40, status: "Available" },
        { id: "P004", name: "Red Velvet Cupcake", category: "Cupcake", price: 3.5, stock: 20, status: "Low Stock" },
        { id: "P005", name: "Double Choco Muffin", category: "Muffin", price: 3.0, stock: 15, status: "Low Stock" },
        { id: "P006", name: "Carrot Cake", category: "Cake", price: 15.0, stock: 5, status: "Low Stock" },
        { id: "P007", name: "Strawberry Tart", category: "Pastry", price: 4.5, stock: 25, status: "Available" },
        { id: "P008", name: "Croissant", category: "Pastry", price: 2.0, stock: 60, status: "Available" },
    ];

    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const filteredData = data.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.id.toLowerCase().includes(searchQuery.toLowerCase());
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
                        <h1 className="text-3xl font-semibold mb-4 pt-2">Products</h1>
                        <p className="text-sm text-muted-foreground">Manage and track all products</p>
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
                        placeholder="Search products..."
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
                                <SelectItem value="Available">Available</SelectItem>
                                <SelectItem value="Low Stock">Low Stock</SelectItem>
                            </SelectContent>
                        </Select>
                        <Button
                            size={"sm"}
                        >Add Product</Button>

                    </div>

                </div>
            </div>

            <Table>
                <TableHeader>
                    <TableHead className="w-12">
                        <Checkbox />
                    </TableHead>
                    <TableHead>ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-12"></TableHead>
                </TableHeader>
                <TableBody>
                    {paginatedData.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={8} className="text-center py-4 text-muted-foreground">
                                No products found.
                            </TableCell>
                        </TableRow>
                    ) : (
                        paginatedData.map((item) => (
                            <TableRow key={item.id}>
                                <TableCell>
                                    <Checkbox />
                                </TableCell>
                                <TableCell>{item.id}</TableCell>
                                <TableCell>{item.name}</TableCell>
                                <TableCell>{item.category}</TableCell>
                                <TableCell>${item.price.toFixed(2)}</TableCell>
                                <TableCell>{item.stock}</TableCell>
                                <TableCell>{item.status}</TableCell>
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