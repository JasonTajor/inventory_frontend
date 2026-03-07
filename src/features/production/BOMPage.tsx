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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Utensils, Ruler } from "lucide-react";
import { productionApi, type BOM } from "@/api/productionApi";

export default function BOMPage() {
    const [boms, setBoms] = useState<BOM[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchBOMs = async () => {
        setIsLoading(true);
        try {
            const data = await productionApi.getAllBOMs();
            setBoms(data);
        } catch (error) {
            console.error("Failed to fetch BOMs:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchBOMs();
    }, []);

    return (
        <div className="p-4 w-full">
            <div className="pb-4 mb-6 border-b border-dashed">
                <div className="flex flex-row justify-between w-full items-end" >
                    <div>
                        <h1 className="text-3xl font-semibold mb-2 pt-2 text-foreground">Bill of Materials</h1>
                        <p className="text-sm text-muted-foreground italic">Recipe and ingredient management for all finished products</p>
                    </div>
                    <Card className="bg-primary/5 border-primary/10 transition-all">
                        <CardContent className="p-4 py-2 flex items-center gap-3">
                            <Utensils className="h-5 w-5 text-primary" />
                            <div>
                                <p className="text-[10px] uppercase font-bold text-muted-foreground">Managed Recipes</p>
                                <p className="text-xl font-black">{boms.length}</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {isLoading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                    <div className="h-12 w-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                    <p className="font-medium animate-pulse text-primary">Loading product recipes...</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {boms.map((bom) => (
                        <Card key={bom.productId} className="overflow-hidden border-primary/5 hover:border-primary/20 transition-all duration-300 shadow-sm hover:shadow-md">
                            <CardHeader className="bg-muted/30 p-4 border-b">
                                <div className="flex justify-between items-start">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                                            <Package className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-lg font-bold text-primary">{bom.productName}</CardTitle>
                                            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">{bom.category}</p>
                                        </div>
                                    </div>
                                    <Badge variant={bom.status === "Available" ? "secondary" : "destructive"} className="uppercase font-black text-[9px] px-2 h-5 rounded-sm">
                                        {bom.status}
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent className="p-0">
                                <Table>
                                    <TableHeader className="bg-muted/10">
                                        <TableRow className="hover:bg-transparent border-none">
                                            <TableHead className="h-8 text-[10px] font-black uppercase text-muted-foreground/60 w-12 text-center pl-4">#</TableHead>
                                            <TableHead className="h-8 text-[10px] font-black uppercase text-muted-foreground/60">Ingredient Name</TableHead>
                                            <TableHead className="h-8 text-[10px] font-black uppercase text-muted-foreground/60 text-center">In Stock</TableHead>
                                            <TableHead className="h-8 text-[10px] font-black uppercase text-muted-foreground/60 text-right pr-4">Qty / Unit</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {bom.ingredients.length === 0 ? (
                                            <TableRow>
                                                <TableCell colSpan={3} className="text-center py-6 text-muted-foreground italic text-xs">
                                                    No ingredients defined for this product.
                                                </TableCell>
                                            </TableRow>
                                        ) : (
                                            bom.ingredients.map((ing, idx) => (
                                                <TableRow key={ing.rmId} className="hover:bg-primary/2 border-primary/3">
                                                    <TableCell className="py-2 text-center text-xs font-bold text-primary/40 pl-4">{idx + 1}</TableCell>
                                                    <TableCell className="py-2">
                                                        <div className="flex items-center gap-2">
                                                            <div className="h-1.5 w-1.5 bg-primary/40 rounded-full" />
                                                            <span className="text-sm font-semibold text-foreground/80">{ing.name}</span>
                                                        </div>
                                                    </TableCell>
                                                    <TableCell className="py-2 text-center">
                                                        <span className={`text-[11px] font-bold ${ing.available >= ing.quantity ? 'text-green-600' : 'text-red-600'}`}>
                                                            {ing.available} {ing.unit}
                                                        </span>
                                                    </TableCell>
                                                    <TableCell className="py-2 text-right pr-4">
                                                        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-primary/5 rounded border border-primary/10">
                                                            <span className="text-sm font-black text-primary leading-none">{ing.quantity}</span>
                                                            <span className="text-[10px] font-bold text-muted-foreground uppercase leading-none">{ing.unit}</span>
                                                        </div>
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                        )}
                                    </TableBody>
                                </Table>
                                <div className="p-4 bg-muted/20 border-t flex justify-between items-center">
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Ruler className="h-4 w-4" />
                                        <span className="text-xs font-bold uppercase tracking-tighter">Current FG Stock</span>
                                    </div>
                                    <span className="text-sm font-black text-primary">{bom.currentStock} Units</span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
