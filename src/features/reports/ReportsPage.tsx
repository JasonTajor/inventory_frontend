// src/features/reports/ReportsPage.tsx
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

export default function ReportsPage() {
    const data = [
        { report: "Sales Report", period: "01-Mar-2026 to 05-Mar-2026", total: "₱220" },
        { report: "Low Stock Report", period: "05-Mar-2026", total: "2 Items" },
        { report: "Raw Material Usage", period: "01-Mar-2026 to 05-Mar-2026", total: "120 kg Flour, 50 kg Sugar" },
        { report: "Product Performance", period: "01-Mar-2026 to 05-Mar-2026", total: "Chocolate Muffin: 50 sold" },
        { report: "Monthly Revenue", period: "Feb-2026", total: "₱4,500" },
        { report: "Supplier Deliveries", period: "01-Mar-2026 to 05-Mar-2026", total: "5 Deliveries Received" },
        { report: "Waste Log", period: "01-Mar-2026 to 05-Mar-2026", total: "5 kg Flour Discarded" },
        { report: "Employee Attendance", period: "01-Mar-2026 to 05-Mar-2026", total: "100% Attendance" },
        { report: "Top Selling Items", period: "Feb-2026", total: "1: Croissant, 2: Chocolate Muffin" },
        { report: "Quarterly Expenses", period: "Q1 2026", total: "₱12,300" },
        { report: "Inventory Variance", period: "05-Mar-2026", total: "-2 pcs Chocolate Muffin" },
        { report: "Customer Feedback", period: "Feb-2026", total: "4.8/5.0 Average Rating" },
    ];

    const [searchQuery, setSearchQuery] = useState("");
    const [periodFilter, setPeriodFilter] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const uniquePeriods = Array.from(new Set(data.map(item => item.period)));

    const filteredData = data.filter(item => {
        const query = searchQuery.toLowerCase();
        const matchesSearch = item.report.toLowerCase().includes(query) ||
            item.period.toLowerCase().includes(query) ||
            item.total.toLowerCase().includes(query);

        const matchesPeriod = periodFilter === "All" || item.period === periodFilter;
        return matchesSearch && matchesPeriod;
    });

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    return (
        <div className="p-4 w-full">
            <h1 className="text-2xl font-bold mb-4">Reports</h1>

            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                    <Input
                        placeholder="Search reports..."
                        value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="w-64"
                    />
                    <Select value={periodFilter} onValueChange={(val) => {
                        setPeriodFilter(val);
                        setCurrentPage(1);
                    }}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Period" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="All">All Periods</SelectItem>
                            {uniquePeriods.map(period => (
                                <SelectItem key={period} value={period}>{period}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <Table>
                <TableHeader>
                    <TableHead className="w-12">
                        <Checkbox />
                    </TableHead>
                    <TableHead>Report</TableHead>
                    <TableHead>Period</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead className="w-12"></TableHead>
                </TableHeader>
                <TableBody>
                    {paginatedData.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={5} className="text-center py-4 text-muted-foreground">
                                No reports found.
                            </TableCell>
                        </TableRow>
                    ) : (
                        paginatedData.map((item, idx) => (
                            <TableRow key={idx}>
                                <TableCell>
                                    <Checkbox />
                                </TableCell>
                                <TableCell>{item.report}</TableCell>
                                <TableCell>{item.period}</TableCell>
                                <TableCell>{item.total}</TableCell>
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