var express = require("express");

const {
  createUserController,
  getUserController,
  loginHandleController,
  getUserListController,
  updateProfileController,
  viewMyProfileController,
  viewProfileofUserController,
  getMynamecontroller,
} = require("../controller/userController");
const { validateTokenMiddleware } = require("../middleware/AuthMiddleware");
var router = express.Router();

/* GET users listing. */
router.get("/", function (req, res) {
  res.json({
    message: "User Controller is working",
  });
});
router.get("/myname", getMynamecontroller);
router.post("/create", createUserController);
router.post("/login", loginHandleController);
router.get("/list", validateTokenMiddleware, getUserListController);

router.put("/profile", validateTokenMiddleware, updateProfileController);
router.get("/profile", validateTokenMiddleware, viewMyProfileController);
router.get("/profile/:id", validateTokenMiddleware, viewProfileofUserController);


module.exports = router;
