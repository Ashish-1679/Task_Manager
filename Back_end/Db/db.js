const mongoose = require("mongoose");
const connectToDb= async (URL)=>{
   await mongoose.connect(URL);
};
module.exports= {connectToDb};