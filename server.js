const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const compressController = require("./controllers/compressController");

const app = express();

app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

// Upload + Compress
app.post("/compress", upload.single("file"), compressController.compress);

// Download compressed file
app.get("/download/:filename", (req, res) => {
  const filePath = path.join(__dirname, "output", req.params.filename);
  return res.download(filePath);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Backend running on port", PORT));
