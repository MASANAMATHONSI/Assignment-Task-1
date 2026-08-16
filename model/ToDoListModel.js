const mongoose=require('mongoose');

const ListSchema=new mongoose.Schema({

  Title:{
    type:String,
    required:true,
    unique:true
  },
  Content:{
    type:String,
    required:true
  }
})

module.exports=mongoose.model('ToDoList',ListSchema);