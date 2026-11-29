import axiosService from "../api/axiosService";


// PRODUCT APIs


// Get all products
export const getAllProductsApi = async () => {
    return await axiosService("GET", "/productdetails");
};

// Get single product by ID
export const getSingleProductApi = async (id) => {
    return await axiosService("GET", `/productdetails/${id}`);
};



// PURCHASE HISTORY APIs


// Save completed purchase
export const savePurchaseApi = async (orderData) => {
    return await axiosService("POST", "/download", orderData);
};

// Get all purchase history
export const getPurchaseHistoryApi = async () => {
    return await axiosService("GET", "/download");
};

// Get single purchase by ID
export const getSinglePurchaseApi = async (id) => {
    return await axiosService("GET", `/download/${id}`);
};