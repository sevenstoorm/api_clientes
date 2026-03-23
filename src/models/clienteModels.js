const db = require("../config/database");

const getAll = async () => {
  const result = await db.query("SELECT * FROM clientes");
  return result.rows;
};

const getById = async (id) => {
  const result = await db.query(
    "SELECT * FROM clientes WHERE id = $1",
    [id]
  );
  return result.rows[0];
};

const create = async (dados) => {
  const { nome, cpf, telefone, email, datanasc, rua, numerocasa, bairro } = dados;

  const result = await db.query(
    `INSERT INTO clientes 
    (nome, cpf, telefone, email, datanasc, rua, numerocasa, bairro)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
    RETURNING id`,
    [nome, cpf, telefone, email, datanasc, rua, numerocasa, bairro]
  );

  return result.rows[0];
};

const update = async (id, dados) => {
  const { nome, cpf, telefone, email, datanasc, rua, numerocasa, bairro } = dados;

  await db.query(
    `UPDATE clientes SET
    nome=$1, cpf=$2, telefone=$3, email=$4, datanasc=$5,
    rua=$6, numerocasa=$7, bairro=$8
    WHERE id=$9`,
    [nome, cpf, telefone, email, datanasc, rua, numerocasa, bairro, id]
  );
};

const remove = async (id) => {
  await db.query("DELETE FROM clientes WHERE id = $1", [id]);
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};