const Grievance = require('../models/Grievance');

exports.createGrievance = async (req, res) => {
  try {
    req.body.user = req.user.id;
    const grievance = await Grievance.create(req.body);
    res.status(201).json({ success: true, data: grievance });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.getGrievances = async (req, res) => {
  try {
    const grievances = await Grievance.find({ user: req.user.id }).sort('-createdAt');
    res.status(200).json({ success: true, count: grievances.length, data: grievances });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getGrievance = async (req, res) => {
  try {
    const grievance = await Grievance.findOne({ _id: req.params.id, user: req.user.id });
    
    if (!grievance) {
      return res.status(404).json({ success: false, message: `Grievance not found` });
    }
    res.status(200).json({ success: true, data: grievance });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateGrievance = async (req, res) => {
  try {
    let grievance = await Grievance.findOne({ _id: req.params.id, user: req.user.id });

    if (!grievance) {
      return res.status(404).json({ success: false, message: `Grievance not found` });
    }

    grievance = await Grievance.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({ success: true, data: grievance });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteGrievance = async (req, res) => {
  try {
    const grievance = await Grievance.findOne({ _id: req.params.id, user: req.user.id });

    if (!grievance) {
      return res.status(404).json({ success: false, message: `Grievance not found` });
    }

    await grievance.deleteOne();
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.searchGrievances = async (req, res) => {
  try {
    const title = req.query.title;
    const regex = new RegExp(title, 'i');
    
    const grievances = await Grievance.find({
      user: req.user.id,
      title: { $regex: regex }
    }).sort('-createdAt');

    res.status(200).json({ success: true, count: grievances.length, data: grievances });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
