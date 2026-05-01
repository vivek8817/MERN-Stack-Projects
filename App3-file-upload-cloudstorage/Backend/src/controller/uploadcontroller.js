const imagekit = require("../configs/imagekit");

exports.uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded",
      });
    }

    // convert buffer → base64
    const fileBase64 = req.file.buffer.toString("base64");

     // upload to ImageKit
    const response = await imagekit.upload({
      file: fileBase64,
      fileName: req.file.originalname,
      folder: "/uploads",
    });

    res.status(200).json({
      message: "Image uploaded successfully",
      url: response.url,
      fileId: response.fileId,
    });

    // res.status(200).json({
    //   message: "File received",
    //   file: {
    //     originalname: req.file.originalname,
    //     mimetype: req.file.mimetype,
    //     size: req.file.size,
    //   },
    // });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Upload failed",
    });
  }
};

