export type OrderStage = "New" | "Preparing" | "Packing" | "On Hold" | "For Delivery" | "Delivered";

export interface Order {
    orderId: string;
    customer: string;
    product: string;
    quantity: number;
    total: number;
    status: string;
    stage: OrderStage;
    date: string;
    originalId?: string;
    fulfillmentStatus?: "In Stock" | "Can Manufacture" | "Insufficient Materials";
    missingMaterials?: string[];
}

export const STAGE_TO_STATUS: Record<OrderStage, string> = {
    "New": "Pending",
    "Preparing": "Preparing",
    "Packing": "Packing",
    "On Hold": "On Hold",
    "For Delivery": "For Delivery",
    "Delivered": "Delivered"
};

export const MOCK_ORDERS: Order[] = [
    { orderId: "ORD-7A2F", customer: "Maria Santos", product: "Chocolate Muffin", quantity: 10, total: 25, status: "Delivered", stage: "For Delivery", date: "2026-03-01" },
    { orderId: "ORD-9B3E", customer: "Juan Dela Cruz", product: "Red Velvet Cupcake", quantity: 5, total: 17.5, status: "Pending", stage: "New", date: "2026-03-02" },
    { orderId: "ORD-1C4D", customer: "Ana Reyes", product: "Vanilla Cupcake", quantity: 12, total: 36, status: "Delivered", stage: "For Delivery", date: "2026-03-02" },
    { orderId: "ORD-8D5C", customer: "Pedro Lopez", product: "Blueberry Muffin", quantity: 8, total: 20, status: "Preparing", stage: "Preparing", date: "2026-03-03" },
    { orderId: "ORD-6E6B", customer: "Luis Fernandez", product: "Double Choco Muffin", quantity: 3, total: 9, status: "Pending", stage: "New", date: "2026-03-03" },
    { orderId: "ORD-2F7A", customer: "Carmen Garcia", product: "Carrot Cake", quantity: 1, total: 15, status: "Delivered", stage: "For Delivery", date: "2026-03-03" },
    { orderId: "ORD-0A89", customer: "Rosa Diaz", product: "Strawberry Tart", quantity: 6, total: 27, status: "Packing", stage: "Packing", date: "2026-03-04" },
    { orderId: "ORD-5B98", customer: "Miguel Silva", product: "Croissant", quantity: 20, total: 40, status: "Pending", stage: "New", date: "2026-03-04" },
    { orderId: "ORD-3C07", customer: "Elena Suarez", product: "Lemon Pound Cake", quantity: 2, total: 24, status: "Delivered", stage: "For Delivery", date: "2026-03-04" },
    { orderId: "ORD-1D16", customer: "Ricardo Gomez", product: "Cinnamon Roll", quantity: 15, total: 45, status: "Preparing", stage: "Preparing", date: "2026-03-05" },
    { orderId: "ORD-9E25", customer: "Sofia Torres", product: "Almond Croissant", quantity: 10, total: 35, status: "Pending", stage: "New", date: "2026-03-05" },
    { orderId: "ORD-7F34", customer: "Jorge Navarro", product: "Apple Pie", quantity: 1, total: 14, status: "Delivered", stage: "For Delivery", date: "2026-03-05" },
    { orderId: "ORD-5A43", customer: "Lucia Vargas", product: "Cheesecake Slice", quantity: 4, total: 20, status: "Packing", stage: "Packing", date: "2026-03-05" },
    { orderId: "ORD-3B52", customer: "Victor Ramos", product: "Banana Bread", quantity: 5, total: 30, status: "Delivered", stage: "For Delivery", date: "2026-03-06" },
    { orderId: "ORD-1C61", customer: "Isabella Castro", product: "Sourdough Loaf", quantity: 3, total: 21, status: "Pending", stage: "New", date: "2026-03-06" },
    { orderId: "ORD-9D70", customer: "Fernando Castillo", product: "Pecan Pie", quantity: 2, total: 32, status: "Preparing", stage: "Preparing", date: "2026-03-06" },
    { orderId: "ORD-7E89", customer: "Patricia Romero", product: "Vanilla Cupcake", quantity: 20, total: 60, status: "Pending", stage: "New", date: "2026-03-06" },
    { orderId: "ORD-5F98", customer: "Robert Wilson", product: "Baguette", quantity: 2, total: 12.5, status: "Delivered", stage: "For Delivery", date: "2026-03-07" },
    { orderId: "ORD-3A07", customer: "Linda Moore", product: "Donut Glazed", quantity: 12, total: 18, status: "Pending", stage: "New", date: "2026-03-07" },
    { orderId: "ORD-1B16", customer: "James Taylor", product: "Eclair", quantity: 4, total: 22, status: "For Delivery", stage: "For Delivery", date: "2026-03-07" },
];
