import apiClient from './axios';

export interface BOMIngredient {
    rmId: string;
    name: string;
    unit: string;
    quantity: number;
    available: number;
}

export interface BOM {
    productId: string;
    productName: string;
    category: string;
    ingredients: BOMIngredient[];
    currentStock: number;
    status: string;
}

export interface MRPRequirement {
    id: string;
    name: string;
    unit: string;
    category: string;
    required: number;
    available: number;
    shortage: number;
    status: "Sufficient" | "Shortage";
    orders: {
        orderId: string;
        customer: string;
        productName: string;
        qty: number;
    }[];
}

export interface CalculationResult {
    canBuild: boolean;
    breakdown: {
        productName: string;
        requestedQty: number;
        details: {
            rmName: string;
            needed: number;
            available: number;
            shortage: number;
        }[];
    }[];
    missingMaterials: {
        name: string;
        needed: number;
        available: number;
        shortage: number;
    }[];
}

export const productionApi = {
    getAllBOMs: async () => {
        const response = await apiClient.get<BOM[]>('/production/bom');
        return response.data;
    },
    getMRPReport: async () => {
        const response = await apiClient.get<MRPRequirement[]>('/production/mrp');
        return response.data;
    },
    calculatePotentialBuilds: async (products: { productId: string; quantity: number }[]) => {
        const response = await apiClient.post<CalculationResult>('/production/calculate', { products });
        return response.data;
    }
};
