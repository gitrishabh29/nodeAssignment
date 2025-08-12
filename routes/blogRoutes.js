const express = require("express");
const fs = require("fs");

const router = express.Router();

const DATA_FILE = "./data.json";

// Read
function readData() {
    const raw = fs.readFileSync(DATA_FILE);
    return JSON.parse(raw);
}

// Write
function writeData(data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// GET 
router.get("/", (req, res) => {
    const blogs = readData();
    res.json(blogs);
});

// POST 
router.post("/", (req, res) => {
    const blogs = readData();
    const newBlog = {
        id: blogs.length ? blogs[blogs.length - 1].id + 1 : 1,
        title: req.body.title,
        content: req.body.content,
        createdBy: req.body.createdBy,
        createdAt: new Date().toISOString(),
        updatedBy: req.body.updatedBy,
        updatedAt: new Date().toISOString(),
    };
    blogs.push(newBlog);
    writeData(blogs);
    res.status(201).json(newBlog);
});

// update a blog post by ID
router.put("/:id", (req, res) => {
    const blogs = readData();
    const id = parseInt(req.params.id);
    const blogIndex = blogs.findIndex(b => b.id === id);

    if (blogIndex === -1) {
        return res.status(404).json({ message: "Blog not found" });
    }
    req.body.updatedAt = new Date().toISOString();
    blogs[blogIndex] = { ...blogs[blogIndex], ...req.body };
    writeData(blogs);
    res.json(blogs[blogIndex]);
});

// delete a blog post by ID
router.delete("/:id", (req, res) => {
    let blogs = readData();
    const id = parseInt(req.params.id);
    const newBlogs = blogs.filter(b => b.id !== id);

    if (blogs.length === newBlogs.length) {
        return res.status(404).json({ message: "Blog not found" });
    }

    writeData(newBlogs);
    res.json({ message: "Blog deleted successfully" });
});

module.exports = router