const mongoose = require('mongoose');
const createCRUDController = require('@/controllers/middlewaresControllers/createCRUDController');

function modelController() {
  const Model = mongoose.model('Taxes');
  const methods = createCRUDController('Taxes');

  return methods;
}

module.exports = modelController();