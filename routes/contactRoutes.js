const express = require("express");
const router = express.Router();

const {
  createContact,
  getAllContact,
  getSingleContact,
  updateContact,
  deleteContact,
} = require("../controller/contactController");

router.post("/contacts", createContact);
router.get("/contacts", getAllContact);
router.get("/contacts/:id", getSingleContact);
router.put("/contacts/:id", updateContact);
router.delete("/contacts/:id", deleteContact);

module.exports = router;