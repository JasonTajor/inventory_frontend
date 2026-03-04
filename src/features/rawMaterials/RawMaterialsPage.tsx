// src/features/rawMaterials/RawMaterialsPage.tsx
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

export default function RawMaterialsPage() {
    const data = [
        { id: "RM001", name: "All-Purpose Flour", unit: "kg", stock: 100, supplier: "Baker's Supply Co." },
        { id: "RM002", name: "Sugar", unit: "kg", stock: 50, supplier: "Sweet Ingredients Ltd." },
        { id: "RM003", name: "Butter", unit: "kg", stock: 20, supplier: "DairyFarm Inc." },
        { id: "RM004", name: "Eggs", unit: "pcs", stock: 200, supplier: "Farm Fresh Eggs" },
        { id: "RM005", name: "Chocolate Chips", unit: "kg", stock: 30, supplier: "ChocoWorld" },
        { id: "RM001", name: "All-Purpose Flour", unit: "kg", stock: 100, supplier: "Baker's Supply Co." },
        { id: "RM002", name: "Sugar", unit: "kg", stock: 50, supplier: "Sweet Ingredients Ltd." },
        { id: "RM003", name: "Butter", unit: "kg", stock: 20, supplier: "DairyFarm Inc." },
        { id: "RM004", name: "Eggs", unit: "pcs", stock: 200, supplier: "Farm Fresh Eggs" },
        { id: "RM005", name: "Chocolate Chips", unit: "kg", stock: 30, supplier: "ChocoWorld" },
        { id: "RM006", name: "Baking Powder", unit: "kg", stock: 15, supplier: "Baker's Supply Co." },
        { id: "RM007", name: "Cocoa Powder", unit: "kg", stock: 25, supplier: "ChocoWorld" },
    ];

    const [searchQuery, setSearchQuery] = useState("");
    const [supplierFilter, setSupplierFilter] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const uniqueSuppliers = Array.from(new Set(data.map(item => item.supplier)));

    const filteredData = data.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.id.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesSupplier = supplierFilter === "All" || item.supplier === supplierFilter;
        return matchesSearch && matchesSupplier;
    });

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    return (
        <div className="p-4 w-full">
            <div className="pb-4 mb-4 border-b border-dashed" style={{ borderSpacing: '60px' }}>
                <div className="flex flex-row justify-between w-full" >
                    <div>
                        <p className="text-sm text-muted-foreground"><Date></Date></p>
                        <h1 className="text-3xl font-semibold mb-4 pt-2">Raw Materials</h1>
                        <p className="text-sm text-muted-foreground">Manage and track all raw materials</p>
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
                        placeholder="Search raw materials..."
                        value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="w-64"
                    />
                    <div className=" flex items-center gap-2">
                        <Select value={supplierFilter} onValueChange={(val) => {
                            setSupplierFilter(val);
                            setCurrentPage(1);
                        }}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Supplier" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="All">All Suppliers</SelectItem>
                                {uniqueSuppliers.map(supplier => (
                                    <SelectItem key={supplier} value={supplier}>{supplier}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Button
                            size={"sm"}
                        >Add Raw Material</Button>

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
                    <TableHead>Unit</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Supplier</TableHead>
                    <TableHead className="w-12"></TableHead>
                </TableHeader>
                <TableBody>
                    {paginatedData.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={7} className="text-center py-4 text-muted-foreground">
                                No raw materials found.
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
                                <TableCell>{item.unit}</TableCell>
                                <TableCell>{item.stock}</TableCell>
                                <TableCell>{item.supplier}</TableCell>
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