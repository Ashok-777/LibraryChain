import { MOCK_BOOKS, MOCK_TRANSACTIONS } from '@/constants/mockData';
import type { Book, Transaction } from '@/types';

const BOOKS_STORAGE_KEY = 'librarychain_books';
const TRANSACTIONS_STORAGE_KEY = 'librarychain_transactions';

// Initialize storage with mock data if empty
function initializeStorage() {
  if (!localStorage.getItem(BOOKS_STORAGE_KEY)) {
    localStorage.setItem(BOOKS_STORAGE_KEY, JSON.stringify(MOCK_BOOKS));
  }
  if (!localStorage.getItem(TRANSACTIONS_STORAGE_KEY)) {
    localStorage.setItem(TRANSACTIONS_STORAGE_KEY, JSON.stringify(MOCK_TRANSACTIONS));
  }
}

export function getAllBooks(): Book[] {
  initializeStorage();
  const stored = localStorage.getItem(BOOKS_STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function getBookById(id: string): Book | null {
  const books = getAllBooks();
  return books.find(b => b.id === id) || null;
}

export function getBookByBarcode(barcode: string): Book | null {
  const books = getAllBooks();
  return books.find(b => b.barcode === barcode) || null;
}

export function searchBooks(query: string): Book[] {
  const books = getAllBooks();
  const lowerQuery = query.toLowerCase();
  
  return books.filter(book =>
    book.title.toLowerCase().includes(lowerQuery) ||
    book.author.toLowerCase().includes(lowerQuery) ||
    book.category.toLowerCase().includes(lowerQuery) ||
    book.isbn.includes(lowerQuery)
  );
}

export function getBooksByCategory(category: string): Book[] {
  const books = getAllBooks();
  return books.filter(b => b.category === category);
}

export function addBook(book: Book): void {
  const books = getAllBooks();
  books.push(book);
  localStorage.setItem(BOOKS_STORAGE_KEY, JSON.stringify(books));
}

export function updateBook(id: string, updates: Partial<Book>): void {
  const books = getAllBooks();
  const index = books.findIndex(b => b.id === id);
  if (index !== -1) {
    books[index] = { ...books[index], ...updates };
    localStorage.setItem(BOOKS_STORAGE_KEY, JSON.stringify(books));
  }
}

export function getAllTransactions(): Transaction[] {
  initializeStorage();
  const stored = localStorage.getItem(TRANSACTIONS_STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function getTransactionsByUser(userId: string): Transaction[] {
  const transactions = getAllTransactions();
  return transactions.filter(t => t.userId === userId);
}

export function getActiveTransactionsByUser(userId: string): Transaction[] {
  const transactions = getTransactionsByUser(userId);
  return transactions.filter(t => t.status === 'active' || t.status === 'overdue');
}

export function addTransaction(transaction: Transaction): void {
  const transactions = getAllTransactions();
  transactions.push(transaction);
  localStorage.setItem(TRANSACTIONS_STORAGE_KEY, JSON.stringify(transactions));
}

export function updateTransaction(id: string, updates: Partial<Transaction>): void {
  const transactions = getAllTransactions();
  const index = transactions.findIndex(t => t.id === id);
  if (index !== -1) {
    transactions[index] = { ...transactions[index], ...updates };
    localStorage.setItem(TRANSACTIONS_STORAGE_KEY, JSON.stringify(transactions));
  }
}

export function issueBook(userId: string, userName: string, bookId: string): { success: boolean; message: string } {
  const book = getBookById(bookId);
  if (!book) {
    return { success: false, message: 'Book not found' };
  }
  
  if (book.availableQuantity <= 0) {
    return { success: false, message: 'Book is not available' };
  }
  
  // Check if user already has 5 books
  const activeTransactions = getActiveTransactionsByUser(userId);
  if (activeTransactions.length >= 5) {
    return { success: false, message: 'You have reached the maximum limit of 5 books' };
  }
  
  // Create transaction
  const issueDate = new Date();
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + 14); // 2 weeks loan period
  
  const transaction: Transaction = {
    id: `TXN${Date.now()}`,
    userId,
    userName,
    bookId: book.id,
    bookTitle: book.title,
    bookBarcode: book.barcode,
    issueDate: issueDate.toISOString(),
    dueDate: dueDate.toISOString(),
    returnDate: null,
    status: 'active',
    fine: 0,
    renewalCount: 0,
    blockchainHash: `0x${Math.random().toString(16).substring(2, 66)}`,
  };
  
  addTransaction(transaction);
  
  // Update book availability
  updateBook(bookId, {
    availableQuantity: book.availableQuantity - 1,
  });
  
  return { success: true, message: 'Book issued successfully' };
}

export function returnBook(transactionId: string): { success: boolean; message: string } {
  const transactions = getAllTransactions();
  const transaction = transactions.find(t => t.id === transactionId);
  
  if (!transaction) {
    return { success: false, message: 'Transaction not found' };
  }
  
  if (transaction.status === 'returned') {
    return { success: false, message: 'Book already returned' };
  }
  
  const book = getBookById(transaction.bookId);
  if (!book) {
    return { success: false, message: 'Book not found' };
  }
  
  // Update transaction
  updateTransaction(transactionId, {
    returnDate: new Date().toISOString(),
    status: 'returned',
  });
  
  // Update book availability
  updateBook(book.id, {
    availableQuantity: book.availableQuantity + 1,
  });
  
  return { success: true, message: 'Book returned successfully' };
}

export function renewBook(transactionId: string): { success: boolean; message: string } {
  const transactions = getAllTransactions();
  const transaction = transactions.find(t => t.id === transactionId);
  
  if (!transaction) {
    return { success: false, message: 'Transaction not found' };
  }
  
  if (transaction.status !== 'active') {
    return { success: false, message: 'Only active loans can be renewed' };
  }
  
  if (transaction.renewalCount >= 2) {
    return { success: false, message: 'Maximum renewal limit (2) reached' };
  }
  
  // Extend due date by 14 days
  const newDueDate = new Date(transaction.dueDate);
  newDueDate.setDate(newDueDate.getDate() + 14);
  
  updateTransaction(transactionId, {
    dueDate: newDueDate.toISOString(),
    renewalCount: transaction.renewalCount + 1,
  });
  
  return { success: true, message: 'Book renewed successfully' };
}

export function deleteBook(bookId: string): { success: boolean; message: string } {
  const books = getAllBooks();
  const book = books.find(b => b.id === bookId);
  
  if (!book) {
    return { success: false, message: 'Book not found' };
  }
  
  // Check if book is currently issued
  const activeTransactions = getAllTransactions().filter(
    t => t.bookId === bookId && (t.status === 'active' || t.status === 'overdue')
  );
  
  if (activeTransactions.length > 0) {
    return { success: false, message: 'Cannot delete book with active loans' };
  }
  
  const updatedBooks = books.filter(b => b.id !== bookId);
  localStorage.setItem(BOOKS_STORAGE_KEY, JSON.stringify(updatedBooks));
  
  return { success: true, message: 'Book deleted successfully' };
}
