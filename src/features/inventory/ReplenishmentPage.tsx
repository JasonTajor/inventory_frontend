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
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, ShoppingCart, CheckCircle2, Factory } from "lucide-react";
import { stockApi, type ReplenishmentItem, type InventorySummaryItem } from "@/api/stockApi";
import { Button } from "@/components/ui/button";
import StockAdjustmentModal from "./StockAdjustmentModal";

export default function ReplenishmentPage() {
    const [items, setItems] = useState<ReplenishmentItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isAdjustmentModalOpen, setIsAdjustmentModalOpen] = useState(false);
    const [selectedItemForAdjustment, setSelectedItemForAdjustment] = useState<InventorySummaryItem | null>(null);

    const fetchReplenishment = async () => {
        setIsLoading(true);
        try {
            const data = await stockApi.getReplenishmentList();
            setItems(data);
        } catch (error) {
            console.error("Failed to fetch replenishment list:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchReplenishment();
    }, []);

    const criticalCount = items.filter(i => i.status === "Critical").length;

    return (
        <div className="p-4 w-full">
            <div className="pb-4 mb-6 border-b border-dashed">
                <div className="flex flex-row justify-between w-full items-end" >
                    <div>
                        <h1 className="text-3xl font-semibold mb-2 pt-2 text-foreground flex items-center gap-2">
                            <ShoppingCart className="h-8 w-8 text-primary" />
                            Replenishment Needs
                        </h1>
                        <p className="text-sm text-muted-foreground italic tracking-tight">Automatic alerts for materials hitting reorder points or minimum stock levels</p>
                    </div>
                    <div className="flex gap-4">
                        <Card className="bg-primary/5 border-primary/10 transition-all">
                            <CardContent className="p-4 py-2 flex items-center gap-3">
                                <Factory className="h-5 w-5 text-primary" />
                                <div>
                                    <p className="text-[10px] uppercase font-bold text-muted-foreground">Total to Reorder</p>
                                    <p className="text-xl font-bold">{items.length}</p>
                                </div>
                            </CardContent>
                        </Card>
                        <Card className={`${criticalCount > 0 ? 'bg-red-500/5 border-red-500/20' : 'bg-green-500/5 border-green-500/20'} transition-all`}>
                            <CardContent className="p-4 py-2 flex items-center gap-3">
                                {criticalCount > 0 ? (
                                    <AlertTriangle className="h-5 w-5 text-red-500 animate-pulse" />
                                ) : (
                                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                                )}
                                <div>
                                    <p className="text-[10px] uppercase font-bold text-muted-foreground">Critical Level</p>
                                    <p className={`text-xl font-bold ${criticalCount > 0 ? 'text-red-500' : 'text-green-500'}`}>
                                        {criticalCount}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>

            {isLoading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                    <div className="h-12 w-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                    <p className="font-medium animate-pulse text-primary text-sm uppercase tracking-widest font-bold text-center">Scanning inventory health...</p>
                </div>
            ) : (
                <div className="rounded-xl border shadow-premium overflow-hidden bg-background">
                    <Table>
                        <TableHeader className="bg-muted/30">
                            <TableRow>
                                <TableHead className="font-bold text-primary uppercase text-[10px] pl-6">Raw Material</TableHead>
                                <TableHead className="font-bold text-primary uppercase text-[10px] text-center">Current Stock</TableHead>
                                <TableHead className="font-bold text-primary uppercase text-[10px] text-center">Reorder Point</TableHead>
                                <TableHead className="font-bold text-primary uppercase text-[10px] text-center">Min. Stock</TableHead>
                                <TableHead className="font-bold text-primary uppercase text-[10px]">Vendor</TableHead>
                                <TableHead className="font-bold text-primary uppercase text-[10px] text-center">Status</TableHead>
                                <TableHead className="font-bold text-primary uppercase text-[10px] text-right pr-6">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {items.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={7} className="text-center py-20 text-muted-foreground">
                                        <div className="flex flex-col items-center gap-2">
                                            <CheckCircle2 className="h-10 w-10 text-green-500/50" />
                                            <p className="font-bold text-lg text-foreground/80">Inventory is healthy!</p>
                                            <p className="text-sm italic">All items are above their reorder points.</p>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ) : (
                                items.map((item) => (
                                    <TableRow key={item.id} className={`hover:bg-muted/10 transition-colors ${item.status === "Critical" ? 'bg-red-500/2' : ''}`}>
                                        <TableCell className="pl-6">
                                            <div className="flex flex-col">
                                                <span className="font-bold text-primary">{item.name}</span>
                                                <span className="text-[10px] font-medium text-muted-foreground">{item.unit}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-center">
                                            <span className={`font-bold ${item.status === "Critical" ? 'text-red-600 underline decoration-red-600/30' : 'text-foreground'}`}>
                                                {item.currentStock}
                                            </span>
                                        </TableCell>
                                        <TableCell className="text-center font-medium text-muted-foreground italic text-xs">
                                            {item.reorderPoint}
                                        </TableCell>
                                        <TableCell className="text-center font-medium text-muted-foreground italic text-xs">
                                            {item.minStock}
                                        </TableCell>
                                        <TableCell className="font-semibold text-xs text-primary/80">
                                            {item.vendor}
                                        </TableCell>
                                        <TableCell className="text-center">
                                            <Badge
                                                variant={item.status === "Critical" ? "destructive" : "secondary"}
                                                className="text-[9px] font-bold uppercase tracking-widest px-2 py-0"
                                            >
                                                {item.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right pr-6">
                                            <div className="flex justify-end gap-2">
                                                <Button size="sm" variant="outline" className="h-7 text-[10px] font-bold uppercase tracking-tighter hover:bg-primary/10 hover:text-primary transition-all">
                                                    Create PO
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    className="h-7 text-[10px] font-black uppercase tracking-tighter bg-primary/10 text-primary border-primary/20 hover:bg-primary hover:text-white transition-all"
                                                    onClick={() => {
                                                        setSelectedItemForAdjustment({
                                                            id: item.id,
                                                            item: item.name,
                                                            type: "Raw Material",
                                                            quantity: item.currentStock,
                                                            unit: item.unit,
                                                            minStock: item.minStock,
                                                            status: item.status
                                                        });
                                                        setIsAdjustmentModalOpen(true);
                                                    }}
                                                >
                                                    Manual In
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            )}

            <StockAdjustmentModal
                isOpen={isAdjustmentModalOpen}
                onClose={() => setIsAdjustmentModalOpen(false)}
                onSuccess={fetchReplenishment}
                initialItem={selectedItemForAdjustment}
            />

            <style>{`
                .shadow-premium {
                    box-shadow: 0 4px 20px -5px rgba(0, 0, 0, 0.05), 0 2px 10px -5px rgba(0, 0, 0, 0.02);
                }
            `}</style>
        </div>
    );
}
