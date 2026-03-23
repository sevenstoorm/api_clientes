const express = require("express");
const app = express();

const clienteRoutes = require("./src/routes/clienteRoutes");

app.use(express.json());

app.use("/clientes", clienteRoutes);

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000/clientes");
});