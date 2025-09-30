const {Image} = require('../models/image.models.js');
const { ApiError } = require('../utils/ApiError');
const { ApiResponse } = require('../utils/ApiResponse');
const cloudinary = require('cloudinary').v2;


const uploadImages = async (req, res) => {
  try {
    const images = await Promise.all(
      req.files.map(async (file) => {
        const result = await cloudinary.uploader.upload(file.path);
        return {
          mimeType: file.mimetype,
          originalName: file.originalname,
          imageURL: result.secure_url,
          size: file.size,
        };
      })
    );
    await Image.insertMany(images);
    res.status(200).json(new ApiResponse(200, req.files, "Files uploaded successfully"));
  } catch (error) {
    console.error(error);
    res.status(500).json(new ApiError(500, "Failed to upload images"));
  }
};


const getAllImages = async (req, res)=>{
    try {
        const data = await Image.find().sort({createdAt: -1});
        res.status(200)
        .json(
            new ApiResponse(200, data, "Images")
        )
    } catch (error) {
        res.status(500)
        .json(
            new ApiError(500, "Internal server error")
        )
    }
}

const getImageDetailById = async (req, res) => {
    try {
        const { id } = req.params;
        const data = await Image.findOne({ _id: id });
        console.log('<--- data --> ', data);
        res.status(200)
            .json(
                new ApiResponse(200, data, "Image Details")
            )
    } catch (err) {
        console.log(err);
        res.status(500).json(
            new ApiError(500,'Internal server error')
        )
    }
}

module.exports = {uploadImages, getAllImages, getImageDetailById}