# Electronics Store Inventory Management System

A full-stack inventory management application built with **Node.js**, **Express**, **PostgreSQL**, and **EJS**.

The application allows users to manage electronic product categories and inventory items through a simple web interface. Users can create, view, update, and delete both categories and items.

---

## Features

### Categories

- View all categories
- Create new categories
- Update existing categories
- Delete categories
- Prevent deletion of categories that still contain items

### Items

- View items by category
- View item details
- Create new items
- Update existing items
- Delete items

### Validation

- Server-side form validation using `express-validator`
- Validation for:
  - Item name
  - Price
  - Quantity

### Database

- PostgreSQL database
- Relational structure using foreign keys
- Parameterized SQL queries to prevent SQL injection

---

## Technologies Used

- Node.js
- Express.js
- PostgreSQL
- pg (node-postgres)
- EJS
- Express Validator
- CSS

---

## Database Structure

### Categories Table

| Column | Type         |
| ------ | ------------ |
| id     | INTEGER      |
| name   | VARCHAR(100) |

### Items Table

| Column      | Type          |
| ----------- | ------------- |
| id          | INTEGER       |
| name        | VARCHAR(255)  |
| description | TEXT          |
| price       | NUMERIC(10,2) |
| quantity    | INTEGER       |
| category_id | INTEGER       |

### Relationship

- One category can contain many items.
- Each item belongs to one category.

---

## Installation

### Clone the repository

```bash
git clone <your-repository-url>
cd inventory_app
```

### Install dependencies

```bash
npm install
```

### Create a PostgreSQL database

```sql
CREATE DATABASE inventory_db;
```

Connect to the database:

```sql
\c inventory_db
```

Create the categories table:

```sql
CREATE TABLE categories (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR(100) NOT NULL
);
```

Create the items table:

```sql
CREATE TABLE items (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price NUMERIC(10,2) NOT NULL,
  quantity INTEGER NOT NULL,
  category_id INTEGER REFERENCES categories(id)
);
```

---

## Environment Variables

Create a `.env` file in the root directory:

```env
DB_HOST=localhost
DB_USER=your_postgres_user
DB_PASSWORD=your_postgres_password
DB_NAME=inventory_db
DB_PORT=5432
```

---

## Run the Application

Start PostgreSQL:

```bash
sudo systemctl start postgresql
```

Run the application:

```bash
npm start
```

Or with Nodemon:

```bash
nodemon app.js
```

Visit:

```text
http://localhost:3000
```

---

## Project Structure

```text
inventory_app/
│
├── controllers/
│   └── inventoryControllers.js
│
├── db/
│   ├── pool.js
│   ├── queries.js
│   └── populatedb.js
│
├── public/
│   └── styles.css
│
├── routes/
│   └── indexRouter.js
│
├── views/
│   ├── index.ejs
│   ├── category.ejs
│   ├── item.ejs
│   ├── itemForm.ejs
│   ├── categoryForm.ejs
│   ├── editItem.ejs
│   ├── editCategory.ejs
│   └── error.ejs
│
├── .env
├── app.js
└── package.json
```

---

## Learning Outcomes

This project helped reinforce:

- Express routing
- MVC architecture
- PostgreSQL integration with Node.js
- CRUD operations
- Form handling
- Validation and sanitization
- Database relationships
- SQL queries and parameterization
- Environment variables
- EJS templating

---

## Future

Improvements

- User authentication
- Admin-only access for editing and deleting records
- Search functionality
- Image uploads for products
- Pagination
- Dashboard statistics
- Product stock alerts
- Responsive mobile design

---

## Author

BSc Statistics and Computer Science

Built as part of The Odin Project Node.js curriculum.

**Arnold Adenya**

BSc Statistics and Computer Science

Built as part of The Odin Project Node.js curriculum.
