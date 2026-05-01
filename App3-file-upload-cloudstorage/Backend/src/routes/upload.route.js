const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const { uploadImage } = require("../controller/uploadcontroller");

router.post('/', upload.single('image'), uploadImage);

module.exports = router;