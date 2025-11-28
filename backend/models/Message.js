const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String, required: true },
  isVoice: { type: Boolean, default: false },
  keywords: [{ type: String }],
  timestamp: { type: Date, default: Date.now },
  isAssistant: { type: Boolean, default: false }
});

module.exports = mongoose.model('Message', messageSchema);
