const User = require("../model/userModel");
const ProfileModel = require("../model/ProfileModel");
const bcrypt = require("bcrypt");
var jwt = require("jsonwebtoken");
const { get } = require("mongoose");

function getMynamecontroller(req, res, next) {
  //router.get('/myname', function(req, res, next) {
  //res.send('my name is bhumi ');
  res.json({
    name: "dharan",
    city: "dharan",
    age: 25,
  });
  //);
}

async function createUserController(req, res) {
  const name = req.body.name;
  const email = req.body.email;
  const password = req.body.password;

  if (!name || !email || !password) {
    return res.status(400).json({
      message: "All Fields are required",
    });
  }

  const checkUser = await User.findOne({ email });
  if (checkUser) {
    return res.status(400).json({
      message: "User with this email already exists",
    });
  }

  const encryptPassword = await bcrypt.hash(password, 10);

  const data = {
    name,
    email,
    password: encryptPassword,
   
  };

  //const User = new User(finaldata);
  //await user.save();

  const profileData = {
    user: data._id,
    bio: "",
    profilePicture: "",
    skills: [],
    github: "",
    linkedin: "",
    portfolioUrl: "",
  };

  const profile = new ProfileModel(profileData);
  await profile.save();

  const user = new User(data);
  await user.save();
  res.status(201).json({
    message: "User Created",
    user: user,
  });
}

async function loginHandleController(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "All Fields are required",
    });
  }

  const checkUser = await User.findOne({ email }).select("+password");
  if (!checkUser) {
    return res.status(400).json({
      message: "User with this email does not exist",
    });
  }

  const comparePassword = await bcrypt.compare(password, checkUser.password);
  if (comparePassword) {
    const token = jwt.sign(
      {
        id: checkUser._id,
        role: checkUser.role,
      },
      process.env.AUTH_SECRET_KEY,
      {
        expiresIn: "1h",
      }
    );

    res.status(200).json({
      message: "Login Successful",
      accessToken: token,
    });
  } else {
    return res.status(400).json({
      message: "Invalid Credentials",
    });
  }
}

async function getUserListController(req, res) {
  const userList = await User.find();

  res.status(200).json({
    message: "User List",
    users: userList,
  });
}

async function updateProfileController(res, req) {}
async function viewMyProfileController(res, req) {
  const {id} = req.user;
}
async function viewProfileofUserController(res, req) {
  const { id} = req.params;
}

module.exports = {
  createUserController,
  loginHandleController,
  getUserListController,
  updateProfileController,
  viewMyProfileController,
  viewProfileofUserController,
  createUserController,
  getMynamecontroller,
};
