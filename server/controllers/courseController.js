const courseDb = require("../Models/courseModel");
const mongoose = require("mongoose");
const { uploadToCloudinary, deleteFromCloudinary } = require("../utilites/imageUpload");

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
            return res.status(409).json({ message: "course already exist" });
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
        if (!mongoose.isValidObjectId(courseId)) {
            return res.status(400).json({ error: "Invalid course ID" });
        }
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

const courseUpdate = async (req, res) => {
    try {
        const { courseId } = req.params;
        if (!mongoose.isValidObjectId(courseId)) {
            return res.status(400).json({ error: "Invalid course ID" });
        }
        const { title, description, duration, price } = req.body;
        const isCourseExist = await courseDb.findById(courseId);
        let imageUrl;
        if (!isCourseExist) {
            return res.status(404).json({
                error: "Course not found"
            })
        }
        if (req.file) {
            const cloudinaryPath = await uploadToCloudinary(req.file.path);
            imageUrl = cloudinaryPath;
        }
        const updates = { title, description, duration, price };
        Object.keys(updates).forEach((key) => {
            if (updates[key] === undefined) delete updates[key];
        });
        if (imageUrl) updates.image = imageUrl;

        const updatedCourse = await courseDb.findByIdAndUpdate(
            courseId,
            updates,
            { new: true, runValidators: true }
        );
        if (imageUrl) await deleteFromCloudinary(isCourseExist.image);
        return res.status(200).json({ message: "Course Updated", updatedCourse });
    } catch (error) {
        console.log(error);
        return res.status(error.status || 500).json({
            message: error.message || "Internal server error",
        });
    }
}

const deleteCourse = async (req, res) => {
    try {
        const { courseId } = req.params;
        if (!mongoose.isValidObjectId(courseId)) {
            return res.status(400).json({ error: "Invalid course ID" });
        }
        const course = await courseDb.findById(courseId);
        if (!course) {
            return res.status(404).json({
                error: "Course not found"
            })
        }
        await courseDb.findByIdAndDelete(courseId);
        await deleteFromCloudinary(course.image);
        return res.status(200).json({
            message: "Course deleted Successfully"
        })
    } catch (error) {
        console.log(error);
        return res.status(error.status || 500).json({
            message: error.message || "Internal server error",
        });
    }

}

module.exports = { create, listCourses, courseDetails, courseUpdate, deleteCourse };
