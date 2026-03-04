// src/features/inventory/InventoryPage.tsx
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

export default function InventoryPage() {
    const data = [
        { item: "Chocolate Muffin", type: "Product", quantity: 50, unit: "pcs", minStock: 20, status: "Safe" },
        { item: "Red Velvet Cupcake", type: "Product", quantity: 20, unit: "pcs", minStock: 15, status: "Low Stock" },
        { item: "Double Choco Muffin", type: "Product", quantity: 15, unit: "pcs", minStock: 15, status: "Low Stock" },
        { item: "All-Purpose Flour", type: "Raw Material", quantity: 100, unit: "kg", minStock: 20, status: "Safe" },
        { item: "Butter", type: "Raw Material", quantity: 20, unit: "kg", minStock: 10, status: "Safe" },
        { item: "Chocolate Muffin", type: "Product", quantity: 50, unit: "pcs", minStock: 20, status: "Safe" },
        { item: "Red Velvet Cupcake", type: "Product", quantity: 20, unit: "pcs", minStock: 15, status: "Low Stock" },
        { item: "Double Choco Muffin", type: "Product", quantity: 15, unit: "pcs", minStock: 15, status: "Low Stock" },
        { item: "All-Purpose Flour", type: "Raw Material", quantity: 100, unit: "kg", minStock: 20, status: "Safe" },
        { item: "Butter", type: "Raw Material", quantity: 20, unit: "kg", minStock: 10, status: "Safe" },
        { item: "Chocolate Muffin", type: "Product", quantity: 50, unit: "pcs", minStock: 20, status: "Safe" },
        { item: "Red Velvet Cupcake", type: "Product", quantity: 20, unit: "pcs", minStock: 15, status: "Low Stock" },
        { item: "Double Choco Muffin", type: "Product", quantity: 15, unit: "pcs", minStock: 15, status: "Low Stock" },
        { item: "All-Purpose Flour", type: "Raw Material", quantity: 100, unit: "kg", minStock: 20, status: "Safe" },
        { item: "Butter", type: "Raw Material", quantity: 20, unit: "kg", minStock: 10, status: "Safe" },
        { item: "Chocolate Muffin", type: "Product", quantity: 50, unit: "pcs", minStock: 20, status: "Safe" },
        { item: "Red Velvet Cupcake", type: "Product", quantity: 20, unit: "pcs", minStock: 15, status: "Low Stock" },
        { item: "Double Choco Muffin", type: "Product", quantity: 15, unit: "pcs", minStock: 15, status: "Low Stock" },
        { item: "All-Purpose Flour", type: "Raw Material", quantity: 100, unit: "kg", minStock: 20, status: "Safe" },
        { item: "Butter", type: "Raw Material", quantity: 20, unit: "kg", minStock: 10, status: "Safe" },
    ];

    const [searchQuery, setSearchQuery] = useState("");
    const [typeFilter, setTypeFilter] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const uniqueTypes = Array.from(new Set(data.map(item => item.type)));

    const filteredData = data.filter(item => {
        const query = searchQuery.toLowerCase();
        const matchesSearch = item.item.toLowerCase().includes(query) ||
            item.status.toLowerCase().includes(query);
        const matchesType = typeFilter === "All" || item.type === typeFilter;
        return matchesSearch && matchesType;
    });

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    return (
        <div className="p-4 w-full">
            <div className="pb-4 mb-4 border-b border-dashed" style={{ borderSpacing: '60px' }}>
                <div className="flex flex-row justify-between w-full" >
                    <div>
                        <p className="text-sm text-muted-foreground"><Date></Date></p>
                        <h1 className="text-3xl font-semibold mb-4 pt-2">Inventory</h1>
                        <p className="text-sm text-muted-foreground">Manage and track all inventory items</p>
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
                        placeholder="Search inventory..."
                        value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="w-64"
                    />
                    <div className=" flex items-center gap-2">
                        <Select value={typeFilter} onValueChange={(val) => {
                            setTypeFilter(val);
                            setCurrentPage(1);
                        }}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="All">All Types</SelectItem>
                                {uniqueTypes.map(type => (
                                    <SelectItem key={type} value={type}>{type}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Button
                            size={"sm"}
                        >Add Inventory</Button>

                    </div>

                </div>
            </div>

            <Table>
                <TableHeader>
                    <TableHead className="w-12">
                        <Checkbox />
                    </TableHead>
                    <TableHead>Item</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Unit</TableHead>
                    <TableHead>Min Stock</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-12"></TableHead>
                </TableHeader>
                <TableBody>
                    {paginatedData.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={8} className="text-center py-4 text-muted-foreground">
                                No inventory items found.
                            </TableCell>
                        </TableRow>
                    ) : (
                        paginatedData.map((item, idx) => (
                            <TableRow key={idx}>
                                <TableCell>
                                    <Checkbox />
                                </TableCell>
                                <TableCell>{item.item}</TableCell>
                                <TableCell>{item.type}</TableCell>
                                <TableCell>{item.quantity}</TableCell>
                                <TableCell>{item.unit}</TableCell>
                                <TableCell>{item.minStock}</TableCell>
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