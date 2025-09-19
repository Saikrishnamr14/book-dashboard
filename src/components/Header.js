/**
 * src/components/Header.js
 * Simple header with navigation.
 */

import React from "react";
import { Layout, Menu } from "antd"; // ✅ Correct as-is
import { Link, useLocation } from "react-router-dom";


const { Header } = Layout;

export default function AppHeader() {
  const loc = useLocation();
  const selectedKey = loc.pathname === "/books/new" ? "2" : loc.pathname.startsWith("/library") ? "3" : "1";

  return (
    <Header style={{ background: "#fff", padding: "0 24px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
      <div style={{ float: "left", marginRight: 16 }}>
        <Link to="/"><img src="/logo.png" alt="Book Dashboard Logo" style={{ height: 36 }} /></Link>
      </div>
      <Menu mode="horizontal" selectedKeys={[selectedKey]} style={{ borderBottom: "none" }}>
        <Menu.Item key="1"><Link to="/">Home</Link></Menu.Item>
        <Menu.Item key="2"><Link to="/books/new">Add Book</Link></Menu.Item>
        <Menu.Item key="3"><Link to="/library">Library</Link></Menu.Item>
      </Menu>
    </Header>
  );
}
