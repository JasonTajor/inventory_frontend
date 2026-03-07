import apiClient from './axios';

export interface ProductIngredient {
    rawMaterial: string; // Reference to the ID of a Raw Material
    quantity: number;
}

export interface Product {
    _id: string; // MongoDB uses _id
    name: string;
    category: string | { _id: string; name: string };
    price: number;
    stock: number; // For backward compatibility / calculated value
    potentialStock: number; // Explicit calculated value
    totalCostOfGoods?: number;
    status: string;
    ingredients: ProductIngredient[];
}
export interface CreateProductDto {
    name: string;
    category: string;
    price: number;
    status: string;
    ingredients: ProductIngredient[];
    totalCostOfGoods?: number;
}

export const productsApi = {
    /** Fetch all products */
    getProducts: async (): Promise<Product[]> => {
        try {
            const response = await apiClient.get('/products');
            return response.data;
        } catch (error) {
            console.error("Failed to fetch products", error);
            throw error;
        }
    },

    /** Fetch a single product by ID */
    getProductById: async (id: string): Promise<Product> => {
        const response = await apiClient.get(`/products/${id}`);
        return response.data;
    },

    /** Create a new product (Includes dynamic ingredients payload) */
    createProduct: async (data: CreateProductDto): Promise<Product> => {
        const response = await apiClient.post('/products', data);
        return response.data;
    },

    /** Update an existing product */
    updateProduct: async (id: string, data: Partial<CreateProductDto>): Promise<Product> => {
        const response = await apiClient.put(`/products/${id}`, data);
        return response.data;
    },

    /** Delete a product */
    deleteProduct: async (id: string): Promise<void> => {
        await apiClient.delete(`/products/${id}`);
    }
};
