const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./openapi.json');
const ListRouter = require('./routers/ToDoListRouter');

const app = express();
const PORT = 5000; 


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));


app.get('/', (req, res) => {
  res.status(200).json({
    name: "Task API",
    version: "1.0",
    endpoints: ["/tasks", "/tasks/:id", "/health", "/docs"]
  });
});


app.get('/health', (req, res) => {
  res.status(200).json({ status: "ok" });
});


app.use('/tasks', ListRouter);


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Swagger docs at http://localhost:${PORT}/docs`);
});