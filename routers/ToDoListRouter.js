const express=require('express');
const router=express.Router();
const{AddList,GetAllToDoListItems,GetOneListItem,UpdateList,DeleteList}=require('../controllers/ToDoListController');

router.post('/add',AddList)
router.get('/',GetAllToDoListItems)
router.get('/:id',GetOneListItem)
router.put('/update/:id',UpdateList)
router.delete('/delete/:id',DeleteList)

module.exports=router;
