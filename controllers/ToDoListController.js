const mongoose=require('mongoose');
const ToDoList=require('../model/ToDoListModel');

async function AddList(req,res){
  try
  {
    const{title,content}=req.body;

    if(!title || !content){
      return res.status(400).json("Please filled out all the relevant information")
    }

    const newToDoList=new ToDoList({
      title,
      content
    })

    await newToDoList.save();
    return res.status(201).json("A new item to do has been added !")
  }
  catch(error)
  {
  return res.status(500).json('The itam cannot be added please try again')
  }
}