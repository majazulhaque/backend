import multer from "multer";
import path from "path";
import fs from "fs";

// Dynamic folder creation if not exists
const createFolder = (folderPath: string) => {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
  }
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let folder = "uploads/";

    // Check which field or route is being used
    if (file.fieldname === "profilePic") {
      folder += "profilePics";
    } else if (req.originalUrl.includes("aadhar")) {
      folder += "aadhar";
    } else if (req.originalUrl.includes("pan")) {
      folder += "pan";
    } else if (req.originalUrl.includes("gst")) {
      folder += "gst";
    }

    createFolder(folder); // create if not exists
    cb(null, folder);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // unique filename
  },
});

const upload = multer({ storage });

export default upload;

// General upload function
export const createUploader = (folder: string) => {
  // Ensure folder exists
  const uploadPath = path.join(__dirname, `../../uploads/${folder}`);
  if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
  }

  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      cb(null, uniqueSuffix + path.extname(file.originalname));
    },
  });

  return multer({ storage });
};
