const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
dni: {
  type: String,
  required: true,
  unique: true,
  minlength: [10, "El DNI debe tener exactamente 10 dígitos"],
  maxlength: [10, "El DNI debe tener exactamente 10 dígitos"],
  validate: {
    validator: function(v) {
      return /^\d+$/.test(v);
    },
    message: props => `${props.value} no es un DNI válido`
  }
},
first_name: {
    type: String,
    required: true,
  },
last_name: {
    type: String,
    required: true,
},
gender: {
    type: String,
    required: true,
  },
city: {
    type: String,
    required: true,
  },
birthday: {
    type: Date,
    required: true,
  }
});

const User = mongoose.model("User", userSchema);

module.exports = User;