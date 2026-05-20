const express = require("express");

const Task = require("../models/Task");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/tasks", authMiddleware, async(req, res) => {

    const newTask = new Task({

        title:req.body.title,

        description:req.body.description,

        userId:req.user.id
    });

    await newTask.save();

    res.json({
        message:"Task Created"
    });
});

router.get("/tasks", authMiddleware, async(req, res) => {

    const tasks = await Task.find({
        userId:req.user.id
    });

    res.json(tasks);
});

router.put("/tasks/:id", authMiddleware, async(req, res) => {

    await Task.findByIdAndUpdate(
        req.params.id,
        {
            title:req.body.title,
            description:req.body.description
        }
    );

    res.json({
        message:"Task Updated"
    });
});

router.delete("/tasks/:id", authMiddleware, async(req, res) => {

    await Task.findByIdAndDelete(req.params.id);

    res.json({
        message:"Task Deleted"
    });
});

module.exports = router;