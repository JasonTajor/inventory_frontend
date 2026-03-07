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
import { MoreHorizontal, Edit, Trash2, Eye, Plus } from "lucide-react";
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
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";
import { rawMaterialsApi, type RawMaterial } from "@/api/rawMaterialsApi";
import { vendorsApi, type Vendor } from "@/api/vendorsApi";
import { formatFormalId } from "@/lib/utils";

export default function RawMaterialsPage() {
    const [data, setData] = useState<RawMaterial[]>([]);
    const [editingRawMaterial, setEditingRawMaterial] = useState<RawMaterial | null>(null);
    const [vendors, setVendors] = useState<Vendor[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [vendorFilter, setVendorFilter] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const itemsPerPage = 10;


    useEffect(() => {
        fetchRawMaterials();
        fetchVendors();
    }, []);

    const fetchRawMaterials = async () => {
        try {
            setData(await rawMaterialsApi.getRawMaterials());
        } catch (error) {
            console.error("Error fetching raw materials", error);
        }
    };

    const fetchVendors = async () => {
        try {
            setVendors(await vendorsApi.getVendors());
        } catch (error) {
            console.error("Error fetching vendors:", error);
        }
    };

    // Form fields state
    const [name, setName] = useState("");
    const [unit, setUnit] = useState("kg");
    const [stock, setStock] = useState("");
    const [costPrice, setCostPrice] = useState("");
    const [vendor, setVendor] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleCloseModal = () => {
        setIsAddModalOpen(false);
        setEditingRawMaterial(null);
        setName("");
        setUnit("kg");
        setStock("");
        setCostPrice("");
        setVendor("");
    };

    const openEditModal = (item: RawMaterial) => {
        setEditingRawMaterial(item);
        setName(item.name);
        setUnit(item.unit);
        setStock(item.stock.toString());
        setCostPrice(item.costPrice?.toString() || "0");
        setVendor(typeof item.vendor === 'object' ? (item.vendor as any)._id : item.vendor);
        setIsAddModalOpen(true);
    };
    const handleCreateOrUpdateRawMaterial = async () => {
        try {
            setIsSubmitting(true);

            if (!vendor) {
                alert("Please select a vendor");
                return;
            }

            const payload = {
                name,
                unit,
                stock: Number(stock),
                costPrice: Number(costPrice),
                vendor, // must be vendor._id
            };

            if (editingRawMaterial) {
                await rawMaterialsApi.updateRawMaterial(editingRawMaterial._id as string, payload);
                console.log("Raw material updated successfully");
            } else {
                await rawMaterialsApi.createRawMaterial(payload);
                console.log("Raw material created successfully");
            }

            await fetchRawMaterials();
            handleCloseModal();
        } catch (error) {
            console.error("Failed:", error);
            alert("Failed to save raw material");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDeleteRawMaterial = async (id: string, name: string) => {
        if (!window.confirm(`Are you sure you want to delete "${name}"?`)) {
            return;
        }

        try {
            await rawMaterialsApi.deleteRawMaterial(id);
            console.log("Raw material deleted successfully");
            await fetchRawMaterials();
        } catch (error: any) {
            console.error("Failed to delete raw material:", error);
            alert(`Failed to delete raw material: ${error.message}`);
        }
    };

    const filteredProducts = data.filter((item) => {
        const query = searchQuery.toLowerCase();

        const matchesSearch =
            item.name.toLowerCase().includes(query) ||
            item.unit.toLowerCase().includes(query) ||
            // Handle if vendor is an object (populated via mongoose) or a string ID
            (typeof item.vendor === 'object' && item.vendor !== null ? (item.vendor as any).name?.toLowerCase().includes(query) : item.vendor?.toLowerCase().includes(query)) ||
            item.stock.toString().includes(query);

        // If your vendor is populated, checking item.vendor._id vs vendorFilter might be needed, but assuming simple string match for now
        const vendorIdToMatch = typeof item.vendor === 'object' && item.vendor !== null ? (item.vendor as any)._id : item.vendor;
        const matchesStatus =
            vendorFilter === "All" || vendorIdToMatch === vendorFilter;

        return matchesSearch && matchesStatus;
    });

    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    const paginatedData = filteredProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    return (
        <div className="p-4 w-full">
            <div className="pb-4 mb-4 border-b border-dashed" style={{ borderSpacing: '60px' }}>
                <div className="flex flex-row justify-between w-full" >
                    <div>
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
                        <Select value={vendorFilter} onValueChange={(val) => {
                            setVendorFilter(val);
                            setCurrentPage(1);
                        }}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Vendor" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="All">All Vendors</SelectItem>
                                {vendors.map(v => (
                                    <SelectItem key={v._id || v.id || v.name} value={v._id || v.id || v.name}>{v.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
                            <DialogTrigger asChild>
                                <Button size={"sm"} onClick={() => { setEditingRawMaterial(null); handleCloseModal(); setIsAddModalOpen(true); }}><Plus className="w-4 h-4 mr-1" /> Add Raw Material</Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-md">
                                <DialogHeader>
                                    <DialogTitle>{editingRawMaterial ? "Edit Raw Material" : "Add New Raw Material"}</DialogTitle>
                                </DialogHeader>
                                <div className="space-y-4 py-4 grid grid-cols-2 gap-4">
                                    <div className="space-y-2 col-span-2">
                                        <Label htmlFor="name">Item Name</Label>
                                        <Input
                                            id="name"
                                            placeholder="e.g. Banana Muffin Mix"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2 col-span-1">
                                        <Label htmlFor="unit">Unit Measurement</Label>
                                        <Select value={unit} onValueChange={setUnit}>
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="kg">Kilograms (kg)</SelectItem>
                                                <SelectItem value="g">Grams (g)</SelectItem>
                                                <SelectItem value="L">Liters (L)</SelectItem>
                                                <SelectItem value="ml">Milliliters (ml)</SelectItem>
                                                <SelectItem value="pcs">Pieces (pcs)</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2 col-span-1">
                                        <Label htmlFor="stock">Initial Stock</Label>
                                        <Input
                                            id="stock"
                                            type="number"
                                            placeholder="0"
                                            min="0"
                                            value={stock}
                                            onChange={(e) => setStock(e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2 col-span-2">
                                        <Label htmlFor="costPrice">Cost Price per Unit (₱)</Label>
                                        <Input
                                            id="costPrice"
                                            type="number"
                                            placeholder="0.00"
                                            step="0.01"
                                            min="0"
                                            value={costPrice}
                                            onChange={(e) => setCostPrice(e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2 col-span-2">
                                        <Label htmlFor="vendor">Vendor / Supplier</Label>
                                        <Select value={vendor} onValueChange={setVendor}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select Vendor" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {vendors.map(v => (
                                                    <SelectItem key={v._id} value={v._id}>
                                                        {v.name}
                                                    </SelectItem>))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                <div className="flex justify-end gap-2">
                                    <Button variant="outline" onClick={handleCloseModal} disabled={isSubmitting}>Cancel</Button>
                                    <Button onClick={handleCreateOrUpdateRawMaterial} disabled={isSubmitting}>
                                        {isSubmitting ? (editingRawMaterial ? "Updating..." : "Saving...") : (editingRawMaterial ? "Update Material" : "Save Item")}
                                    </Button>
                                </div>
                            </DialogContent>
                        </Dialog>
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
                    <TableHead>Cost Price</TableHead>
                    <TableHead>Vendor</TableHead>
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
                            <TableRow key={item._id}>                                <TableCell>
                                <Checkbox />
                            </TableCell>
                                <TableCell>{formatFormalId('RMT', item._id as string)}</TableCell>                                <TableCell>{item.name}</TableCell>
                                <TableCell>{item.unit}</TableCell>
                                <TableCell>{item.stock}</TableCell>
                                <TableCell>₱{item.costPrice?.toFixed(2) || "0.00"}</TableCell>
                                <TableCell>
                                    {typeof item.vendor === "object" && item.vendor
                                        ? (item.vendor as any).name
                                        : vendors.find(v => v._id === item.vendor)?.name || "-"}
                                </TableCell>                            <TableCell>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" className="h-8 w-8 p-0">
                                                <span className="sr-only">Open menu</span>
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                            <DropdownMenuItem onClick={() => openEditModal(item)}><Eye className="mr-2 h-4 w-4" /> View Details</DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => openEditModal(item)}><Edit className="mr-2 h-4 w-4" /> Edit</DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem className="text-red-600" onClick={() => handleDeleteRawMaterial(item._id as string, item.name)}>
                                                <Trash2 className="mr-2 h-4 w-4" /> Delete
                                            </DropdownMenuItem>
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