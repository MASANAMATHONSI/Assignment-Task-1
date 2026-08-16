let tasks = [
  { id: 1, title: "Learn HTTP and REST basics", done: true },
  { id: 2, title: "Build CRUD endpoints in Express", done: false },
  { id: 3, title: "Document API with Swagger UI", done: false }
];
let nextId = 4;

async function GetAllTasks(req, res) {
  return res.status(200).json(tasks);
}

async function GetOneTask(req, res) {
  const taskId = parseInt(req.params.id, 10);
  const task = tasks.find(t => t.id === taskId);

  if (!task) {
    return res.status(404).json({ error: `Task ${req.params.id} not found` });
  }

  return res.status(200).json(task);
}

async function AddTask(req, res) {
  const { title } = req.body;

  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: "Title is required and must not be empty" });
  }

  const newTask = {
    id: nextId++,
    title: title.trim(),
    done: false
  };

  tasks.push(newTask);
  return res.status(201).json(newTask);
}

async function UpdateTask(req, res) {
  const taskId = parseInt(req.params.id, 10);
  const taskIndex = tasks.findIndex(t => t.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).json({ error: `Task ${req.params.id} not found` });
  }

  const { title, done } = req.body;

  if (title === undefined && done === undefined) {
    return res.status(400).json({ error: "Request body must contain 'title' or 'done'" });
  }

  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ error: "Title must be a non-empty string" });
    }
    tasks[taskIndex].title = title.trim();
  }

  if (done !== undefined) {
    if (typeof done !== 'boolean') {
      return res.status(400).json({ error: "'done' must be a boolean (true/false)" });
    }
    tasks[taskIndex].done = done;
  }

  return res.status(200).json(tasks[taskIndex]);
}

async function DeleteTask(req, res) {
  const taskId = parseInt(req.params.id, 10);
  const taskIndex = tasks.findIndex(t => t.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).json({ error: `Task ${req.params.id} not found` });
  }

  tasks.splice(taskIndex, 1);
  return res.status(204).send();
}

module.exports = {
  GetAllTasks,
  GetOneTask,
  AddTask,
  UpdateTask,
  DeleteTask
};