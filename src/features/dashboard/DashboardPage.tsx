// src/features/dashboard/DashboardPage.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Bar, BarChart, CartesianGrid, LabelList, Pie, PieChart, RadialBar, RadialBarChart, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { TrendingUp, Package, Users, ShoppingCart, AlertCircle, DollarSign } from "lucide-react";

// --- DUMMY DATA ---
const barChartData = [
    { month: "Jan", sales: 186, target: 150 },
    { month: "Feb", sales: 305, target: 200 },
    { month: "Mar", sales: 237, target: 250 },
    { month: "Apr", sales: 73, target: 100 },
    { month: "May", sales: 209, target: 180 },
    { month: "Jun", sales: 214, target: 200 },
];

const pieChartData = [
    { category: "Pastries", amount: 275, fill: "hsl(var(--chart-1))" },
    { category: "Cakes", amount: 200, fill: "hsl(var(--chart-2))" },
    { category: "Breads", amount: 187, fill: "hsl(var(--chart-3))" },
    { category: "Muffins", amount: 173, fill: "hsl(var(--chart-4))" },
    { category: "Drinks", amount: 90, fill: "hsl(var(--chart-5))" },
];

const radialChartData = [
    { name: "Flour", utilization: 85, fill: "hsl(var(--chart-1))" },
    { name: "Sugar", utilization: 65, fill: "hsl(var(--chart-2))" },
    { name: "Butter", utilization: 40, fill: "hsl(var(--chart-3))" },
    { name: "Eggs", utilization: 92, fill: "hsl(var(--chart-4))" },
    { name: "Milk", utilization: 30, fill: "hsl(var(--chart-5))" },
];

const topProductsData = [
    { name: "Chocolate Muffin", category: "Muffin", orders: 342, revenue: "₱855.00" },
    { name: "Sourdough Loaf", category: "Bread", orders: 215, revenue: "₱1,505.00" },
    { name: "Strawberry Tart", category: "Pastry", orders: 189, revenue: "₱850.50" },
    { name: "Cheesecake Slice", category: "Cake", orders: 164, revenue: "₱820.00" },
    { name: "Croissant", category: "Pastry", orders: 156, revenue: "₱312.00" },
];

const topRepeatOrdersData = [
    { customer: "John Doe", totalOrders: 14, lastDate: "2024-03-01", spent: "₱450.00", status: "Active" },
    { customer: "Sarah Smith", totalOrders: 11, lastDate: "2024-03-05", spent: "₱320.50", status: "Active" },
    { customer: "Michael Brown", totalOrders: 8, lastDate: "2024-02-28", spent: "₱210.00", status: "Inactive" },
    { customer: "Emma Wilson", totalOrders: 7, lastDate: "2024-03-06", spent: "₱185.00", status: "Active" },
    { customer: "David Lee", totalOrders: 6, lastDate: "2024-02-15", spent: "₱150.75", status: "Inactive" },
];

// --- CHART CONFIGS ---
const barChartConfig = {
    sales: { label: "Sales count", color: "hsl(var(--chart-1))" },
} as any;

const pieChartConfig = {
    amount: { label: "Orders" },
    Pastries: { label: "Pastries", color: "hsl(var(--chart-1))" },
    Cakes: { label: "Cakes", color: "hsl(var(--chart-2))" },
    Breads: { label: "Breads", color: "hsl(var(--chart-3))" },
    Muffins: { label: "Muffins", color: "hsl(var(--chart-4))" },
    Drinks: { label: "Drinks", color: "hsl(var(--chart-5))" },
} as any;

const radialChartConfig = {
    utilization: { label: "Usage %" },
} as any;


