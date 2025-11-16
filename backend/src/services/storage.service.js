// services/storageService.js
import multer from "multer";
import fs from "fs";
import dotEnv from 'dotenv'

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Base upload directory
const BASE_UPLOAD_DIR = path.join(__dirname, "../storage/upload");
dotEnv.config();
// Dynamic disk storage config

const upload = (folderName = "default") => {
  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      const uploadPath = path.join(BASE_UPLOAD_DIR, folderName);
      fs.mkdirSync(uploadPath, { recursive: true });
      cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
      const uniqueName = `${Date.now()}-${file.originalname}`;
      cb(null, uniqueName);
    },
  });

  return multer({ storage });
};


/**
 * Get the uploaded file info and public URL
 * Call this inside your route after multer uploads the file
 * @param {Object} file - multer `req.file`
 * @param {String} folder - folder name
 */
const Storage = (file, folder = "default") => {
  const relativePath = `storage/upload/${folder}/${file.filename}`;
  const publicUrl = `${process.env.BASE_URL}/uploads/${folder}/${file.filename}`;

  return {
    filename: file.originalname,
    storedName: file.filename,
    path: relativePath,
    url: publicUrl,
  };
};

export { upload, Storage };
