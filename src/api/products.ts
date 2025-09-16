import axios from 'axios';

// 创建 axios 实例
const apiClient = axios.create({
  baseURL: 'https://fakestoreapi.com', // 使用假数据 API 作为示例
  timeout: 10000,
});

// 产品类型定义
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

// 获取所有产品
export const getProducts = async (): Promise<Product[]> => {
  try {
    const response = await apiClient.get<Product[]>('/products');
    return response.data;
  } catch (error) {
    console.error('获取产品列表失败:', error);
    throw error;
  }
};

// 根据 ID 获取单个产品
export const getProductById = async (id: number): Promise<Product> => {
  try {
    const response = await apiClient.get<Product>(`/products/${id}`);
    return response.data;
  } catch (error) {
    console.error('获取产品详情失败:', error);
    throw error;
  }
};

// 根据分类获取产品
export const getProductsByCategory = async (category: string): Promise<Product[]> => {
  try {
    const response = await apiClient.get<Product[]>(`/products/category/${category}`);
    return response.data;
  } catch (error) {
    console.error('获取分类产品失败:', error);
    throw error;
  }
};

// 获取所有分类
export const getCategories = async (): Promise<string[]> => {
  try {
    const response = await apiClient.get<string[]>('/products/categories');
    return response.data;
  } catch (error) {
    console.error('获取分类列表失败:', error);
    throw error;
  }
};

// 模拟延迟函数（用于演示加载状态）
export const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
