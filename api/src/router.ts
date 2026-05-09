import { Router } from "express";

import { login } from "./controllers/auth.controller";

import { authenticate, authorizeRoles } from "./middleware/auth";

import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
} from "./controllers/user.controller";

import {
  getCategories,
  createCategory,
  getCategoryById,
  updateCategory,
  deleteCategory
} from "./controllers/category.controller";

import {
  getBooks,
  createBook,
  getBookById,
  updateBook,
  deleteBook
} from "./controllers/book.controller";

import {
  getLoans,
  createLoan,
  getLoanById,
  returnLoan,
  deleteLoan
} from "./controllers/loan.controller";

const router = Router();

router.post("/login", login);

// users - admin

router.get("/users", authenticate, authorizeRoles("admin"), getUsers);
router.get("/users/:id", authenticate, authorizeRoles("admin"), getUserById);
router.post("/users", authenticate, authorizeRoles("admin"), createUser);
router.put("/users/:id", authenticate, authorizeRoles("admin"), updateUser);
router.delete("/users/:id", authenticate, authorizeRoles("admin"), deleteUser);

// categories - admin

router.get("/categories", authenticate, authorizeRoles("admin"), getCategories);
router.get("/categories/:id", authenticate, authorizeRoles("admin"), getCategoryById);
router.post("/categories", authenticate, authorizeRoles("admin"), createCategory);
router.put("/categories/:id", authenticate, authorizeRoles("admin"), updateCategory);
router.delete("/categories/:id", authenticate, authorizeRoles("admin"), deleteCategory);

// books

router.get("/books", authenticate, authorizeRoles("admin", "client"), getBooks);
router.get("/books/:id", authenticate, authorizeRoles("admin", "client"), getBookById);
router.post("/books", authenticate, authorizeRoles("admin"), createBook);
router.put("/books/:id", authenticate, authorizeRoles("admin"), updateBook);
router.delete("/books/:id", authenticate, authorizeRoles("admin"), deleteBook);

// loans

router.get("/loans", authenticate, authorizeRoles("admin"), getLoans);
router.get("/loans/:id", authenticate, authorizeRoles("admin"), getLoanById);
router.post("/loans", authenticate, authorizeRoles("admin", "client"), createLoan);
router.put("/loans/:id/return", authenticate, authorizeRoles("admin"), returnLoan);
router.delete("/loans/:id", authenticate, authorizeRoles("admin"), deleteLoan);

export default router;