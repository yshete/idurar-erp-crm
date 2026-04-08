const mongoose = require('mongoose');

const taxesSchema = new mongoose.Schema({
  taxName: {
    type: String,
    required: true,
  },
  ref: {
    type: String,
  },
  taxValue: {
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
taxesSchema.plugin(require('mongoose-autopopulate'));
module.exports = mongoose.model('Taxes', taxesSchema);
