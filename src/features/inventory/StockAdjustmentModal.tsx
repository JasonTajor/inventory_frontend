import { useState, useEffect } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { stockApi, type InventorySummaryItem } from "@/api/stockApi";
import { toast } from "sonner";
import { Package, History } from "lucide-react";

interface StockAdjustmentModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    initialItem?: InventorySummaryItem | null;
}

export default function StockAdjustmentModal({
    isOpen,
    onClose,
    onSuccess,
    initialItem
}: StockAdjustmentModalProps) {
    const [inventory, setInventory] = useState<InventorySummaryItem[]>([]);
    const [selectedItemId, setSelectedItemId] = useState<string>("");
    const [itemType, setItemType] = useState<string>("");
    const [changeType, setChangeType] = useState<string>("Addition");
    const [quantity, setQuantity] = useState<number>(0);
    const [notes, setNotes] = useState<string>("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (isOpen) {
            fetchInventory();
        }
    }, [isOpen]);

    useEffect(() => {
        if (initialItem) {
            setSelectedItemId(initialItem.id);
            setItemType(initialItem.type === "Product" ? "Product" : "RawMaterial");
        } else {
            setSelectedItemId("");
            setItemType("");
        }
    }, [initialItem, isOpen]);

    const fetchInventory = async () => {
        try {
            const data = await stockApi.getInventorySummary();
            setInventory(data);
        } catch (error) {
            console.error("Failed to fetch inventory:", error);
        }
    };

    const handleItemChange = (id: string) => {
        const item = inventory.find(i => i.id === id);
        if (item) {
            setSelectedItemId(id);
            setItemType(item.type === "Product" ? "Product" : "RawMaterial");
        }
    };

    const handleSubmit = async () => {
        if (!selectedItemId || !changeType || quantity <= 0) {
            toast.error("Please fill in all required fields correctly.");
            return;
        }

        setIsSubmitting(true);
        try {
            await stockApi.adjustStock({
                itemType,
                itemId: selectedItemId,
                quantity,
                changeType,
                notes
            });
            toast.success("Stock adjusted successfully!");
            onSuccess();
            onClose();
            // Reset form
            setQuantity(0);
            setNotes("");
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Failed to adjust stock.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const selectedItem = inventory.find(i => i.id === selectedItemId);

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[500px] border-primary/10 shadow-premium">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-2xl font-black text-primary">
                        <History className="h-6 w-6" />
                        Stock Adjustment
                    </DialogTitle>
                </DialogHeader>

                <div className="grid gap-6 py-4">
                    {/* Item Selection */}
                    <div className="grid gap-2">
                        <Label htmlFor="item" className="text-xs font-black uppercase tracking-widest text-muted-foreground">Select Item</Label>
                        <Select value={selectedItemId} onValueChange={handleItemChange} disabled={!!initialItem}>
                            <SelectTrigger className="h-12 border-primary/20 bg-background/50 font-bold">
                                <SelectValue placeholder="Choose a product or material..." />
                            </SelectTrigger>
                            <SelectContent>
                                <div className="p-2 text-[10px] font-black uppercase text-primary/40 tracking-wider bg-muted/30">Products</div>
                                {inventory.filter(i => i.type === "Product").map(item => (
                                    <SelectItem key={item.id} value={item.id} className="font-medium">
                                        <div className="flex justify-between w-full gap-8">
                                            <span>{item.item}</span>
                                            <span className="text-xs text-muted-foreground/60">{item.quantity} {item.unit}</span>
                                        </div>
                                    </SelectItem>
                                ))}
                                <div className="p-2 text-[10px] font-black uppercase text-primary/40 tracking-wider bg-muted/30">Raw Materials</div>
                                {inventory.filter(i => i.type === "Raw Material").map(item => (
                                    <SelectItem key={item.id} value={item.id} className="font-medium">
                                        <div className="flex justify-between w-full gap-8">
                                            <span>{item.item}</span>
                                            <span className="text-xs text-muted-foreground/60">{item.quantity} {item.unit}</span>
                                        </div>
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Adjustment Type */}
                        <div className="grid gap-2">
                            <Label htmlFor="type" className="text-xs font-black uppercase tracking-widest text-muted-foreground">Reason / Type</Label>
                            <Select
                                value={changeType}
                                onValueChange={setChangeType}
                                disabled={itemType === "Product"}
                            >
                                <SelectTrigger className="h-12 border-primary/20 bg-background/50 font-bold">
                                    <SelectValue placeholder={itemType === "Product" ? "Calculated" : "Choose reason..."} />
                                </SelectTrigger>
                                <SelectContent>
                                    <div className="px-2 py-1 text-[9px] font-black uppercase text-green-600 bg-green-50/50">Additions</div>
                                    <SelectItem value="Addition">Manual Addition</SelectItem>
                                    <SelectItem value="Production">Product Made</SelectItem>
                                    <SelectItem value="Replenishment">Replenishment</SelectItem>
                                    <SelectItem value="Return">Customer/Supplier Return</SelectItem>

                                    <div className="px-2 py-1 text-[9px] font-black uppercase text-red-600 bg-red-50/50 mt-1">Deductions</div>
                                    <SelectItem value="Deduction">Manual Deduction</SelectItem>
                                    <SelectItem value="Damaged">Damaged Goods</SelectItem>
                                    <SelectItem value="Expired">Expired Stock</SelectItem>

                                    <div className="px-2 py-1 text-[9px] font-black uppercase text-blue-600 bg-blue-50/50 mt-1">Other</div>
                                    <SelectItem value="Adjustment">General Adjustment</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Quantity */}
                        <div className="grid gap-2">
                            <Label htmlFor="quantity" className="text-xs font-black uppercase tracking-widest text-muted-foreground">Quantity</Label>
                            <div className="relative">
                                <Input
                                    id="quantity"
                                    type="number"
                                    value={quantity}
                                    onChange={(e) => setQuantity(Number(e.target.value))}
                                    className="h-12 pl-4 pr-12 border-primary/20 bg-background/50 font-black text-lg focus:ring-primary/20"
                                    min="0"
                                    disabled={itemType === "Product"}
                                />
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground/60 uppercase">
                                    {selectedItem?.unit || "units"}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Notes */}
                    <div className="grid gap-2">
                        <Label htmlFor="notes" className="text-xs font-black uppercase tracking-widest text-muted-foreground">Notes / Remarks (Optional)</Label>
                        <Textarea
                            id="notes"
                            placeholder="Add any specific details here..."
                            value={notes}
                            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setNotes(e.target.value)}
                            className="min-h-[100px] border-primary/20 bg-background/50 focus:ring-primary/20"
                        />
                    </div>

                    {/* Info Card */}
                    {selectedItem && (
                        <div className={`p-4 rounded-xl border flex items-start gap-3 ${itemType === "Product" ? 'bg-amber-50 border-amber-200' : 'bg-primary/5 border-primary/10'}`}>
                            <div className={`p-2 rounded-lg ${itemType === "Product" ? 'bg-amber-100' : 'bg-primary/10'}`}>
                                <Package className={`h-5 w-5 ${itemType === "Product" ? 'text-amber-600' : 'text-primary'}`} />
                            </div>
                            <div className="space-y-1">
                                <p className={`text-[10px] font-black uppercase tracking-tighter ${itemType === "Product" ? 'text-amber-700' : 'text-primary/60'}`}>
                                    {itemType === "Product" ? "Dynamic Calculated Stock" : "Current Inventory Preview"}
                                </p>
                                <p className="text-sm font-bold">
                                    {selectedItem.item}: <span className={itemType === "Product" ? "text-amber-700" : "text-primary"}>{selectedItem.quantity} {selectedItem.unit}</span>
                                </p>
                                {itemType === "Product" ? (
                                    <p className="text-[11px] text-amber-600 italic font-medium leading-tight">
                                        Product stock is automatically calculated based on Bill of Materials and available raw materials. Manual adjustments are disabled.
                                    </p>
                                ) : (
                                    <p className="text-[11px] text-muted-foreground italic font-medium">
                                        Result after adjustment: <span className={
                                            ["Addition", "Production", "Replenishment", "Return"].includes(changeType)
                                                ? "text-green-600 font-bold"
                                                : ["Deduction", "Damaged", "Expired"].includes(changeType)
                                                    ? "text-red-600 font-bold"
                                                    : "text-blue-600 font-bold"
                                        }>
                                            {["Addition", "Production", "Replenishment", "Return"].includes(changeType)
                                                ? selectedItem.quantity + quantity
                                                : ["Deduction", "Damaged", "Expired"].includes(changeType)
                                                    ? selectedItem.quantity - quantity
                                                    : selectedItem.quantity + quantity
                                            } {selectedItem.unit}
                                        </span>
                                    </p>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                <DialogFooter className="gap-2 sm:gap-0 pt-2 border-t border-primary/5 mt-2">
                    <Button variant="ghost" onClick={onClose} disabled={isSubmitting} className="font-bold uppercase tracking-widest text-xs">
                        Cancel
                    </Button>
                    <Button
                        onClick={handleSubmit}
                        disabled={isSubmitting || !selectedItemId || (itemType !== "Product" && quantity <= 0) || itemType === "Product"}
                        className="bg-primary hover:bg-primary/90 shadow-glow font-black uppercase tracking-widest text-xs px-8"
                    >
                        {isSubmitting ? "Processing..." : "Confirm Adjustment"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
