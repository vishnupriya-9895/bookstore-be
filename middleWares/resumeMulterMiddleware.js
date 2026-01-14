const multer = require("multer");
const storage = multer.diskStorage({
  destination: (req, file, CallBack) => {
    CallBack(null, "./uploads");
  },
  filename: (req, file, callBack) => {
    let date = Date.now();
    callBack(null, `Bookstore-resume-${date}-${file.originalname}`);
  },
});

const filefilter = (req, file, callBack) => {
  if (file.mimetype == "application/pdf") {
    callBack(null, true);
  } else {
    callBack(null, false);
  }
};
const resumeMulterConfig = multer({ storage, filefilter });
module.exports = resumeMulterConfig;
