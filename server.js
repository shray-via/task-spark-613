import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/todos', async (req, res) => {
  try {
    const todos = await prisma.todo.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(todos);
  } catch (error) {
    console.error('Failed to fetch todos:', error.message);
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
});

app.post('/api/todos', async (req, res) => {
  const { title, listName } = req.body;

  if (!title || !listName) {
    return res.status(400).json({ error: 'title and listName are required' });
  }

  try {
    const todo = await prisma.todo.create({
      data: {
        title,
        listName,
      },
    });

    res.status(201).json(todo);
  } catch (error) {
    console.error('Failed to create todo:', error.message);
    res.status(500).json({ error: 'Failed to create todo' });
  }
});

app.delete('/api/todos/:id', async (req, res) => {
  try {
    await prisma.todo.delete({ where: { id: Number(req.params.id) } });
    res.status(204).end();
  } catch (error) {
    console.error('Failed to delete todo:', error.message);
    res.status(500).json({ error: 'Failed to delete todo' });
  }
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(port, () => {
  console.log(`Server listening on ${port}`);
});
