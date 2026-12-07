
const express = require('express');
const submitRouter = express.Router();

const userMiddleware = require('../middleware/userMiddleware');
const { submitCode } = require('../controllers/userSubmission');

// This will match: POST http://localhost:5000/submit/:id
submitRouter.post("/:id", userMiddleware, submitCode);

module.exports = submitRouter;