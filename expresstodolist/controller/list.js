const { lists } = require("../models");

const getLists = (req, res) => {
  res.json(lists); // Fixed: changed from 'getLists' to 'lists'
};

const getListById = (req, res) => {
  const list = lists.find((l) => l.id === req.params.listId);
  if (!list) return res.status(404).send("list not found");
  res.json(list);
};

const createList = (req, res) => {
  const newList = {
    id: Date.now().toString(),
    name: req.body.name,
    age: req.body.age,
  };
  lists.push(newList);
  res.status(201).json(newList);
};

const updateList = (req, res) => {
  const list = lists.find((l) => l.id === req.params.listId); // Fixed: changed 'list.find' to 'lists.find'
  if (!list) return res.status(404).send("list not found");
  list.name = req.body.name;
  list.age = req.body.age;
  res.json(list);
};

const deleteList = (req, res) => {
  const index = lists.findIndex((l) => l.id === req.params.listId);
  if (index === -1) return res.status(404).send("list not found");
  lists.splice(index, 1);
  res.status(204).send();
};

module.exports = { getLists, getListById, createList, updateList, deleteList };
