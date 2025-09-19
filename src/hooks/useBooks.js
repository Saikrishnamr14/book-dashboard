/**
 * src/hooks/useBooks.js
 * Custom React Query hooks for books (list, single, add, update, delete).
 */

import { useQuery, useMutation, useQueryClient } from "react-query";
import { getBooks, getBook, addBook, updateBook, deleteBook } from "../services/api";

/** Fetch all books */
export const useBooks = () => {
  return useQuery("books", getBooks, { staleTime: 1000 * 60 * 2 });
};

/** Fetch single book by id */
export const useBook = (id) => {
  return useQuery(["book", id], () => getBook(id), { enabled: !!id });
};

/** Add book */
export const useAddBook = () => {
  const qc = useQueryClient();
  return useMutation(addBook, {
    onSuccess: () => qc.invalidateQueries("books"),
  });
};

/** Update book */
export const useUpdateBook = () => {
  const qc = useQueryClient();
  return useMutation(({ id, data }) => updateBook(id, data), {
    onSuccess: () => qc.invalidateQueries("books"),
  });
};

/** Delete book */
export const useDeleteBook = () => {
  const qc = useQueryClient();
  return useMutation((id) => deleteBook(id), {
    onSuccess: () => qc.invalidateQueries("books"),
  });
};
