const { create, listCourses, courseDetails, courseUpdate, deleteCourse } = require("../../controllers/courseController");
const authAdmin = require("../../middleWares/authAdmin");
const userAuth = require("../../middleWares/authUser");
const upload = require("../../middleWares/multer");


const courseRoutes = require("express").Router();

courseRoutes.post("/create", authAdmin, upload.single("image"), create);
courseRoutes.post("/listcourses", userAuth, listCourses);
courseRoutes.get("/details/:courseId", userAuth, courseDetails);
courseRoutes.put("/update/:courseId", authAdmin, upload.single("image"), courseUpdate);
courseRoutes.delete("/delete/:courseId", authAdmin, deleteCourse);


module.exports = { courseRoutes }