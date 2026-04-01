import pkg from "pg";
const {Pool} = pkg;

export const pool = new Pool ({
    user:"postgres",
    host: "localhost",
    database:"empresa_db",
    password: "root",
    port: 5432
});