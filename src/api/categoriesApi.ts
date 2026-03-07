import apiClient from './axios';

export interface Category {
    _id: string;
    name: string;
    description?: string;
    status: 'Active' | 'Inactive';
    createdAt?: string;
    updatedAt?: string;
}

export interface CreateCategoryDto {
    name: string;
    description?: string;
    status?: 'Active' | 'Inactive';
}

export const categoriesApi = {
    /** Fetch all categories */
    getCategories: async (): Promise<Category[]> => {
        try {
            const response = await apiClient.get('/categories');
            return response.data;
        } catch (error) {
            console.error("Failed to fetch categories", error);
            throw error;
        }
    },

    /** Fetch a single category by ID */
    getCategoryById: async (id: string): Promise<Category> => {
        const response = await apiClient.get(`/categories/${id}`);
        return response.data;
    },

    /** Create a new category */
    createCategory: async (data: CreateCategoryDto): Promise<Category> => {
        const response = await apiClient.post('/categories', data);
        return response.data;
    },

    /** Update an existing category */
    updateCategory: async (id: string, data: Partial<CreateCategoryDto>): Promise<Category> => {
        const response = await apiClient.put(`/categories/${id}`, data);
        return response.data;
    },

    /** Delete a category */
    deleteCategory: async (id: string): Promise<void> => {
        await apiClient.delete(`/categories/${id}`);
    }
};
