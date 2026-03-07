// src/features/products/ProductsPage.tsx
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
import { MoreHorizontal, Edit, Trash2, Eye, Plus, X } from "lucide-react";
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
import { useState, useEffect } from "react";
import { productsApi, type Product } from "@/api/productsApi";
import { rawMaterialsApi, type RawMaterial } from "@/api/rawMaterialsApi";
import { categoriesApi, type Category as CategoryModel } from "@/api/categoriesApi";
import { formatFormalId } from "@/lib/utils";

export default function ProductsPage() {
    // No local type needed as it's imported at the top

    const [products, setProducts] = useState<Product[]>([]);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);

    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    // Dynamic Ingredients State
    const [ingredients, setIngredients] = useState([{ materialId: "", quantity: "" }]);
    const [rawMaterials, setRawMaterials] = useState<RawMaterial[]>([]);
    const [categories, setCategories] = useState<CategoryModel[]>([]);
    const [status, setStatus] = useState("");

    const itemsPerPage = 10;

    // Fetch products and raw materials from API
    useEffect(() => {
        fetchProducts();
        fetchRawMaterials();
        fetchCategories();
    }, []);

    const fetchProducts = async () => {
        try {
            setProducts(await productsApi.getProducts());
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    };

    const fetchRawMaterials = async () => {
        try {
            setRawMaterials(await rawMaterialsApi.getRawMaterials());
        } catch (error) {
            console.error("Error fetching raw materials:", error);
        }
    };

    const fetchCategories = async () => {
        try {
            setCategories(await categoriesApi.getCategories());
        } catch (error) {
            console.error("Error fetching categories:", error);
        }
    };



    const filteredProducts = products.filter((item) => {
        const query = searchQuery.toLowerCase();

        const categoryName = typeof item.category === 'object' ? item.category.name : (categories.find(c => c._id === item.category)?.name || item.category);
        const matchesSearch =
            item.name.toLowerCase().includes(query) ||
            categoryName.toLowerCase().includes(query) ||
            item.status.toLowerCase().includes(query) ||
            item._id.toLowerCase().includes(query);

        const matchesStatus =
            statusFilter === "All" || item.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

    const paginatedProducts = filteredProducts.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );
    // Dynamic Ingredient functions
    const handleAddIngredient = () => {
        setIngredients([...ingredients, { materialId: "", quantity: "" }]);
    };

    const handleRemoveIngredient = (index: number) => {
        const newIngredients = [...ingredients];
        newIngredients.splice(index, 1);
        setIngredients(newIngredients);
    };

    const handleIngredientChange = (index: number, field: "materialId" | "quantity", value: string) => {
        const newIngredients = [...ingredients];
        newIngredients[index][field] = value;
        setIngredients(newIngredients);
    };

    // Form fields state
    const [name, setName] = useState("");
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Live COGS calculation
    const [liveCOGS, setLiveCOGS] = useState(0);

    useEffect(() => {
        let total = 0;
        ingredients.forEach(ing => {
            if (ing.materialId && ing.quantity) {
                const rm = rawMaterials.find(m => (m._id || m.id) === ing.materialId);
                if (rm && rm.costPrice) {
                    total += rm.costPrice * Number(ing.quantity);
                }
            }
        });
        setLiveCOGS(total);
    }, [ingredients, rawMaterials]);

    // Find unit for a selected material
    const getMaterialUnit = (materialId: string) => {
        const material = rawMaterials.find(rm => rm._id === materialId || rm.id === materialId);
        return material ? material.unit : "";
    };

    // Close modal and reset state
    const handleCloseModal = () => {
        setIsAddModalOpen(false);
        setEditingProduct(null);
        setIngredients([{ materialId: "", quantity: "" }]);
        setName("");
        setCategory(""); // Reset to empty or first category
        setPrice("");
        setPrice("");
        setStatus(""); // Reset status
    };

    const openEditModal = (product: Product) => {
        setEditingProduct(product);
        setName(product.name);
        setCategory(typeof product.category === 'object' ? product.category._id : product.category);
        setPrice(product.price.toString());
        setStatus(product.status);
        if (product.ingredients && product.ingredients.length > 0) {
            setIngredients(product.ingredients.map(ing => ({
                materialId: typeof ing.rawMaterial === 'string' ? ing.rawMaterial : (ing.rawMaterial as any)._id,
                quantity: ing.quantity.toString()
            })));
        } else {
            setIngredients([{ materialId: "", quantity: "" }]);
        }
        setIsAddModalOpen(true);
    };

    const handleCreateOrUpdateProduct = async () => {
        try {
            if (!name || !category || !price || !status) {
                alert("Please fill all product fields including status.");
                return;
            }

            const formattedIngredients = ingredients
                .filter(ing => ing.materialId && ing.quantity)
                .map(ing => ({
                    rawMaterial: ing.materialId, // Align with backend expectation
                    quantity: Number(ing.quantity)
                }));

            if (formattedIngredients.length === 0) {
                alert("Please add at least one valid ingredient with quantity.");
                return;
            }

            setIsSubmitting(true);

            const payload = {
                name: name.trim(),
                category: category.trim(),
                price: Number(price),
                status: status,
                ingredients: formattedIngredients,
            };

            if (editingProduct) {
                await productsApi.updateProduct(editingProduct._id, payload);
                console.log("Product updated successfully");
            } else {
                await productsApi.createProduct(payload);
                console.log("Product created successfully");
            }

            await fetchProducts();
            handleCloseModal();
        } catch (error: any) {
            console.error("Failed to save product:", error.response?.data || error);
            alert(`Failed: ${error.response?.data?.message || error.message}`);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDeleteProduct = async (id: string, name: string) => {
        if (!window.confirm(`Are you sure you want to delete "${name}"?`)) {
            return;
        }

        try {
            await productsApi.deleteProduct(id);
            console.log("Product deleted successfully");
            await fetchProducts();
        } catch (error: any) {
            console.error("Failed to delete product:", error);
            alert(`Failed to delete product: ${error.message}`);
        }
    };


    return (
        <div className="p-4 w-full">
            <div className="pb-4 mb-4 border-b border-dashed" style={{ borderSpacing: '60px' }}>
                <div className="flex flex-row justify-between w-full" >
                    <div>
                        <h1 className="text-3xl font-semibold mb-4 pt-2">Products</h1>
                        <p className="text-sm text-muted-foreground">Manage and track all products</p>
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
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="w-64"
                    />
                    <div className=" flex items-center gap-2">
                        <Select value={statusFilter} onValueChange={(val) => {
                            setStatusFilter(val);
                            setCurrentPage(1);
                        }}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="All">All Statuses</SelectItem>
                                <SelectItem value="Available">Available</SelectItem>
                                <SelectItem value="Low Stock">Low Stock</SelectItem>
                            </SelectContent>
                        </Select>

                        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
                            <DialogTrigger asChild>
                                <Button size={"sm"} onClick={() => { setEditingProduct(null); handleCloseModal(); setIsAddModalOpen(true); }}><Plus className="w-4 h-4 mr-1" /> Add Product</Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                                <DialogHeader>
                                    <DialogTitle>{editingProduct ? "Edit Product" : "Add New Product & Recipe"}</DialogTitle>
                                </DialogHeader>
                                <div className="space-y-6 py-4">
                                    {/* Product Details Section */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2 col-span-1">
                                            <Label htmlFor="name">Product Name</Label>
                                            <Input
                                                id="name"
                                                placeholder="e.g. Banana Muffin"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                            />
                                        </div>
                                        <div className="space-y-2 col-span-1">
                                            <Label htmlFor="category">Category</Label>
                                            <Select value={category} onValueChange={setCategory}>
                                                <SelectTrigger>
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {categories.map(cat => (
                                                        <SelectItem key={cat._id} value={cat._id}>
                                                            {cat.name}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="space-y-2 col-span-2">
                                            <Label htmlFor="status">Status</Label>
                                            <Select value={status} onValueChange={setStatus}>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select Status" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="Available">Available</SelectItem>
                                                    <SelectItem value="Low Stock">Low Stock</SelectItem>
                                                    <SelectItem value="Out of Stock">Out of Stock</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="space-y-2 col-span-1">
                                            <Label htmlFor="price">Selling Price (₱)</Label>
                                            <Input
                                                id="price"
                                                type="number"
                                                step="0.01"
                                                placeholder="0.00"
                                                value={price}
                                                onChange={(e) => setPrice(e.target.value)}
                                            />
                                        </div>
                                        {liveCOGS > 0 && (
                                            <div className="space-y-2 col-span-2 p-3 bg-blue-50 border border-blue-200 rounded-md">
                                                <Label className="text-blue-700 font-semibold flex justify-between items-center">
                                                    Estimated COGS
                                                    {editingProduct && editingProduct.totalCostOfGoods !== undefined && (
                                                        <span className="text-[10px] text-blue-500 font-normal italic">
                                                            Currently Saved: ₱{editingProduct.totalCostOfGoods.toFixed(2)}
                                                        </span>
                                                    )}
                                                </Label>
                                                <p className="text-2xl font-bold text-blue-900">₱{liveCOGS.toFixed(2)}</p>
                                                <p className="text-xs text-blue-600 italic">Live computation based on selected ingredients.</p>
                                            </div>
                                        )}
                                    </div>

                                    <div className="border-t pt-4">
                                        <div className="flex justify-between items-center mb-4">
                                            <h4 className="font-semibold text-sm">Recipe / Ingredients</h4>
                                            <Button type="button" variant="outline" size="sm" onClick={handleAddIngredient}>
                                                <Plus className="w-3 h-3 mr-1" /> Add Ingredient
                                            </Button>
                                        </div>

                                        {/* Dynamic Ingredients List */}
                                        <div className="space-y-3">
                                            {ingredients.map((ingredient, index) => (
                                                <div key={index} className="flex items-end gap-3 p-3 bg-muted/50 rounded-lg border border-dotted">
                                                    <div className="flex-1 space-y-2">
                                                        <Label className="text-xs">Raw Material</Label>
                                                        <Select
                                                            value={ingredient.materialId}
                                                            onValueChange={(val) => handleIngredientChange(index, "materialId", val)}
                                                        >
                                                            <SelectTrigger>
                                                                <SelectValue placeholder="Select Material" />
                                                            </SelectTrigger>
                                                            <SelectContent>
                                                                {rawMaterials.map(rm => (
                                                                    <SelectItem key={rm._id || rm.id} value={rm._id || rm.id}>
                                                                        {rm.name}
                                                                    </SelectItem>
                                                                ))}
                                                            </SelectContent>
                                                        </Select>
                                                    </div>
                                                    <div className="w-32 space-y-2">
                                                        <Label className="text-xs">Qty Required</Label>
                                                        <div className="relative">
                                                            <Input
                                                                type="number"
                                                                step="0.01"
                                                                value={ingredient.quantity}
                                                                onChange={(e) => handleIngredientChange(index, "quantity", e.target.value)}
                                                                placeholder="0"
                                                                className="pr-12"
                                                            />
                                                            <span className="absolute right-3 top-2 text-xs text-muted-foreground uppercase">
                                                                {getMaterialUnit(ingredient.materialId) || "-"}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-10 text-red-500 hover:text-red-700 hover:bg-red-50"
                                                        onClick={() => handleRemoveIngredient(index)}
                                                        disabled={ingredients.length === 1} // Prevent removing the last one completely
                                                    >
                                                        <X className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                </div>
                                <div className="flex justify-end gap-2 pt-4 border-t">
                                    <Button variant="outline" onClick={handleCloseModal} disabled={isSubmitting}>Cancel</Button>
                                    <Button onClick={handleCreateOrUpdateProduct} disabled={isSubmitting || !name || !price}>
                                        {isSubmitting ? (editingProduct ? "Updating..." : "Creating...") : (editingProduct ? "Update Product" : "Create Product")}
                                    </Button>
                                </div>
                            </DialogContent>
                        </Dialog>
                    </div>

                </div>
            </div>

            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-12">
                            <Checkbox />
                        </TableHead>
                        <TableHead>ID</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Can be Made</TableHead>
                        <TableHead>COGS</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead />
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {paginatedProducts.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={8} className="text-center py-4 text-muted-foreground">
                                No products found.
                            </TableCell>
                        </TableRow>
                    ) : (
                        paginatedProducts.map((item) => (
                            <TableRow key={item._id}>
                                <TableCell>
                                    <Checkbox />
                                </TableCell>
                                <TableCell>{formatFormalId('PRD', item._id)}</TableCell>
                                <TableCell>{item.name}</TableCell>
                                <TableCell>
                                    {typeof item.category === 'object' ? item.category.name : (categories.find(c => c._id === item.category)?.name || item.category)}
                                </TableCell>
                                <TableCell>₱{item.price.toFixed(2)}</TableCell>
                                <TableCell className="font-bold text-primary">
                                    {item.potentialStock ?? item.stock} <span className="text-[10px] text-muted-foreground ml-1">PCS</span>
                                </TableCell>
                                <TableCell className="text-blue-600 font-medium">
                                    {item.totalCostOfGoods !== undefined ? `₱${item.totalCostOfGoods.toFixed(2)}` : "-"}
                                </TableCell>
                                <TableCell>{item.status}</TableCell>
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
                                            <DropdownMenuItem onClick={() => openEditModal(item)}><Eye className="mr-2 h-4 w-4" /> View Details</DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => openEditModal(item)}><Edit className="mr-2 h-4 w-4" /> Edit</DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem className="text-red-600" onClick={() => handleDeleteProduct(item._id, item.name)}>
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