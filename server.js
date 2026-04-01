import express from "express";
import cors from "cors";
import { pool } from "./db.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// 🔍 GET - listar computadores
app.get("/computadores", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM computadores");
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao buscar computadores" });
  }
});

// ➕ POST - cadastrar computador
app.post("/computadores", async (req, res) => {
  try {
    const { marca, quantidade } = req.body;

    await pool.query(
      "INSERT INTO computadores (marca, quantidade) VALUES ($1, $2)",
      [marca, quantidade]
    );

    res.json({ mensagem: "Cadastro realizado com sucesso" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao cadastrar" });
  }
});

// ✏️ PUT - atualizar computador
app.put("/computadores/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { marca, quantidade } = req.body;

    await pool.query(
      "UPDATE computadores SET marca = $1, quantidade = $2 WHERE id = $3",
      [marca, quantidade, id]
    );

    res.json({ mensagem: "Atualizado com sucesso" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao atualizar" });
  }
});


app.delete("/computadores/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM computadores WHERE id = $1",
      [id]
    );

    res.json({ mensagem: "Deletado com sucesso" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao deletar" });
  }
});


app.listen(3001, () => {
  console.log("Servidor rodando na porta 3001 🚀");
});