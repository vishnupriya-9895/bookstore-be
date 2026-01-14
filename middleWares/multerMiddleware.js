const multer = require("multer");

// storage:
const storage = multer.diskStorage({
  // location to store files
  destination: (req, file, CallBack) => {
    CallBack(null, "./uploads");
  },
  // modify the filename
  filename: (req, file, callBack) => {
    let date= Date.now()
    callBack(null, `Bookstore-${date}-${file.originalname}`);
  },
});

// file filter:

// to filter the file according to  the typeof,size etc

const fileFilter = (req, file, callBack) => {
  if (
    // mimetype means  file type (pdf,doc,png,jpeg)
    file.mimetype == "image/png" ||
    file.mimetype == "image/jpeg" ||
    file.mimetype == "image.jpg"
  ) {
    callBack(null,true);
    // save 
  } else {
    // error
    callBack(null,false);
  }
};
const multerConfig=multer({storage,fileFilter})
module.exports =multerConfig