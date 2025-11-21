

function getAllUsers(req, res) {
  res.send("Sending all users...");
}


function getUserById(req, res) {
  res.send(`Data for user with ID: ${req.params.id}`);
}


module.exports = {
  getAllUsers,
  getUserById,
};