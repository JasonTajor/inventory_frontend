import { useState, useEffect } from "react";
import { vendorsApi, type Vendor } from "@/api/vendorsApi";
import { formatFormalId } from "@/lib/utils";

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

export default function Vendors() {

    const [data, setData] = useState<Vendor[]>([]);
    const [editingVendor, setEditingVendor] = useState<Vendor | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const itemsPerPage = 5;

    // Form states
    const [name, setName] = useState("");
    const [contactPerson, setContactPerson] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");
    const [status, setStatus] = useState("Active");
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        fetchVendors();
    }, []);

    const fetchVendors = async () => {
        try {
            setData(await vendorsApi.getVendors());
        } catch (error) {
            console.error("Error fetching vendors:", error);
        }
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingVendor(null);
        setName("");
        setContactPerson("");
        setPhone("");
        setEmail("");
        setAddress("");
        setStatus("Active");
    };

    const openEditModal = (vendor: Vendor) => {
        setEditingVendor(vendor);
        setName(vendor.name);
        setContactPerson(vendor.contactPerson);
        setPhone(vendor.phone);
        setEmail(vendor.email);
        setAddress(vendor.address);
        setStatus(vendor.status);
        setIsModalOpen(true);
    };

    const handleCreateOrUpdateVendor = async () => {
        try {
            setIsSubmitting(true);
            const payload = {
                name,
                contactPerson,
                phone,
                email,
                address,
                status
            };

            if (editingVendor) {
                await vendorsApi.updateVendor((editingVendor._id || editingVendor.id) as string, payload);
                console.log("Vendor updated successfully");
            } else {
                await vendorsApi.createVendor(payload);
                console.log("Vendor created successfully");
            }

            await fetchVendors();
            handleCloseModal();
        } catch (error) {
            console.error("Failed to save vendor:", error);
            alert("Failed to save vendor");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDeleteVendor = async (id: string, name: string) => {
        if (!window.confirm(`Are you sure you want to delete vendor "${name}"?`)) {
            return;
        }

        try {
            await vendorsApi.deleteVendor(id);
            console.log("Vendor deleted successfully");
            await fetchVendors();
        } catch (error: any) {
            console.error("Failed to delete vendor:", error);
            alert(`Failed to delete vendor: ${error.message}`);
        }
    };

    const filteredData = data.filter(item => {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
            item.name.toLowerCase().includes(query) ||
            item._id.toLowerCase().includes(query) ||
            item.contactPerson.toLowerCase().includes(query) ||
            item.phone.toLowerCase().includes(query) ||
            item.email.toLowerCase().includes(query) ||
            item.address.toLowerCase().includes(query);

        const matchesStatus = statusFilter === "All" || item.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    return (
        <div className="p-4 w-full">
            <div className="pb-4 mb-4 border-b border-dashed" style={{ borderSpacing: '60px' }}>
                <div className="flex flex-row justify-between w-full" >
                    <div>
                        <h1 className="text-3xl font-semibold mb-4 pt-2">Vendors</h1>
                        <p className="text-sm text-muted-foreground">Manage raw material vendors and suppliers</p>
                    </div>
                </div>
            </div>

            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center w-full justify-between gap-2">
                    <Input
                        placeholder="Search vendors..."
                        value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="w-64"
                    />
                    <div className="flex items-center gap-2">
                        <Select value={statusFilter} onValueChange={(val) => {
                            setStatusFilter(val);
                            setCurrentPage(1);
                        }}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="All">All Statuses</SelectItem>
                                <SelectItem value="Active">Active</SelectItem>
                                <SelectItem value="Inactive">Inactive</SelectItem>
                            </SelectContent>
                        </Select>

                        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                            <DialogTrigger asChild>
                                <Button size="sm" onClick={() => { setEditingVendor(null); handleCloseModal(); setIsModalOpen(true); }}><Plus className="w-4 h-4 mr-1" /> Add Vendor</Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-md">
                                <DialogHeader>
                                    <DialogTitle>{editingVendor ? "Edit Vendor" : "Add New Vendor"}</DialogTitle>
                                </DialogHeader>
                                <div className="space-y-4 py-4 grid grid-cols-2 gap-4">
                                    <div className="space-y-2 col-span-2">
                                        <Label htmlFor="name">Vendor Name</Label>
                                        <Input
                                            id="name"
                                            placeholder="Vendor Company Name"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2 col-span-1">
                                        <Label htmlFor="contactPerson">Contact Person</Label>
                                        <Input
                                            id="contactPerson"
                                            placeholder="Full Name"
                                            value={contactPerson}
                                            onChange={(e) => setContactPerson(e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2 col-span-1">
                                        <Label htmlFor="phone">Phone</Label>
                                        <Input
                                            id="phone"
                                            placeholder="0912-345-6789"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2 col-span-2">
                                        <Label htmlFor="email">Email</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            placeholder="email@vendor.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2 col-span-2">
                                        <Label htmlFor="address">Address</Label>
                                        <Input
                                            id="address"
                                            placeholder="Full Address"
                                            value={address}
                                            onChange={(e) => setAddress(e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2 col-span-2">
                                        <Label htmlFor="status">Status</Label>
                                        <Select value={status} onValueChange={setStatus}>
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Active">Active</SelectItem>
                                                <SelectItem value="Inactive">Inactive</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                <div className="flex justify-end gap-2">
                                    <Button variant="outline" onClick={handleCloseModal} disabled={isSubmitting}>Cancel</Button>
                                    <Button onClick={handleCreateOrUpdateVendor} disabled={isSubmitting || !name || !email}>
                                        {isSubmitting ? (editingVendor ? "Updating..." : "Saving...") : (editingVendor ? "Update Vendor" : "Save Vendor")}
                                    </Button>
                                </div>
                            </DialogContent>
                        </Dialog>
                    </div>
                </div>
            </div>

            <Table>
                <TableHeader>
                    <TableHead className="w-12"><Checkbox /></TableHead>
                    <TableHead>ID</TableHead>
                    <TableHead>Vendor Name</TableHead>
                    <TableHead>Contact Person</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Address</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-12"></TableHead>
                </TableHeader>
                <TableBody>
                    {paginatedData.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={9} className="text-center py-4 text-muted-foreground">
                                No vendors found.
                            </TableCell>
                        </TableRow>
                    ) : (
                        paginatedData.map((item) => (
                            <TableRow key={item._id || item.id}>
                                <TableCell><Checkbox /></TableCell>
                                <TableCell>{formatFormalId('VEN', (item._id || item.id) as string)}</TableCell>
                                <TableCell className="font-medium">{item.name}</TableCell>
                                <TableCell>{item.contactPerson}</TableCell>
                                <TableCell>{item.phone}</TableCell>
                                <TableCell>{item.email}</TableCell>
                                <TableCell className="truncate max-w-[150px]">{item.address}</TableCell>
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
                                            <DropdownMenuItem className="text-red-600" onClick={() => handleDeleteVendor((item._id || item.id) as string, item.name)}>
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
