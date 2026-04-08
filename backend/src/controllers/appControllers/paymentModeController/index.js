const mongoose = require('mongoose');
const createCRUDController = require('@/controllers/middlewaresControllers/createCRUDController');

function modelController() {
  const Model = mongoose.model('PaymentMode');
  const methods = createCRUDController('PaymentMode');

  return methods;
}

module.exports = modelController();