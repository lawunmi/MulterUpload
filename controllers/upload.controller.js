import cloudinary from "../utils/cloudinary.js";
import fs from "fs/promises";

// Upload single file field
const singleFile = async (req, res, next) => {
  try {
    const response = await cloudinary.uploader.upload(req.file.path);
    console.log(response);
    await fs.unlink(req.file.path);
    return res.status(201).json({
      status: "success",
      message: "File uploaded successfully for single file",
    });
  } catch (error) {
    await fs.unlink(req.file.path);
    next(error);
  }
};

// uploading array files - single field with multiple files
const arrayFile = async (req, res, next) => {
  try {
    const file = req.files;
    console.log(file);
    console.log(req.body);
    const uploadedPix = [];
    for (const x of file) {
      const response = await cloudinary.uploader.upload(x.path);
      uploadedPix.push(response.secure_url);
      console.log(`Uploaded pix => ${uploadedPix}`);
      await fs.unlink(x.path);
    }
    return res.status(201).json({
      status: "success",
      message: "File uploaded successfully for array of files",
    });
  } catch (error) {
    await fs.unlink(req.file.path);
    next(error);
  }
};

// multiple files
const multipleFile = async (req, res, next) => {
  try {
    for (const name in req.files) {
      const arr = req.files[name];
      for (const x of arr) {
        const response = await cloudinary.uploader.upload(x.path);
        const uploadedPix = [];
        uploadedPix[name].push(response.secure_url);
        console.log(`Uploaded pix => ${uploadedPix}`);
        await fs.unlink(x.path);
      }
    }

    console.log(req.files);
    console.log(req.body);
    return res.status(201).json({
      status: "success",
      message: "File uploaded successfully for multiple files",
    });
  } catch (error) {
    for (const name in req.files) {
      const arr = req.files[name];
      for (const x of arr) {
        await fs.unlink(x.path);
      }
    }
    next(error);
  }
};

export { singleFile, arrayFile, multipleFile };
