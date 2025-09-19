/**
 * src/pages/LibraryPage.js
 * Browse all books in a card grid (no pagination).
 */

import React from "react";
import { Row, Col, Spin } from "antd"; // ✅ Added Spin for loading state
import { useBooks } from "../hooks/useBooks";
import BookCard from "../components/BookCard";


export default function LibraryPage() {
  const { data: books = [], isLoading } = useBooks();

  if (isLoading) return <div style={{ textAlign: "center", marginTop: 80 }}><Spin /></div>;

  return (
    <div>
      <h2>Library</h2>
      <Row gutter={[16, 16]}>
        {books.map((b) => (
          <Col xs={24} sm={12} md={8} lg={6} key={b._id}>
            <BookCard book={b} />
          </Col>
        ))}
      </Row>
    </div>
  );
}
