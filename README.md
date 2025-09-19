# Book Dashboard — React Developer Assessment Task

Repository: Book Management Dashboard  
Purpose: Responsive React app to fetch, display and manage (CRUD) a list of books using a mock REST API.  
Stack: React, React Router, React Query, React Hook Form, Ant Design, Axios, React Toastify.

---

## Table of contents
- [Summary](#summary)  
- [Features](#features)  
- [Project structure](#project-structure)  
- [Prerequisites](#prerequisites)  
- [Quick start (development)](#quick-start-development)  
- [Environment configuration](#environment-configuration)  
- [Seeding sample data](#seeding-sample-data)  
- [Local API fallback (json-server)](#local-api-fallback-json-server)  
- [Build & serve (production)](#build--serve-production)  
- [API mapping](#api-mapping)  
- [Coding style & conventions](#coding-style--conventions)  
- [Troubleshooting](#troubleshooting)  
- [Contributing](#contributing)  

---

## Summary
This project implements a Book Management Dashboard that demonstrates frontend engineering best practices: modular code organization, centralized API helpers, caching with React Query, form validation with react-hook-form, responsive UI with Ant Design, and user experience enhancements (loading spinners, toast notifications, and image previews).

It is intended as a take-home or assessment submission and is structured to be easy to extend and maintain.

---

## Features
- List books in **grid** or **table** view.  
- Each book displays: **Title, Author, Genre, Year, Status (Available / Issued)**.  
- Pagination (10 items per page).  
- Search by title or author.  
- Filters for Genre and Status.  
- Add / Edit book form with validation (react-hook-form + Ant Design).  
- Cover image URL input with **live preview**.  
- Delete with confirmation and toast notifications.  
- API integration with CrudCrud or `json-server` fallback.  
- React Query for caching and background updates.  
- Responsive, accessible design with Ant Design.  

---

## Project structure
```

book-dashboard/
├── package.json
├── .env.example
├── public/
│   ├── index.html
│   └── logo.png
└── src/
├── index.js
├── index.css
├── App.js
├── components/
│   ├── Header.js
│   └── BookCard.js
├── pages/
│   ├── HomePage.js
│   ├── BookForm.js
│   ├── BookDetails.js
│   └── LibraryPage.js
├── services/
│   └── api.js
├── hooks/
│   └── useBooks.js
└── styles/
└── theme.css

````

---

## 🔧 Prerequisites
- Node.js (LTS recommended, v16+)  
- npm (comes with Node) or yarn  
- Recommended: VS Code for development  

Verify environment:
```bash
node -v
npm -v
````

---

## ⚡ Quick start (development)

1. **Clone or unzip the project**:

```bash
git clone <repo-url> book-dashboard
cd book-dashboard
```

2. **Install dependencies**:

```bash
npm install
# or
yarn
```

3. **Configure API** (see [Environment configuration](#environment-configuration)).

4. **Start dev server**:

```bash
npm start
```

App runs at: [http://localhost:3000](http://localhost:3000)

---

## ⚙️ Environment configuration

Create `.env` file in the project root:

```env
REACT_APP_API_URL=https://crudcrud.com/api/"https://crudcrud.com/api/51af6de0d28e4b669c9b2d536c81f015/books
```

Notes:

* CrudCrud endpoints expire. If expired, generate a new key.
* Or use `json-server` locally (see below).

---

## 📥 Seeding sample data

If the API is empty, POST sample books:

```bash
curl -X POST "https://crudcrud.com/api/<your-key>/books" \
  -H "Content-Type: application/json" \
  -d '{"title":"The Hobbit","author":"J.R.R. Tolkien","genre":"Fiction","year":1937,"status":"Available"}'
```

---

## 🖥️ Local API fallback (json-server)

Use `json-server` if CrudCrud is unavailable:

1. Install:

```bash
npm install -g json-server
```

2. Create `db.json`:

```json
{
  "books": [
    { "id": "1", "title": "The Hobbit", "author": "J.R.R. Tolkien", "genre": "Fiction", "year": 1937, "status": "Available" }
  ]
}
```

3. Run:

```bash
json-server --watch db.json --port 3001
```

4. Update `.env`:

```
REACT_APP_API_URL=http://localhost:3001/books
```

---

## 📦 Build & serve (production)

```bash
npm run build
npx serve -s build -l 5000
```

---

## 🔗 API mapping

* `GET  /books` → list all books
* `GET  /books/:id` → single book
* `POST /books` → create
* `PUT  /books/:id` → update
* `DELETE /books/:id` → delete

---

## Coding style & conventions

* Google-style comments and headers.
* Components: functional + hooks only.
* React Query handles caching and invalidation.
* Forms use `react-hook-form` + Ant Design controls.
* Centralized API in `src/services/api.js`.
* Toasts (`react-toastify`) for user feedback.

---

## 🛠️ Troubleshooting

* **Space is not defined** → Add `import { Space } from "antd"`.
* **CrudCrud 404/410** → Key expired, create a new one.
* **CORS issues** → Use json-server locally.
* **Missing logo** → Add `public/logo.png` or update `Header.js`.

---

## 🤝 Contributing

1. Fork the repo.
2. Create a branch: `git checkout -b feat/my-feature`.
3. Make changes, test locally.
4. Open a PR with a clear description.

---

## 👤 Author

* Author: *Sai krishna*
* Email: [saikrishnamr7@gmail.com](mailto:saikrishnamr7@gmail.com)


```

