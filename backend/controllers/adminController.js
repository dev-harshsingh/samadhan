import Complaint from "../models/complaintModel.js";

export const allComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find().select(
      "title description status"
    );
    res.status(200).json(complaints);
  } catch (error) {
    res.status(500).json({ message: "Failed to get all complaints" });
  }
};

export const updateStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const complaint = await Complaint.findById(id);
    if (!complaint) res.status(404).json({ message: " complaint not found" });
    complaint.status = status;
    await complaint.save();
    res.status(200).json({
      message: "Status Updated",
      complaint: {
        title: complaint.title,
        description: complaint.description,
        status: complaint.status,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to get complaint" });
  }
};

//Get one complaint
export const getComplaint = async (req, res) => {
  const { id } = req.params;
  try {
    const complaint = await Complaint.findById(id).select(
      "title description status"
    );
    if (!complaint) res.status(404).json({ message: "Id not found" });
    else res.status(200).json(complaint);
  } catch (error) {
    res.status(500).json({ message: "Failed to get complaint" });
  }
};
