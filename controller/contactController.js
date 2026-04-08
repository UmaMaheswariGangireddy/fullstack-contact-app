const Contact = require("../model/cntSchema");

// CREATE
exports.createContact = async (req, res) => {
  try {
    const { fname, lname, nmbr, loc } = req.body;

    if (!fname || !lname || !nmbr || !loc) {
      return res.status(400).json({
        success: false,
        message: "All fields are mandatory",
      });
    }

    const contact = await Contact.create({
      ...req.body,
      loc: loc.toLowerCase().trim(), // ✅ FIX
    });

    res.status(201).json({
      success: true,
      message: "Contact created successfully",
      contact,
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid location (sim / mobile / email)", // ✅ CLEAN ERROR
    });
  }
};

// GET ALL
exports.getAllContact = async (req, res) => {
  try {
    const contacts = await Contact.find();

    res.status(200).json({
      success: true,
      count: contacts.length,
      contacts,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch contacts",
    });
  }
};

// GET SINGLE
exports.getSingleContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found",
      });
    }

    res.status(200).json({
      success: true,
      contact,
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid ID",
    });
  }
};

// UPDATE
exports.updateContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        loc: req.body.loc?.toLowerCase().trim(), // ✅ FIX
      },
      { new: true, runValidators: true }
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Contact updated",
      contact,
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid location (sim / mobile / email)", // ✅ CLEAN ERROR
    });
  }
};

// DELETE
exports.deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Contact deleted",
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid ID",
    });
  }
};