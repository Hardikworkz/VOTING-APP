const express = require("express");
const router = express.Router();

const {
  createPoll,
  vote,
  getResults
} = require("../controller/pollController.js");

router.post("/", createPoll);               // create poll
router.post("/:pollId/vote", vote);         // vote
router.get("/:pollId/results", getResults); // get results

module.exports = router;
