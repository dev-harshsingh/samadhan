import Complaint from "../models/complaintModel.js";
const createComplaint = async (req, res) => {
  const { title, description, photo, location } = req.body;
  try {
    const registerComplaint = await Complaint.create({
      title,
      description,
      photo:req.file?.path,
      location,
      user: req.user._id,
    });
    res
      .status(201)
      .json({ message: "Complaint submitted successfully", registerComplaint });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to submit complaint", error: error.message });
  }
};

const getComplaints = async (req, res) => {
  try {
    const getComplaint = await Complaint.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    res.status(200).json({ getComplaint });
  } catch (error) {
    res
      .status(500)
      .json({ message: " failed to get the complaints", error: error.message });
  }
};




export { createComplaint, getComplaints };
