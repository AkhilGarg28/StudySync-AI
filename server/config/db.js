const mongoose=require('mongoose');
module.exports=async()=>{try{const conn=await mongoose.connect(process.env.MONGODB_URI);console.log(`MongoDB Connected: ${conn.connection.host}`);}catch(e){console.error(`MongoDB Error: ${e.message}`);process.exit(1);}};
