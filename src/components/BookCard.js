/**
 * src/components/BookCard.js
 * Reusable card used in grid view.
 */

import React from "react";
import { Card, Tag, Button, Space } from "antd"; // ✅ Added Tag + Space
import { Link } from "react-router-dom";


export default function BookCard({ book, onDelete }) {
  const cover = book.coverUrl || "https://via.placeholder.com/200x260?text=Book+Cover";

  return (
    <Card
      hoverable
      cover={<img src={cover} alt="cover" style={{ height: 260, objectFit: "cover" }} />}
      title={<Link to={`/books/${book._id}`}>{book.title}</Link>}
      extra={<Tag color={book.status === "Available" ? "green" : "red"}>{book.status}</Tag>}
    >
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Genre:</strong> {book.genre}</p>
      <p><strong>Year:</strong> {book.year}</p>

      <Space>
        <Link to={`/books/${book._id}`}><Button>View</Button></Link>
        <Link to={`/books/edit/${book._id}`}><Button type="primary">Edit</Button></Link>
        <Button danger onClick={() => onDelete && onDelete(book._id)}>Delete</Button>
      </Space>
    </Card>
  );
}
