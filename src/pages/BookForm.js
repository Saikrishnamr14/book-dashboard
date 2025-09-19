/**
 * src/pages/BookForm.js
 * Add / Edit form implemented with react-hook-form and Ant Design controls via Controller.
 */

import React, { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { Card, Form, Input, Button, Select, Space } from "antd"; // ✅ Added Space
import { useNavigate, useParams } from "react-router-dom";
import { useAddBook, useUpdateBook, useBook } from "../hooks/useBooks";
import { toast } from "react-toastify";


const { Option } = Select;

export default function BookForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: book } = useBook(id);
  const addBook = useAddBook();
  const updateBook = useUpdateBook();

  const { control, handleSubmit, reset, watch } = useForm({
    defaultValues: { title: "", author: "", genre: "", year: "", status: "Available", coverUrl: "" },
  });

  // set defaults when editing
  useEffect(() => {
    if (book) {
      reset({
        title: book.title || "",
        author: book.author || "",
        genre: book.genre || "",
        year: book.year || "",
        status: book.status || "Available",
        coverUrl: book.coverUrl || "",
      });
    }
  }, [book, reset]);

  const coverUrl = watch("coverUrl");

  const onSubmit = (data) => {
    if (id) {
      updateBook.mutate({ id, data }, {
        onSuccess: () => {
          toast.success("Book updated");
          navigate("/");
        },
        onError: () => toast.error("Update failed"),
      });
    } else {
      addBook.mutate(data, {
        onSuccess: () => {
          toast.success("Book added");
          navigate("/");
        },
        onError: () => toast.error("Add failed"),
      });
    }
  };

  return (
    <Card style={{ maxWidth: 720, margin: "0 auto" }}>
      <h2>{id ? "Edit Book" : "Add Book"}</h2>
      <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
        <Form.Item label="Title" required>
          <Controller name="title" control={control} rules={{ required: "Title required" }} render={({ field }) => <Input {...field} />} />
        </Form.Item>

        <Form.Item label="Author" required>
          <Controller name="author" control={control} rules={{ required: "Author required" }} render={({ field }) => <Input {...field} />} />
        </Form.Item>

        <Form.Item label="Genre" required>
          <Controller
            name="genre"
            control={control}
            rules={{ required: "Genre required" }}
            render={({ field }) => <Select {...field} placeholder="Select genre">
              <Option value="Fiction">Fiction</Option>
              <Option value="Non-Fiction">Non-Fiction</Option>
              <Option value="Sci-Fi">Sci-Fi</Option>
            </Select>}
          />
        </Form.Item>

        <Form.Item label="Published Year" required>
          <Controller name="year" control={control} rules={{
            required: "Year required",
            validate: (v) => (!isNaN(Number(v)) && Number(v) > 0) || "Enter valid year"
          }} render={({ field }) => <Input {...field} type="number" />} />
        </Form.Item>

        <Form.Item label="Status" required>
          <Controller name="status" control={control} render={({ field }) => (
            <Select {...field}>
              <Option value="Available">Available</Option>
              <Option value="Issued">Issued</Option>
            </Select>
          )} />
        </Form.Item>

        <Form.Item label="Cover Image URL (optional)">
          <Controller name="coverUrl" control={control} render={({ field }) => <Input {...field} />} />
          {coverUrl && (
            <div style={{ marginTop: 12 }}>
              <img src={coverUrl} alt="preview" style={{ maxHeight: 200, border: "1px solid #ddd", padding: 4 }} onError={(e) => (e.target.style.display = "none")} />
            </div>
          )}
        </Form.Item>

        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit">{id ? "Update" : "Add"} Book</Button>
            <Button onClick={() => navigate("/")}>Cancel</Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
}
