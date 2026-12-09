const { create, listCourses, courseDetails, courseUpdate } = require("../../controllers/courseController");
const authAdmin = require("../../middleWares/authAdmin");
const upload = require("../../middleWares/multer");


const courseRoutes = require("express").Router();

courseRoutes.post("/create", authAdmin, upload.single("image"), create);
courseRoutes.post("/listcourses", listCourses);
courseRoutes.get("/details/:courseId", courseDetails);
courseRoutes.put("/update/:courseId", authAdmin, upload.single("image"), courseUpdate);


module.exports = { courseRoutes }