export default function DashboardPage() {
    const summary = [
        { title: "Total Products", value: 16, icon: Package, color: "text-blue-500" },
        { title: "Total Raw Materials", value: 15, icon: ShoppingCart, color: "text-green-500" },
        { title: "Total Suppliers", value: 10, icon: Users, color: "text-purple-500" },
        { title: "Orders Today", value: 24, icon: TrendingUp, color: "text-amber-500" },
        { title: "Low Stock Items", value: 9, icon: AlertCircle, color: "text-red-500" },
        { title: "Inventory Value", value: "₱12,450", icon: DollarSign, color: "text-emerald-500" },
    ];

    return (
        <div className="p-4 w-full flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-semibold mb-2">Dashboard Overview</h1>
                <p className="text-sm text-muted-foreground">Welcome back! Here's what's happening today.</p>
            </div>

            {/* Summary KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {summary.map((item) => (
                    <Card key={item.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-xs font-medium text-muted-foreground">{item.title}</CardTitle>
                            <item.icon className={`h-4 w-4 ${item.color}`} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{item.value}</div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Custom Label Bar Chart */}
                <Card>
                    <CardHeader>
                        <CardTitle>Monthly Sales Volume</CardTitle>
                        <CardDescription>January - June 2024</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ChartContainer config={barChartConfig} className="min-h-[250px] w-full">
                            <BarChart data={barChartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                                <CartesianGrid vertical={false} />
                                <XAxis
                                    dataKey="month"
                                    tickLine={false}
                                    tickMargin={10}
                                    axisLine={false}
                                    tickFormatter={(value) => value.slice(0, 3)}
                                />
                                <YAxis tickLine={false} axisLine={false} tickMargin={10} />
                                <ChartTooltip content={<ChartTooltipContent />} />
                                <Bar dataKey="sales" fill="var(--chart-2)" radius={[4, 4, 0, 0]}>
                                    <LabelList dataKey="sales" position="top" className="fill-foreground font-semibold" />
                                </Bar>
                            </BarChart>
                        </ChartContainer>
                    </CardContent>
                </Card>

                {/* Pie Chart */}
                <Card className="flex flex-col">
                    <CardHeader className="items-center pb-0">
                        <CardTitle>Sales by Category</CardTitle>
                        <CardDescription>
                            Distribution of ordered products by type
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="flex-1 pb-0">
                        <ChartContainer
                            config={pieChartConfig}
                            className="mx-auto aspect-square max-h-[700px] w-full"
                        >
                            <PieChart>
                                <ChartTooltip
                                    cursor={false}
                                    content={<ChartTooltipContent hideLabel />}
                                />

                                <Pie
                                    data={pieChartData}
                                    dataKey="amount"
                                    nameKey="category"
                                    innerRadius={110}
                                    outerRadius={180}
                                    paddingAngle={4}
                                />
                            </PieChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
            </div>

            {/* Charts & Tables Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Radial Grid Chart */}
                <Card className="col-span-1 lg:col-span-1 flex flex-col">
                    <CardHeader className="items-center pb-0">
                        <CardTitle>Raw Material Utilization</CardTitle>
                        <CardDescription>Target burn rate vs Current (%)</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 pb-0">
                        <ChartContainer config={radialChartConfig} className="mx-auto aspect-square max-h-[250px]">
                            <RadialBarChart data={radialChartData} innerRadius={30} outerRadius={110} barSize={10}>
                                <RadialBar
                                    background
                                    dataKey="utilization"
                                    cornerRadius={5}
                                />
                                <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                            </RadialBarChart>
                        </ChartContainer>
                    </CardContent>
                    <div className="px-6 pb-6 text-sm text-center text-muted-foreground flex flex-col gap-1">
                        <div className="flex items-center justify-center gap-2">
                            <TrendingUp className="h-4 w-4 text-primary" />
                            <span className="font-medium text-foreground">Eggs</span> has highest burn rate (92%)
                        </div>
                        <div>Maintain higher stock to avoid shortage.</div>
                    </div>
                </Card>

                {/* Tables Grid */}
                <div className="col-span-1 lg:col-span-2 grid grid-cols-1 gap-6">
                    {/* Top Products Table */}
                    <Card>
                        <CardHeader className="py-4">
                            <CardTitle className="text-lg">Top Most Ordered Products</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <Table>
                                <TableHeader className="bg-muted/50">
                                    <TableRow>
                                        <TableHead className="pl-6">Product</TableHead>
                                        <TableHead>Category</TableHead>
                                        <TableHead className="text-right">Orders</TableHead>
                                        <TableHead className="text-right pr-6">Revenue</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {topProductsData.map((item) => (
                                        <TableRow key={item.name}>
                                            <TableCell className="pl-6 font-medium">{item.name}</TableCell>
                                            <TableCell>{item.category}</TableCell>
                                            <TableCell className="text-right">{item.orders}</TableCell>
                                            <TableCell className="text-right pr-6">{item.revenue}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>

                    {/* Top Customers Table */}
                    <Card>
                        <CardHeader className="py-4">
                            <CardTitle className="text-lg">Top Repeatable Orders (Loyalty)</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <Table>
                                <TableHeader className="bg-muted/50">
                                    <TableRow>
                                        <TableHead className="pl-6">Customer</TableHead>
                                        <TableHead className="text-right">Total Orders</TableHead>
                                        <TableHead className="text-right">Total Spent</TableHead>
                                        <TableHead className="text-right pr-6">Last Order</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {topRepeatOrdersData.map((item) => (
                                        <TableRow key={item.customer}>
                                            <TableCell className="pl-6 font-medium">
                                                <div className="flex flex-col">
                                                    <span>{item.customer}</span>
                                                    <span className={`text-[10px] uppercase font-bold ${item.status === 'Active' ? 'text-green-500' : 'text-gray-400'}`}>{item.status}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-right font-medium">{item.totalOrders}</TableCell>
                                            <TableCell className="text-right">{item.spent}</TableCell>
                                            <TableCell className="text-right text-muted-foreground pr-6">{item.lastDate}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}