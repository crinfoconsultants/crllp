const mongoose = require("mongoose");

const roleSchema = new mongoose.Schema({
  name: {
    type: String,
    enum: ["admin", "lawyer", "client"],
    required: true,
  },
});

module.exports = mongoose.model("Role", roleSchema);
