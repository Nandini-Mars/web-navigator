const express = require("express");
const router = express.Router();
const multer = require("multer");
const XLSX = require("xlsx");
const path = require("path");
const uploadPath = path.join(__dirname, "..", "/backend/uploads");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage: storage });

router.post("/upload", upload.single("file"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    console.log("Uploaded File:", req.file);

    const filePath = req.file.path;

    console.log("File path:", filePath);

    const workbook = XLSX.readFile(filePath);

    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];

    const data = XLSX.utils.sheet_to_json(sheet);

    console.log("Excel Data:", data);

    res.json({
      message: "File uploaded & processed successfully",
      data: data,
    });
  } catch (error) {
    console.error("Error reading Excel:", error);
    res.status(500).json({
      message: "Error processing file",
      error: error.message,
    });
  }
});

module.exports = router;
