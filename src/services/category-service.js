import { apiClient } from "../lib/app-axios";

export async function getAllCategories() {
  return (await apiClient.get("category")).data;
}
