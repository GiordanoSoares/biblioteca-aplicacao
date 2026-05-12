import { Loan } from "@/types/loan";

export function searchLoans(loans: Loan[], search: string): Loan[] {
  const normalizedSearch = search.trim().toLowerCase();

  if (!normalizedSearch) {
    return loans;
  }

  return loans.filter((loan) => {
    const bookTitle = loan.book.title.toLowerCase();
    const userName = loan.user.name.toLowerCase();
    const userEmail = loan.user.email.toLowerCase();
    const categoryName = loan.book.category.name.toLowerCase();
    const status = loan.isActive ? "ativo" : "finalizado";

    return (
      bookTitle.includes(normalizedSearch) ||
      userName.includes(normalizedSearch) ||
      userEmail.includes(normalizedSearch) ||
      categoryName.includes(normalizedSearch) ||
      status.includes(normalizedSearch)
    );
  });
}