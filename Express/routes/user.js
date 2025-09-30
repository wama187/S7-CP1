const express = require("express")
const User = require("../models/user.js")

const router = express.Router()

router.get("/", async (req, res) => {
  const users = await User.find()
  res.json(users)
})

router.post("/", async (req, res) => {
  try {
    const user = new User({
      dni: req.body.dni,
      first_name: req.body.first_name,
      last_name: req.body.last_name,
      gender: req.body.gender,
      city: req.body.city,
      birthday: req.body.birthday
        ? new Date(req.body.birthday + "T00:00:00Z")
        : null,
    });
    await user.save();

    res.json(user);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ 
        message: "El DNI ya está registrado en el sistema" 
      });
    }

    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map(e => e.message);
      return res.status(400).json({ message: messages.join(", ") });
    }

    res.status(400).json({ message: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    
    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }
    
    res.json(user);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ 
        message: "El DNI ya está registrado en el sistema" 
      });
    }

    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map(e => e.message);
      return res.status(400).json({ message: messages.join(", ") });
    }
    
    res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  const { id } = req.params
  await User.findByIdAndDelete(id)
  res.json({ message: "Usuario eliminado" })
})

module.exports = router
