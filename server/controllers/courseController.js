const courseDb = require("../Models/courseModel");
const { uploadToCloudinary } = require("../utilites/imageUpload");

const create = async (req, res) => {
    try {
        const { title, description, price, duration } = req.body;

        if (!title || !description || !price || !duration) {
            return res.status(400).json({
                message: "All fields are required.",
            });
        }

        if (!req.file) {
            return res.status(400).json({ error: "Image not found..." });
        }

        const isCourseExist = await courseDb.findOne({ title });

        if (isCourseExist) {
            return res.status(200).json({ message: "course already exist" });
        }

        const cloudinaryPath = await uploadToCloudinary(req.file.path);

        const newCourse = new courseDb({
            title,
            description,
            price,
            duration,
            image: cloudinaryPath,
        });

        let savedCourse = await newCourse.save();

        if (savedCourse) {
            return res.status(200).json({
                message: "Course details saved.",
                savedCourse,
            });
        }
    } catch (error) {
        console.log(error);
        return res.status(error.status || 500).json({
            message: error.message || "Internal server error",
        });
    }
};

const listCourses = async (req, res) => {
    try {
        const courseList = await courseDb.find();
        return res.status(200).json(courseList);
    } catch (error) {
        console.log(error);
        return res.status(error.status || 500).json({
            message: error.message || "Internal server error",
        });
    }
};

const courseDetails = async (req, res) => {
    try {
        const { courseId } = req.params;
        const courseDetail = await courseDb.findById(courseId);
        if (!courseDetail) {
            return res.status(404).json({ error: "Course not found" });
        }

        return res.status(200).json(courseDetail);
    } catch (error) {
        console.log(error);
        return res.status(error.status || 500).json({
            message: error.message || "Internal server error",
        });
    }
};

module.exports = { create, listCourses, courseDetails };
