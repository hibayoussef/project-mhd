import { _axios } from "../../config/api/http-config";
import type {
  CategoryItem,
  CategoryProjectResponse,
  CategoryResponse
} from "../../types/category";

export const _CategoryApi = {
  getCategory: async (): Promise<CategoryItem[]> => {
    const res = await _axios.get<CategoryResponse>("/category");
    return res.data.data;
  },

  // async getCategoryProject(categoryId: number): Promise<CategoryProject> {
  async getCategoryProject(categoryId: number): Promise<any> {
    const res = await _axios.get<CategoryProjectResponse>(
      `/category/${categoryId}`
    );
    return res.data.data;
  },
};
