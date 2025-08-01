import express from "express";
import upload from "../utils/multer.js";
import {
  singleFile,
  arrayFile,
  multipleFile,
} from "../controllers/upload.controller.js";

const route = express.Router();
const multiField = upload.fields([
  { name: "frontImage", maxCount: 1 },
  { name: "backImage", maxCount: 1 },
]);

route.post("/singleFile", upload.single("dp"), singleFile);
route.post("/arrayofFiles", upload.array("dp", 3), arrayFile); // multiple files in a single field
route.post("/multipleFiles", multiField, multipleFile); // multiple file in different fields

export default route;
