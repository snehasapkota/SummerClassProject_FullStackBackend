var express = require("express");
var router = express.Router();

router.get("/professor", function (req, res, next) {
  res.json({
    name: "Professor Sapkota",
    college: "Ilsington College",
    tech: ["JavaScript", "Node.js", "Express.js"],
  });
});

module.exports = router;
