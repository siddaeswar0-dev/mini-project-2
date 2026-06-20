const express = require("express");

const router = express.Router();

const {
  bookRoom,
  getBookings,
  deleteBooking,
} = require("../controllers/bookingController");

router.post("/", bookRoom);

router.get("/", getBookings);

router.delete("/:id", deleteBooking);

module.exports = router;