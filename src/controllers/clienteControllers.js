const clienteModel = require("../models/clienteModels");

const listar = async (req, res) => {
  try {
    const clientes = await clienteModel.getAll();
    res.json(clientes);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

const buscarPorId = async (req, res) => {
  try {
    const cliente = await clienteModel.getById(req.params.id);
    res.json(cliente);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

const criar = async (req, res) => {
  try {
    const novo = await clienteModel.create(req.body);
    res.status(201).json(novo);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

const atualizar = async (req, res) => {
  try {
    await clienteModel.update(req.params.id, req.body);
    res.json({ mensagem: "Atualizado com sucesso" });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

const deletar = async (req, res) => {
  try {
    await clienteModel.remove(req.params.id);
    res.json({ mensagem: "Deletado com sucesso" });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

module.exports = {
  listar,
  buscarPorId,
  criar,
  atualizar,
  deletar
};