const mongoose = require("mongoose");

const cntSchema = new mongoose.Schema(
  {
    fname: {
      type: String,
      required: true,
      trim: true,
    },
    lname: {
      type: String,
      required: true,
      trim: true,
    },
    nmbr: {
      type: String,
      required: true,
    },
    loc: {
      type: String,
      required: true,
      enum:['sim','mobile','email']
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Contact", cntSchema);