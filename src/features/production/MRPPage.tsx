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
import { AlertCircle, CheckCircle2, Package, Calculator, ArrowRight, Info, AlertTriangle } from "lucide-react";
import { productionApi, type MRPRequirement, type CalculationResult, type BOM } from "@/api/productionApi";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

export default function MRPPage() {
    const [requirements, setRequirements] = useState<MRPRequirement[]>([]);
    const [boms, setBoms] = useState<BOM[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Calculator State
    const [selectedProductId, setSelectedProductId] = useState("");
    const [calculateQty, setCalculateQty] = useState("1");
    const [calculationResult, setCalculationResult] = useState<CalculationResult | null>(null);
    const [isCalculating, setIsCalculating] = useState(false);

    const fetchMRP = async () => {
        setIsLoading(true);
        try {
            const [mrpData, bomData] = await Promise.all([
                productionApi.getMRPReport(),
                productionApi.getAllBOMs()
            ]);
            setRequirements(mrpData);
            setBoms(bomData);
        } catch (error) {
            console.error("Failed to fetch MRP report:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchMRP();
    }, []);

    const handleCalculate = async () => {
        if (!selectedProductId || !calculateQty) return;
        setIsCalculating(true);
        try {
            const res = await productionApi.calculatePotentialBuilds([
                { productId: selectedProductId, quantity: Number(calculateQty) }
            ]);
            setCalculationResult(res);
        } catch (error) {
            console.error("Calculation failed", error);
        } finally {
            setIsCalculating(false);
        }
    };

    const totalShortages = requirements.filter(r => r.shortage > 0).length;

    // Grouping requirements by category
    const categories = Array.from(new Set(requirements.map(r => r.category)));

    return (
        <div className="p-4 w-full">
            <div className="pb-4 mb-6 border-b border-dashed">
                <div className="flex flex-row justify-between w-full items-end" >
                    <div>
                        <h1 className="text-3xl font-semibold mb-2 pt-2 text-foreground flex items-center gap-2">
                            <Package className="h-8 w-8 text-primary" />
                            MRP Planning
                        </h1>
                        <p className="text-sm text-muted-foreground italic tracking-tight">Standard process material aggregation and production feasibility analysis</p>
                    </div>
                    <div className="flex gap-4">
                        <Card className="bg-primary/5 border-primary/10 transition-all hover:bg-primary/10">
                            <CardContent className="p-4 py-2 flex items-center gap-3">
                                <Package className="h-5 w-5 text-primary" />
                                <div>
                                    <p className="text-[10px] uppercase font-bold text-muted-foreground">Total Materials</p>
                                    <p className="text-xl font-black">{requirements.length}</p>
                                </div>
                            </CardContent>
                        </Card>
                        <Card className={`${totalShortages > 0 ? 'bg-red-500/5' : 'bg-green-500/5'} border-current/10 transition-all`}>
                            <CardContent className="p-4 py-2 flex items-center gap-3">
                                {totalShortages > 0 ? (
                                    <AlertCircle className="h-5 w-5 text-red-500" />
                                ) : (
                                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                                )}
                                <div>
                                    <p className="text-[10px] uppercase font-bold text-muted-foreground">Shortages</p>
                                    <p className={`text-xl font-black ${totalShortages > 0 ? 'text-red-500' : 'text-green-500'}`}>
                                        {totalShortages}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* MRP Calculator Section */}
                <div className="lg:col-span-1">
                    <Card className="sticky top-4">
                        <CardHeader className="bg-muted/30">
                            <CardTitle className="text-sm font-black uppercase flex items-center gap-2">
                                <Calculator className="h-4 w-4 text-primary" />
                                MRP Calculator
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-4">
                            <div className="space-y-2">
                                <Label className="text-xs uppercase font-bold text-muted-foreground">Select Product</Label>
                                <Select value={selectedProductId} onValueChange={setSelectedProductId}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Choose a product..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {boms.map(bom => (
                                            <SelectItem key={bom.productId} value={bom.productId}>
                                                {bom.productName}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs uppercase font-bold text-muted-foreground">Build Quantity</Label>
                                <Input
                                    type="number"
                                    min="1"
                                    value={calculateQty}
                                    onChange={(e) => setCalculateQty(e.target.value)}
                                    placeholder="Qty to manufacture"
                                />
                            </div>
                            <Button className="w-full" onClick={handleCalculate} disabled={!selectedProductId || isCalculating}>
                                {isCalculating ? "Calculating..." : "Analyze Build Feasibility"}
                            </Button>

                            {calculationResult && (
                                <div className={`mt-4 p-4 rounded-lg border flex flex-col gap-3 ${calculationResult.canBuild ? 'bg-green-500/5 border-green-500/20' : 'bg-red-500/5 border-red-500/20'}`}>
                                    <div className="flex items-center gap-2">
                                        {calculationResult.canBuild ? (
                                            <CheckCircle2 className="h-5 w-5 text-green-600" />
                                        ) : (
                                            <AlertTriangle className="h-5 w-5 text-red-600" />
                                        )}
                                        <h4 className={`font-black text-sm uppercase ${calculationResult.canBuild ? 'text-green-600' : 'text-red-600'}`}>
                                            {calculationResult.canBuild ? 'Feasible' : 'Not Enough Materials'}
                                        </h4>
                                    </div>

                                    {!calculationResult.canBuild && (
                                        <div className="space-y-2">
                                            <p className="text-[10px] font-bold text-red-500 uppercase tracking-tighter">Missing Items:</p>
                                            {calculationResult.missingMaterials.map((m, i) => (
                                                <div key={i} className="flex justify-between text-xs items-center">
                                                    <span className="font-medium">{m.name}</span>
                                                    <span className="font-black text-red-600">-{m.shortage} Available</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    <div className="border-t pt-2 mt-1">
                                        <p className="text-[10px] text-muted-foreground font-medium italic">
                                            *Calculated based on current live inventory levels.
                                        </p>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Main MRP List Section */}
                <div className="lg:col-span-2 space-y-8">
                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center py-20 gap-4">
                            <div className="h-12 w-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                            <p className="font-medium animate-pulse text-primary uppercase text-[10px] font-black tracking-widest">Aggregating live requirements...</p>
                        </div>
                    ) : requirements.length === 0 ? (
                        <Card className="border-dashed py-20 bg-muted/5">
                            <CardContent className="flex flex-col items-center justify-center gap-4">
                                <Package className="h-12 w-12 text-muted-foreground/20" />
                                <p className="text-muted-foreground animate-pulse font-medium italic">No material requirements found for current pending orders.</p>
                            </CardContent>
                        </Card>
                    ) : (
                        categories.map(category => (
                            <div key={category} className="space-y-3">
                                <div className="flex items-center gap-2 ml-1">
                                    <ArrowRight className="h-4 w-4 text-primary" />
                                    <h3 className="font-black text-xs uppercase tracking-widest text-muted-foreground">{category}</h3>
                                </div>
                                <div className="rounded-xl border shadow-premium overflow-hidden bg-background">
                                    <Table>
                                        <TableHeader className="bg-muted/30">
                                            <TableRow>
                                                <TableHead className="font-bold text-primary uppercase text-[10px]">Raw Material</TableHead>
                                                <TableHead className="font-bold text-primary text-center uppercase text-[10px]">Available</TableHead>
                                                <TableHead className="font-bold text-primary text-center uppercase text-[10px]">Total Required</TableHead>
                                                <TableHead className="font-bold text-primary text-center uppercase text-[10px]">Status</TableHead>
                                                <TableHead className="font-bold text-primary text-center w-24 uppercase text-[10px]">Orders</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {requirements.filter(r => r.category === category).map((req) => (
                                                <TableRow key={req.id} className={`hover:bg-muted/10 transition-colors duration-150 ${req.shortage > 0 ? 'bg-red-500/2' : ''}`}>
                                                    <TableCell className="font-bold text-primary">{req.name}</TableCell>
                                                    <TableCell className="text-center font-medium text-[11px]">{req.available} {req.unit}</TableCell>
                                                    <TableCell className="text-center font-black text-primary">{req.required} {req.unit}</TableCell>
                                                    <TableCell className="text-center">
                                                        <Badge
                                                            variant={req.status === "Sufficient" ? "secondary" : "destructive"}
                                                            className={`uppercase font-black text-[9px] tracking-tight px-2 py-0 rounded-sm ${req.status === "Sufficient" ? 'bg-green-500/10 text-green-600 hover:bg-green-500/20' : ''}`}
                                                        >
                                                            {req.status}
                                                        </Badge>
                                                    </TableCell>
                                                    <TableCell className="text-center">
                                                        <TooltipProvider>
                                                            <Tooltip>
                                                                <TooltipTrigger asChild>
                                                                    <Button variant="ghost" size="sm" className="h-7 w-7 p-0 rounded-full hover:bg-primary/5">
                                                                        <Info className="h-4 w-4 text-primary/40 hover:text-primary transition-colors" />
                                                                    </Button>
                                                                </TooltipTrigger>
                                                                <TooltipContent className="w-80 p-3 bg-card border shadow-premium" side="left">
                                                                    <div className="space-y-2">
                                                                        <p className="text-[10px] uppercase font-black text-primary border-b border-primary/10 pb-1">Affected Pre-Orders</p>
                                                                        {req.orders.map((o, idx) => (
                                                                            <div key={idx} className="flex justify-between text-[11px] leading-tight py-1 border-b border-muted/50 last:border-0 items-center">
                                                                                <div className="flex flex-col">
                                                                                    <span className="font-bold">ORD-{o.orderId}</span>
                                                                                    <span className="text-[10px] text-muted-foreground truncate max-w-[120px]">{o.customer}</span>
                                                                                </div>
                                                                                <div className="flex flex-col items-end">
                                                                                    <span className="text-[9px] font-black uppercase text-muted-foreground/50">{o.productName}</span>
                                                                                    <span className="font-black text-primary tracking-tighter text-[12px]">+{o.qty}</span>
                                                                                </div>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </TooltipContent>
                                                            </Tooltip>
                                                        </TooltipProvider>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            <style>{`
                .shadow-premium {
                    box-shadow: 0 10px 30px -15px rgba(0, 0, 0, 0.08), 0 4px 15px -10px rgba(0, 0, 0, 0.05);
                }
            `}</style>
        </div>
    );
}
