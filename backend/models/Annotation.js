const mongoose = require("mongoose");

const AnnotationSchema = new mongoose.Schema({
  process: Number,
  form_id: Number,
  field_id: Number,
  field_name: String,
  field_header: String,
  bbox: [Number],
  page: Number,
  scale: Number,
  field_type: String,
  metadata: Object
}, { timestamps: true });

module.exports = mongoose.model("Annotation", AnnotationSchema);
