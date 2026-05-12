import { Book } from "@/types/book";

export type LoanUser = {
  id: string;
  name: string;
  email: string;
  role: string;
};

export type Loan = {
  id: string;
  userId: string;
  bookId: string;
  isActive: boolean;
  startDate: string;
  endDate: string;
  returnedAt: string | null;
  user: LoanUser;
  book: Book;
};