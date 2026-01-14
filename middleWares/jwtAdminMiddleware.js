// etsablish authorization and authentication (token)
// Checks whether user is logged in

const jwt = require("jsonwebtoken");
const jwtAdminMiddleware = (req, res, next) => {
  // token is passed from  client to server via request headers in a authorization key in request headers
  // we used bearer token here ,so we need to remove the bearer keyword and seprate token frimit sinece
  //  it is a string we converted it into an arrayy using split method
  let token = req.headers.authorization.split(' ')[1];
 try {
if(token){
     let decodeData=jwt.verify(token,process.env.jwtSecretKey)
 
if(decodeData){
if(decodeData.userType=='admin'){
      
    req.user=decodeData.email
    next();
}else{
    res.status(403).json({message:"this operation can only done by admin"})
}
}else{ 
    res.status(401).json({message:'inavalid token,please login'})
}

}else{
    res.status(401).json({message:'token is required,please login'})
}

 } catch (error) {
    console.log(error)
    res.status(500).json({message:'someting went wrong while validate token,please try login again'})
 }
};
module.exports=jwtAdminMiddleware
 