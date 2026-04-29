const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB Atlas ulanish (keyin sozlaymiz)
mongoose.connect("mongodb+srv://<username>:<password>@cluster.mongodb.net/mydb")
    .then(() => console.log("MongoDB ulandi"))
    .catch(err => console.error(err));

// Model
const CourseSchema = new mongoose.Schema({
    course_name: String,
    course_time: String,
    course_month: String,
    course_price: Number
}, { timestamps: true });

const Course = mongoose.model("Course", CourseSchema);

// CRUD
app.post("/courses", async (req, res) => {
    const course = new Course(req.body);
    await course.save();
    res.json(course);
});

app.get("/courses", async (req, res) => {
    const courses = await Course.find();
    res.json(courses);
});

app.put("/courses/:id", async (req, res) => {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(course);
});

app.delete("/courses/:id", async (req, res) => {
    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: "Course deleted" });
});

app.listen(3000, () => console.log("Server 3000-portda ishlayapti"));
