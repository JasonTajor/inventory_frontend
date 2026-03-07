// src/features/suppliers/SuppliersPage.tsx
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

export default function SuppliersPage() {
    const data = [
        { id: "S001", name: "Baker's Supply Co.", contact: "0912-345-6789", email: "info@bakersupply.com", location: "Manila" },
        { id: "S002", name: "Sweet Ingredients Ltd.", contact: "0912-555-1234", email: "sales@sweetingredients.com", location: "Quezon City" },
        { id: "S003", name: "DairyFarm Inc.", contact: "0912-888-4321", email: "dairy@farminc.com", location: "Cavite" },
        { id: "S004", name: "Farm Fresh Eggs", contact: "0912-111-2222", email: "eggs@farmfresh.com", location: "Laguna" },
        { id: "S005", name: "ChocoWorld", contact: "0912-999-8888", email: "orders@chocoworld.ph", location: "Makati" },
        { id: "S006", name: "Nutty Farms", contact: "0912-444-5555", email: "supply@nuttyfarms.com", location: "Batangas" },
        { id: "S007", name: "Global Packaging", contact: "0912-777-6666", email: "hello@globalpack.com", location: "Pasig" },
        { id: "S008", name: "Flour Mills Corp.", contact: "0912-234-5678", email: "sales@flourmills.ph", location: "Valenzuela" },
        { id: "S009", name: "Fresh Fruits Delivery", contact: "0912-876-5432", email: "fresh@fruitsdelivery.com", location: "Tagaytay" },
        { id: "S010", name: "Premium Spices", contact: "0912-321-0987", email: "contact@premiumspices.com", location: "Manila" },
    ];

    const [searchQuery, setSearchQuery] = useState("");
    const [locationFilter, setLocationFilter] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const uniqueLocations = Array.from(new Set(data.map(item => item.location)));

    const filteredData = data.filter(item => {
        const query = searchQuery.toLowerCase();
        const matchesSearch = item.name.toLowerCase().includes(query) ||
            item.id.toLowerCase().includes(query) ||
            item.contact.toLowerCase().includes(query) ||
            item.email.toLowerCase().includes(query) ||
            item.location.toLowerCase().includes(query);

        const matchesLocation = locationFilter === "All" || item.location === locationFilter;
        return matchesSearch && matchesLocation;
    });

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    return (
        <div className="p-4 w-full">
            <div className="pb-4 mb-4 border-b border-dashed" style={{ borderSpacing: '60px' }}>
                <div className="flex flex-row justify-between w-full" >
                    <div>
                        <p className="text-sm text-muted-foreground"><Date></Date></p>
                        <h1 className="text-3xl font-semibold mb-4 pt-2">Suppliers</h1>
                        <p className="text-sm text-muted-foreground">Manage and track all suppliers</p>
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
                        placeholder="Search suppliers..."
                        value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="w-64"
                    />
                    <div className=" flex items-center gap-2">
                        <Select value={locationFilter} onValueChange={(val) => {
                            setLocationFilter(val);
                            setCurrentPage(1);
                        }}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Location" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="All">All Locations</SelectItem>
                                {uniqueLocations.map(location => (
                                    <SelectItem key={location} value={location}>{location}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Button
                            size={"sm"}
                        >Add Supplier</Button>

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
                    <TableHead>Contact</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead className="w-12"></TableHead>
                </TableHeader>
                <TableBody>
                    {paginatedData.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={7} className="text-center py-4 text-muted-foreground">
                                No suppliers found.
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
                                <TableCell>{item.contact}</TableCell>
                                <TableCell>{item.email}</TableCell>
                                <TableCell>{item.location}</TableCell>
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