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
import { useEffect, useState } from "react";
import { stockApi, type InventorySummaryItem } from "@/api/stockApi";
import StockAdjustmentModal from "./StockAdjustmentModal";
import { Plus, History } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";

export default function InventoryPage() {
    const [data, setData] = useState<InventorySummaryItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isAdjustmentModalOpen, setIsAdjustmentModalOpen] = useState(false);
    const [selectedItemForAdjustment, setSelectedItemForAdjustment] = useState<InventorySummaryItem | null>(null);

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const result = await stockApi.getInventorySummary();
            setData(result);
        } catch (error) {
            console.error("Failed to fetch inventory:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const [searchQuery, setSearchQuery] = useState("");
    const [typeFilter, setTypeFilter] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const uniqueTypes = Array.from(new Set(data.map(item => item.type)));

    const filteredData = data.filter(dataItem => {
        const query = searchQuery.toLowerCase();
        // Fallback for id vs item if they exist
        const itemName = (dataItem.item || dataItem.id || "").toLowerCase();

        const matchesSearch = itemName.includes(query) ||
            dataItem.type.toLowerCase().includes(query) ||
            dataItem.status.toLowerCase().includes(query) ||
            (dataItem.quantity && dataItem.quantity.toString().includes(query));

        const matchesType = typeFilter === "All" || dataItem.type === typeFilter;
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
                        <div className="flex gap-2">
                            <Button
                                size={"sm"}
                                variant={"outline"}
                                className="border-primary/20 text-primary font-bold hover:bg-primary/5"
                                onClick={() => {
                                    setSelectedItemForAdjustment(null);
                                    setIsAdjustmentModalOpen(true);
                                }}
                            >
                                <History className="w-4 h-4 mr-1" />
                                Adjust Stock
                            </Button>
                            <Button
                                size={"sm"}
                                className="font-bold shadow-glow"
                            >
                                <Plus className="w-4 h-4 mr-1" />
                                Add Inventory
                            </Button>
                        </div>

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
                    {isLoading ? (
                        <TableRow>
                            <TableCell colSpan={8} className="text-center py-20 text-muted-foreground animate-pulse font-medium italic">
                                Loading inventory data...
                            </TableCell>
                        </TableRow>
                    ) : paginatedData.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={8} className="text-center py-4 text-muted-foreground">
                                No inventory items found.
                            </TableCell>
                        </TableRow>
                    ) : (
                        paginatedData.map((item) => (
                            <TableRow key={item.id}>
                                <TableCell>
                                    <Checkbox />
                                </TableCell>
                                <TableCell className="font-medium text-primary">{item.item}</TableCell>
                                <TableCell>
                                    <span className="px-2 py-0.5 bg-muted rounded text-[10px] font-bold uppercase">
                                        {item.type}
                                    </span>
                                </TableCell>
                                <TableCell className="font-bold flex items-center gap-2">
                                    {item.quantity}
                                    {item.type === "Product" && (
                                        <TooltipProvider>
                                            <Tooltip>
                                                <TooltipTrigger>
                                                    <Badge variant="outline" className="text-[8px] h-3 px-1 uppercase font-black border-amber-200 text-amber-600 bg-amber-50">Calc</Badge>
                                                </TooltipTrigger>
                                                <TooltipContent>
                                                    Potential builds based on material stock
                                                </TooltipContent>
                                            </Tooltip>
                                        </TooltipProvider>
                                    )}
                                </TableCell>
                                <TableCell className="text-muted-foreground text-xs uppercase">{item.unit}</TableCell>
                                <TableCell className="text-muted-foreground text-xs">{item.minStock}</TableCell>
                                <TableCell>
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${item.status === 'Safe' || item.status === 'Available' ? 'bg-green-500/10 text-green-600' :
                                        item.status === 'Low Stock' ? 'bg-amber-500/10 text-amber-600' : 'bg-red-500/10 text-red-600'
                                        }`}>
                                        {item.status}
                                    </span>
                                </TableCell>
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
                                            <DropdownMenuItem onClick={() => {
                                                setSelectedItemForAdjustment(item);
                                                setIsAdjustmentModalOpen(true);
                                            }}>
                                                <History className="mr-2 h-4 w-4" /> Adjust Stock
                                            </DropdownMenuItem>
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
            <StockAdjustmentModal
                isOpen={isAdjustmentModalOpen}
                onClose={() => setIsAdjustmentModalOpen(false)}
                onSuccess={fetchData}
                initialItem={selectedItemForAdjustment}
            />

            <style>{`
                .shadow-glow {
                    box-shadow: 0 0 15px -5px rgba(var(--primary-rgb), 0.2);
                }
            `}</style>
        </div >
    );
}