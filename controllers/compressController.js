const path = require("path");
const fs = require("fs");
const compressPDF = require("../utils/compress");

exports.compress = async (req, res) => {
  try {
    const original = req.file.path;
    const target = Number(req.body.targetSize);
    const outputName = `compressed_${Date.now()}.pdf`;
    const outputPath = path.join(__dirname, "..", "output", outputName);

    // Perform compression
    await compressPDF(original, outputPath, target);

    return res.json({
      success: true,
      filename: outputName
    });

  } catch (error) {
    console.error("Compression error:", error);
    return res.status(500).json({
      success: false,
      error: "PDF compression failed"
    });
  }
};
