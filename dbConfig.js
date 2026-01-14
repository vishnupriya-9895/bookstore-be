// a file to configure database and node.js
// import
const mongoose = require("mongoose");
// conect
// added project name in b/w /?
mongoose.connect(
 process.env.connectionString
).then((res)=>{
    console.log("connected to mongodb")
}).catch((err)=>{
    console.log(err)
})
