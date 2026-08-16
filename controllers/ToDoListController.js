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
  catch
  {
  return res.status(500).json('The itam cannot be added please try again')
  }
}

async function GetAllToDoListItems(res,req){
  try
  {
    const lists=await ToDoList.find();
    if(!lists){
      return res.status(400).json({success:false,message:'No records'})
    }
    return res.status(200).json({success:true,data:lists})
    }
    catch(error){
      return res.status(400).json({success:false,message:error.message})
    }
}

async function GetOneListItem(req,res) {
  try{
    const{id}=req.params;
    const list=await ToDoList.findById(id);
  
    if(!list){
      return res.status(400).json({success:false,message:'No records'})
    }
  
    return res.status(200).json({success:true,data:list})
   }
   catch(error){
     return res.status(400).json({success:false,message:error.message})
   }
}

async function UpdateList(req,res){
  try{
    const{id}=req.params;
    const list=await ToDoList.findByIdAndUpdate(
      id,
     {$set:req.body},
     {new:true,runValidators:true});
  
    if(!list){
      return res.status(400).json({success:false,message:'No records'})
    }
  
    return res.status(200).json({success:true,data:list})
   }
   catch(error){
     return res.status(400).json({success:false,message:error.message})
   }
}

async function DeleteList(req,res){
  try{
    const{id}=req.params;
    const list=await ToDoList.findByIdAndDelete(id);
  
    if(!list){
      return res.status(400).json({success:false,message:'No records'})
    }
  
    return res.status(200).json({success:true,data:list})
   }
   catch(error){
     return res.status(400).json({success:false,message:error.message})
   }
}

module.exports={AddList,GetAllToDoListItems,GetOneListItem,UpdateList,DeleteList};