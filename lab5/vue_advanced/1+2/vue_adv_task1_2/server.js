const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;
const DATA_FILE = path.join(__dirname, 'todos.json');

app.use(cors());
app.use(express.json());

function readTodos() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return []; 
  }
}

function writeTodos(todos) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2), 'utf-8');
}

app.get('/todos', (req, res) => {
  const todos = readTodos();
  res.json(todos);
});

app.post('/todos', (req, res) => {
  const todos = readTodos();
  const newTodo = {
    id: Date.now(), 
    title: req.body.title || '',
    completed: req.body.completed || false
  };
  todos.push(newTodo);
  writeTodos(todos);
  res.status(201).json(newTodo);
});

app.put('/todos/:id', (req, res) => {
  const todos = readTodos();
  const id = Number(req.params.id);
  const index = todos.findIndex(t => t.id === id);
  if (index === -1) return res.status(404).json({ error: 'Not found' });
  todos[index].completed = req.body.completed ?? todos[index].completed;
  todos[index].title = req.body.title ?? todos[index].title;
  writeTodos(todos);
  res.json(todos[index]);
});

app.delete('/todos/:id', (req, res) => {
  let todos = readTodos();
  const id = Number(req.params.id);
  const newTodos = todos.filter(t => t.id !== id);
  if (newTodos.length === todos.length) return res.status(404).json({ error: 'Not found' });
  writeTodos(newTodos);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Сервер задач запущен на http://localhost:${PORT}`);
});