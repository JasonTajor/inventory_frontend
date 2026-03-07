import apiClient from './axios';

export interface Vendor {
    _id: string; // MongoDB uses _id
    id?: string; // Optional if we want to support both
    name: string;
    contactPerson: string;
    phone: string;
    email: string;
    address: string;
    status: string;
}

export interface CreateVendorDto {
    name: string;
    contactPerson: string;
    phone: string;
    email: string;
    address: string;
    status: string;
}

export const vendorsApi = {
    /** Fetch all vendors */
    getVendors: async (): Promise<Vendor[]> => {
        try {
            const response = await apiClient.get('/vendors');
            return response.data;
        } catch (error) {
            console.error("Failed to fetch vendors", error);
            throw error;
        }
    },

    /** Fetch a single vendor by ID */
    getVendorById: async (id: string): Promise<Vendor> => {
        const response = await apiClient.get(`/vendors/${id}`);
        return response.data;
    },

    /** Create a new vendor */
    createVendor: async (data: CreateVendorDto): Promise<Vendor> => {
        const response = await apiClient.post('/vendors', data);
        return response.data;
    },

    /** Update an existing vendor */
    updateVendor: async (id: string, data: Partial<CreateVendorDto>): Promise<Vendor> => {
        const response = await apiClient.put(`/vendors/${id}`, data);
        return response.data;
    },

    /** Delete a vendor */
    deleteVendor: async (id: string): Promise<void> => {
        await apiClient.delete(`/vendors/${id}`);
    }
};
