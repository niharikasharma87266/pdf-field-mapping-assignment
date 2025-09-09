const express = require("express");
const { saveAnnotations, fetchAnnotations } = require("../controllers/annotationController");

const router = express.Router();

router.post("/bulk", saveAnnotations);
router.post("/fetch", fetchAnnotations);

module.exports = router;
