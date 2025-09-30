const {uploadMultipleFile} = require('../middlewares/imageUploader.js');
const {getAllImages, getImageDetailById, uploadImages} =  require('../controllers/imageController.js')


const routes = require('express').Router();

routes.get('/', getAllImages);
routes.get('/:id', getImageDetailById);
routes.post('/upload-images', uploadMultipleFile, uploadImages);

module.exports = routes;
