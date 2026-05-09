import { Book } from "@/types/book";

export function getTotalBooks(books: Book[]): number {

  return books.length;

}

export function getTotalCopies(books: Book[]): number {

  return books.reduce((total, book) => total + book.copies, 0);

}

export function getAveragePrice(books: Book[]): number {

  if (books.length === 0) {
    return 0;
  }

  const totalPrice = books.reduce((total, book) => total + book.price, 0);

  return totalPrice / books.length

}

export function getBookById(books: Book[], id: string): Book | undefined {

  return books.find((book) => book.id === id);

}

export function searchBooks(books: Book[], search: String): Book[] {

  const normalizedSearch = search.trim().toLowerCase();

  if(!normalizedSearch){

    return books;

  }

  return books.filter((book) => {
    const title = book.title.toLowerCase();
    const author = book.author.toLowerCase();
    const category = book.category.name.toLowerCase();

    return (
      title.includes(normalizedSearch) ||
      author.includes(normalizedSearch) ||
      category.includes(normalizedSearch)
    )

  })

}