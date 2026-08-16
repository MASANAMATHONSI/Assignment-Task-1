const mongoose=require('mongoose');

async function connectDB(){
  try{
    const conn=await mongoose.connect(process.env.MONGO_URI)
    console.log('Connection Successful')
  }
  catch(error){
    console.log("Connetion to the database has failed")
  }
}

module.exports=connectDB;