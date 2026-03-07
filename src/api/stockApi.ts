import apiClient from './axios';

export interface StockMovement {
    id: string;
    itemType: "RawMaterial" | "Product";
    itemId: string;
    itemName: string;
    changeType: "Addition" | "Deduction" | "Adjustment" | "Replenishment";
    quantity: number;
    previousStock: number;
    newStock: number;
    reference: string;
    notes: string;
    timestamp: string;
}

export interface ReplenishmentItem {
    id: string;
    name: string;
    unit: string;
    currentStock: number;
    reorderPoint: number;
    minStock: number;
    vendor: string;
    status: "Critical" | "Reorder Needed";
}

export interface InventorySummaryItem {
    id: string;
    item: string;
    type: string;
    quantity: number;
    unit: string;
    minStock: number;
    status: string;
}

export const stockApi = {
    getInventorySummary: async () => {
        const response = await apiClient.get<InventorySummaryItem[]>('/stock/summary');
        return response.data;
    },
    getReplenishmentList: async () => {
        const response = await apiClient.get<ReplenishmentItem[]>('/stock/replenishment');
        return response.data;
    },
    getStockHistory: async () => {
        const response = await apiClient.get<StockMovement[]>('/stock/movement');
        return response.data;
    },
    adjustStock: async (data: {
        itemType: string;
        itemId: string;
        quantity: number;
        changeType: string;
        notes?: string;
    }) => {
        const response = await apiClient.post('/stock/adjust', data);
        return response.data;
    }
};
