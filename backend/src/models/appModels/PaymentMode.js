const mongoose = require('mongoose');

const paymentModeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  ref: {
    type: String,
  },
  description: {
    type: String,
  },
  isDefault: {
    type: Boolean,
    default: true,
  },
  updated: {
    type: Date,
    default: Date.now,
  },
  created: {
    type: Date,
    default: Date.now,
  },
  removed: {
    type: Boolean,
    default: false,
  },
});
paymentModeSchema.plugin(require('mongoose-autopopulate'));
module.exports = mongoose.model('PaymentMode', paymentModeSchema);
