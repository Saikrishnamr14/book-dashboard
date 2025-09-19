

/** * src/services/api.js
 * Centralized axios calls + normalization so both CrudCrud and json-server work.
 */

import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "https://crudcrud.com/api/51af6de0d28e4b669c9b2d536c81f015/books"

/**
 * Normalize a single book object so consumer can use `_id`.
 */
function normalizeBook(item) {
  if (!item) return item;
  // json-server uses `id`, crudcrud uses `_id`
  if (item.id && !item._id) item._id = String(item.id);
  return item;
}

/**
 * Normalize array
 */
function normalizeList(list) {
  if (!Array.isArray(list)) return list;
  return list.map(normalizeBook);
}

export const getBooks = async () => {
  const res = await axios.get(API_URL);
  return normalizeList(res.data);
};

export const getBook = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return normalizeBook(res.data);
};

export const addBook = async (book) => {
  const res = await axios.post(API_URL, book);
  // return created item (normalized)
  return normalizeBook(res.data);
};

export const updateBook = async (id, book) => {
  // CrudCrud requires the full object; json-server same (PUT)
  await axios.put(`${API_URL}/${id}`, book);
};

export const deleteBook = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};
