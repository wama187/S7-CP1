const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  dni: {
    type: String,
    required: true,
    unique: true,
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
    validate: {
      validator: function(v) {
        return /^[A-Za-zÀ-ÖØ-öø-ÿ\s'-]+$/.test(v);
      },
      message: props => `${props.value} no es un nombre válido`
    }
  },
  last_name: {
    type: String,
    required: true,
    validate: {
      validator: function(v) {
        return /^[A-Za-zÀ-ÖØ-öø-ÿ\s'-]+$/.test(v);
      },
      message: props => `${props.value} no es un apellido válido`
    }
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