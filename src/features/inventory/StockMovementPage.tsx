import { useState, useEffect } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { stockApi, type StockMovement } from "@/api/stockApi";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownLeft, RefreshCcw, Search, History } from "lucide-react";

const formatDate = (dateStr: string) => {
    return new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
    }).format(new Date(dateStr)).replace(",", " ·");
};

export default function StockMovementPage() {
    const [movements, setMovements] = useState<StockMovement[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [typeFilter, setTypeFilter] = useState("All");

    const fetchMovements = async () => {
        setIsLoading(true);
        try {
            const data = await stockApi.getStockHistory();
            setMovements(data);
        } catch (error) {
            console.error("Failed to fetch movements:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchMovements();
    }, []);

    const filteredMovements = movements.filter(m => {
        const matchesSearch =
            m.itemName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            m.reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
            m.notes.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesType = typeFilter === "All" || m.changeType === typeFilter;
        return matchesSearch && matchesType;
    });

    return (
        <div className="p-4 w-full">
            <div className="pb-4 mb-6 border-b border-dashed">
                <div className="flex flex-row justify-between w-full items-end" >
                    <div>
                        <h1 className="text-3xl font-semibold mb-2 pt-2 text-foreground flex items-center gap-2">
                            <History className="h-8 w-8 text-primary" />
                            Stock Movements
                        </h1>
                        <p className="text-sm text-muted-foreground italic tracking-tight">Traceable audit trail for every inventory change across Raw Materials and Products</p>
                    </div>
                    <Card className="bg-primary/5 border-primary/10 transition-all">
                        <CardContent className="p-4 py-2 flex items-center gap-3">
                            <RefreshCcw className="h-5 w-5 text-primary" />
                            <div>
                                <p className="text-[10px] uppercase font-bold text-muted-foreground">Total Transactions</p>
                                <p className="text-xl font-black">{movements.length}</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            <div className="flex gap-4 mb-6">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search by item name, reference or notes..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                    />
                </div>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Movement Type" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="All">All Types</SelectItem>
                        <SelectItem value="Addition">Addition</SelectItem>
                        <SelectItem value="Deduction">Deduction</SelectItem>
                        <SelectItem value="Adjustment">Adjustment</SelectItem>
                        <SelectItem value="Replenishment">Replenishment</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {isLoading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                    <div className="h-12 w-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                    <p className="font-medium animate-pulse text-primary text-sm uppercase tracking-widest font-black">Decrypting audit logs...</p>
                </div>
            ) : (
                <div className="rounded-xl border shadow-sm overflow-hidden bg-background">
                    <Table>
                        <TableHeader className="bg-muted/30">
                            <TableRow>
                                <TableHead className="font-bold text-primary uppercase text-[10px]">Date & Time</TableHead>
                                <TableHead className="font-bold text-primary uppercase text-[10px]">Item</TableHead>
                                <TableHead className="font-bold text-primary uppercase text-[10px] text-center">Type</TableHead>
                                <TableHead className="font-bold text-primary uppercase text-[10px] text-center">Qty Change</TableHead>
                                <TableHead className="font-bold text-primary uppercase text-[10px] text-center">Resulting Stock</TableHead>
                                <TableHead className="font-bold text-primary uppercase text-[10px]">Reference</TableHead>
                                <TableHead className="font-bold text-primary uppercase text-[10px]">Notes</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredMovements.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={7} className="text-center py-12 text-muted-foreground animate-pulse font-medium italic">
                                        No stock movements match your criteria.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                filteredMovements.map((m) => (
                                    <TableRow key={m.id} className="hover:bg-muted/10 transition-colors">
                                        <TableCell className="text-[11px] font-medium text-muted-foreground">
                                            {formatDate(m.timestamp)}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex flex-col">
                                                <span className="font-bold text-primary">{m.itemName}</span>
                                                <span className="text-[9px] uppercase font-black text-muted-foreground/60">{m.itemType}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-center">
                                            <Badge
                                                variant={m.changeType === "Deduction" ? "destructive" : "secondary"}
                                                className={`text-[9px] font-black uppercase tracking-tighter px-2 rounded-sm ${m.changeType === "Addition" || m.changeType === "Replenishment" ? "bg-green-500/10 text-green-600 hover:bg-green-500/20 border-green-500/20" : ""}`}
                                            >
                                                {m.changeType}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-center">
                                            <div className={`inline-flex items-center gap-1 font-black ${m.changeType === "Deduction" ? "text-red-500" : "text-green-600"}`}>
                                                {m.changeType === "Deduction" ? (
                                                    <ArrowDownLeft className="h-3 w-3" />
                                                ) : (
                                                    <ArrowUpRight className="h-3 w-3" />
                                                )}
                                                {m.changeType === "Deduction" ? "-" : "+"}{Math.abs(m.quantity)}
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-center font-bold">
                                            <div className="flex flex-col items-center justify-center">
                                                <span className="text-[10px] text-muted-foreground/40 line-through decoration-muted-foreground/20 decoration-1 font-medium">{m.previousStock}</span>
                                                <span className="font-bold text-xs">{m.newStock}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="font-medium text-[11px] max-w-[120px] truncate">
                                            {m.reference || "—"}
                                        </TableCell>
                                        <TableCell className="text-[11px] text-muted-foreground max-w-[200px] italic">
                                            {m.notes || "—"}
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            )}
        </div>
    );
}
