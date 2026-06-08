// db/populatedb.js

import { Client } from "pg";

const SQL = `
INSERT INTO categories (name)
VALUES
('Laptops'),
('Phones'),
('Accessories');

INSERT INTO items
(name, description, price, quantity, category_id)
VALUES
(
'MacBook Air M3',
'Apple laptop with M3 chip',
120000,
10,
1
),
(
'Dell XPS 15',
'High performance Windows laptop',
150000,
5,
1
),
(
'iPhone 15',
'Apple smartphone',
95000,
15,
2
),
(
'Samsung Galaxy S25',
'Samsung flagship phone',
105000,
8,
2
),
(
'Mechanical Keyboard',
'RGB gaming keyboard',
8500,
20,
3
);
`;

async function main() {
  console.log("Seeding database...");

  const client = new Client({
    host: "localhost",
    user: "zoro",
    database: "inventory_db",
    password: process.env.DATABASE_PASSWORD,
    port: 5432,
  });

  await client.connect();

  await client.query(SQL);

  await client.end();

  console.log("Done.");
}

main();
