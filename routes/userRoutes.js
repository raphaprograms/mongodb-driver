const express = require("express");
const { getAllUsers, getUserById } = require("../controllers/userController");

const userRouter = express.Router();

/**
 * GET /user/
 */
userRouter.get("/", getAllUsers);
// userRouter.get('/', (req, res) => {
//     res.send('sending all users...');
// });


/**
 * GET /user/:id
 */
userRouter.get("/:id", getUserById);
// userRouter.get('/:id', (req, res) => {
//     res.send(`Data for user: ${req.params.id}`);
// });

module.exports = userRouter;