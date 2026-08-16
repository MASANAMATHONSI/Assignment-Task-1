const express = require('express');
const router = express.Router();
const {
  GetAllTasks,
  GetOneTask,
  AddTask,
  UpdateTask,
  DeleteTask
} = require('../controllers/ToDoListController');

router.get('/', GetAllTasks);
router.post('/', AddTask);
router.get('/:id', GetOneTask);
router.put('/:id', UpdateTask);
router.delete('/:id', DeleteTask);

module.exports = router;