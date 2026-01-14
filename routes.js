const express = require("express");
const authControllers = require("./controllers/authControllers");
const jwtMiddleware = require("./middleWares/jwtMiddleware");
const bookController = require("./controllers/bookController");
const multerConfig = require("./middleWares/multerMiddleware");
const userController = require("./controllers/userController");
const jwtAdminMiddleware = require("./middleWares/jwtAdminMiddleware");
const jobController = require("./controllers/jobController");
const resumeMulterConfig = require("./middleWares/resumeMulterMiddleware");
const applicationController = require("./controllers/applicationController");
const purchaseController=require('./controllers/purchaseController')
// router
const router = new express.Router();
router.post("/registerUser", authControllers.registerUser);
router.post("/loginUsers", authControllers.loginUsers);
router.post("/googleLogin", authControllers.googleLoginApi);
// book
router.post(
  "/addBook",
  jwtMiddleware,
  multerConfig.array("uplodedImages"),
  bookController.AddBookController
);
router.get("/getbook", jwtMiddleware, bookController.AllBookController);
router.get("/booklimit", bookController.getlimitedBook);
router.get("/getsinglebook/:id", jwtMiddleware, bookController.getSingleBook);
router.get("/userDetails", jwtMiddleware, userController.getUserDetails);
router.patch(
  "/:id/updateProfile",
  jwtMiddleware,
  multerConfig.single("proPic"),
  userController.updateProfile
);
// admin

router.get("/getAllUsers", jwtAdminMiddleware, userController.getAllUsers);
// job-add
router.post("/addJob", jwtAdminMiddleware, jobController.addJob);
// get
router.get("/getAllJobs", jobController.getJobs);
router.delete("/:id/deleteJob", jwtAdminMiddleware, jobController.deleteJob);
router.post('/applyJob',resumeMulterConfig.single("resume"),applicationController.applyJob)
router.get('/getAllApplication',jwtAdminMiddleware,applicationController.getAllApplication)
router.post('/buyBook',jwtMiddleware,purchaseController.buyBook)
module.exports = router;
