import { Category } from "@/types/category";

export function searchCategories(categories: Category[], search: string): Category[] {

  const normalizedSearch = search.trim().toLowerCase();

  if (!normalizedSearch) {

    return categories;

  }

  return categories.filter((category) => {

    const categoryName = category.name.toLowerCase();
    const categoryId = category.id.toLowerCase();

    return (
      categoryName.includes(normalizedSearch) ||
      categoryId.includes(normalizedSearch)
    )
  })
}