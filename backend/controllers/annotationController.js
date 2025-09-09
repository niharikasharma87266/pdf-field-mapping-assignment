const Annotation = require("../models/Annotation");

// Save Annotations (Bulk)
exports.saveAnnotations = async (req, res) => {
  try {
    const data = req.body;
    const saved = await Annotation.insertMany(data);
    res.status(201).json({ message: "Annotations saved", saved });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Fetch Annotations
exports.fetchAnnotations = async (req, res) => {
  try {
    const { process_id, form_id } = req.body;
    const annotations = await Annotation.find({ process: process_id, form_id });
    res.json(annotations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
