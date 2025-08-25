const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
require('dotenv').config();

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/taskdb';

app.use(express.json());
app.use(cors());

//routes
const authRoutes = require("./routes/authRoutes");

app.use("/api",authRoutes);
app.use("/api/tasks", require("./routes/taskRoutes"));
//POST /api/login User login
//POST /api/tasks Create a new task
//GET /api/tasks Get all tasks for the authenticated user
//PUT /api/tasks/:id Update task title and status
// DELETE /api/tasks/:id Delete a task




//db
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));
//server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});