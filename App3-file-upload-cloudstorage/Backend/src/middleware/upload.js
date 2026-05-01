const multer = require('multer');

// store kar rahe hai in memory (IMPORTANT for cloud upload)
const storage = multer.memoryStorage();

const upload = multer({ storage });

module.exports = upload;