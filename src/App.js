/**
 * src/App.js
 * Main application layout + routes.
 */

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout } from "antd"; // ✅ Correct as-is
import HomePage from "./pages/HomePage";
import BookForm from "./pages/BookForm";
import BookDetails from "./pages/BookDetails";
import LibraryPage from "./pages/LibraryPage";
import AppHeader from "./components/Header";


const { Content } = Layout;

export default function App() {
  return (
    <Router>
      <Layout style={{ minHeight: "100vh" }}>
        <AppHeader />
        <Content style={{ padding: 24 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/books/new" element={<BookForm />} />
            <Route path="/books/edit/:id" element={<BookForm />} />
            <Route path="/books/:id" element={<BookDetails />} />
            <Route path="/library" element={<LibraryPage />} />
          </Routes>
        </Content>
      </Layout>
    </Router>
  );
}
