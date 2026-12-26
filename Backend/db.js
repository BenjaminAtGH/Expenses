import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "MySql.ben62@user",
  database: "expense"
});

export default db;