import { useSuspenseQuery } from "@tanstack/react-query";
import { getCategories } from "../api/category.api";


export function useCategories() {
  return useSuspenseQuery({
    queryKey: ["admin", "categories"],
    queryFn: getCategories
  })
}
