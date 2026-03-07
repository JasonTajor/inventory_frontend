import apiClient from './axios';

export interface RawMaterial {
    _id: string | null | undefined;
    id: string; // Database ID (often UUID or numeric)
    name: string;
    unit: string;
    stock: number;
    vendor: string; // Vendor ID string linked to the Vendors collection
    costPrice: number;
}

export interface CreateRawMaterialDto {
    name: string;
    unit: string;
    stock: number;
    vendor: string;
    costPrice: number;
}

export const rawMaterialsApi = {
    /** Fetch all raw materials */
    getRawMaterials: async (): Promise<RawMaterial[]> => {
        const response = await apiClient.get('/raw-materials');
        return response.data;
    },

    /** Fetch a single raw material by ID */
    getRawMaterialById: async (id: string): Promise<RawMaterial> => {
        const response = await apiClient.get(`/raw-materials/${id}`);
        return response.data;
    },

    /** Create a new raw material */
    createRawMaterial: async (data: CreateRawMaterialDto): Promise<RawMaterial> => {
        const response = await apiClient.post('/raw-materials', data);
        return response.data;
    },

    /** Update an existing raw material */
    updateRawMaterial: async (id: string, data: Partial<CreateRawMaterialDto>): Promise<RawMaterial> => {
        const response = await apiClient.put(`/raw-materials/${id}`, data);
        return response.data;
    },

    /** Delete a raw material */
    deleteRawMaterial: async (id: string): Promise<void> => {
        await apiClient.delete(`/raw-materials/${id}`);
    }
};
