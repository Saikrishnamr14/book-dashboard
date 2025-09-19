/**
 * src/pages/HomePage.js
 * Dashboard: grid/table toggle, search, filters, pagination.
 */

import React, { useMemo, useState } from "react";
import { Row, Col, Table, Input, Select, Space, Button, Spin, Pagination } from "antd"; // ✅ All used components included
import { useBooks, useDeleteBook } from "../hooks/useBooks";
import BookCard from "../components/BookCard";
import { toast } from "react-toastify";


const { Search } = Input;
const { Option } = Select;

export default function HomePage() {
  const { data: books = [], isLoading, error } = useBooks();
  const deleteMutation = useDeleteBook();

  const [view, setView] = useState("grid"); // 'grid' | 'table'
  const [query, setQuery] = useState("");
  const [genreFilter, setGenreFilter] = useState(null);
  const [statusFilter, setStatusFilter] = useState(null);
  const [page, setPage] = useState(1);

  const itemsPerPage = 10;

  const filtered = useMemo(() => {
    return books.filter((b) => {
      const q = query.trim().toLowerCase();
      const matchesQ = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
      const matchesGenre = !genreFilter || b.genre === genreFilter;
      const matchesStatus = !statusFilter || b.status === statusFilter;
      return matchesQ && matchesGenre && matchesStatus;
    });
  }, [books, query, genreFilter, statusFilter]);

  const displayed = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return filtered.slice(start, start + itemsPerPage);
  }, [filtered, page]);

  const handleDelete = (id) => {
    if (!window.confirm("Delete this book?")) return;
    deleteMutation.mutate(id, {
      onSuccess: () => toast.success("Book deleted"),
      onError: () => toast.error("Delete failed"),
    });
  };

  // table columns
  const columns = [
    { title: "Title", dataIndex: "title", key: "title", render: (t, r) => <a href={`/books/${r._id}`}>{t}</a> },
    { title: "Author", dataIndex: "author", key: "author" },
    { title: "Genre", dataIndex: "genre", key: "genre" },
    { title: "Year", dataIndex: "year", key: "year" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (s) => <span style={{ color: s === "Available" ? "green" : "#d0463f" }}>{s}</span>,
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <a href={`/books/${record._id}`}>View</a>
          <a href={`/books/edit/${record._id}`}>Edit</a>
          <Button size="small" danger onClick={() => handleDelete(record._id)}>Delete</Button>
        </Space>
      ),
    },
  ];

  if (isLoading) return <div style={{ textAlign: "center", marginTop: 80 }}><Spin size="large" /></div>;
  if (error) return <p style={{ color: "red" }}>Error loading books</p>;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, gap: 12 }}>
        <div style={{ display: "flex", gap: 12 }}>
          <Search placeholder="Search by title or author" onSearch={(val) => { setQuery(val); setPage(1); }} enterButton allowClear style={{ width: 360 }} />
          <Select placeholder="Genre" allowClear style={{ width: 160 }} onChange={(v) => { setGenreFilter(v); setPage(1); }}>
            {/* Add genre options dynamically if you prefer */}
            <Option value="Fiction">Fiction</Option>
            <Option value="Non-Fiction">Non-Fiction</Option>
            <Option value="Sci-Fi">Sci-Fi</Option>
          </Select>
          <Select placeholder="Status" allowClear style={{ width: 140 }} onChange={(v) => { setStatusFilter(v); setPage(1); }}>
            <Option value="Available">Available</Option>
            <Option value="Issued">Issued</Option>
          </Select>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <Button onClick={() => setView("grid")} type={view === "grid" ? "primary" : "default"}>Grid</Button>
          <Button onClick={() => setView("table")} type={view === "table" ? "primary" : "default"}>Table</Button>
        </div>
      </div>

      {view === "grid" ? (
        <Row gutter={[16, 16]}>
          {displayed.map((book) => (
            <Col xs={24} sm={12} md={8} lg={6} key={book._id}>
              <BookCard book={book} onDelete={handleDelete} />
            </Col>
          ))}
        </Row>
      ) : (
        <Table
          columns={columns}
          dataSource={displayed}
          rowKey="_id"
          pagination={false}
          bordered
        />
      )}

      <div style={{ marginTop: 16, textAlign: "center" }}>
        <Pagination
          current={page}
          total={filtered.length}
          pageSize={itemsPerPage}
          onChange={(p) => setPage(p)}
          showSizeChanger={false}
        />
      </div>
    </div>
  );
}
