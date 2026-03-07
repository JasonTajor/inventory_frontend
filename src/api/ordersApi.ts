import apiClient from './axios';

export interface OrderItem {
    product: any;
    quantity: number;
    priceAtOrder: number;
}

export interface Order {
    _id: string;
    customerName: string;
    contactNumber: string;
    deliveryAddress: string;
    items: OrderItem[];
    totalAmount: number;
    status: string;
    orderDate: string;
    createdAt: string;
    fulfillmentStatus?: "In Stock" | "Can Manufacture" | "Insufficient Materials";
    missingMaterials?: string[];
}

export const ordersApi = {
    getAllOrders: async () => {
        const response = await apiClient.get<Order[]>('/orders');
        return response.data;
    },
    getOrderById: async (id: string) => {
        const response = await apiClient.get<Order>(`/orders/${id}`);
        return response.data;
    },
    updateOrderStatus: async (id: string, status: string) => {
        const response = await apiClient.patch<Order>(`/orders/${id}/status`, { status });
        return response.data;
    },
    createOrder: async (orderData: any) => {
        const response = await apiClient.post<Order>('/orders', orderData);
        return response.data;
    }
};
