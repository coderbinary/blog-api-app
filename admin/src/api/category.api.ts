import apiRequest from "../lib/api";
import type { CategoryResponse } from "../types";


export function getCategories() {
  return apiRequest<CategoryResponse>("/admin/categories");
}