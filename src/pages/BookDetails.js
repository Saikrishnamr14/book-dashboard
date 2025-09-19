/**
 * src/pages/BookDetails.js
 * Shows detailed info for a single book.
 */

import React from "react";
import { useParams } from "react-router-dom";
import { Card, Spin } from "antd"; // ✅ Added Spin
import { useBook } from "../hooks/useBooks";


export default function BookDetails() {
  const { id } = useParams();
  const { data: book, isLoading, isError } = useBook(id);

  if (isLoading) return <div style={{ textAlign: "center", marginTop: 80 }}><Spin /></div>;
  if (isError) return <p style={{ color: "red" }}>Error loading book</p>;
  if (!book) return <p>Book not found</p>;

  return (
    <Card title={book.title} style={{ maxWidth: 720, margin: "0 auto" }}>
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Genre:</strong> {book.genre}</p>
      <p><strong>Year:</strong> {book.year}</p>
      <p><strong>Status:</strong> {book.status}</p>
      {book.coverUrl && <img src={book.coverUrl} alt="cover" style={{ maxWidth: "100%", marginTop: 12 }} />}
    </Card>
  );
}
