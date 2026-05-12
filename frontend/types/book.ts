import { Category } from "./category";

export type Book = {
  id: string;
  title: string;
  description?: string | null;
  author: string;
  categoryId: string;
  copies: number;
  price: number;
  category: Category;
}