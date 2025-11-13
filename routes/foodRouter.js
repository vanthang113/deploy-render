const express = require("express");
const foodModel = require("../models/food");
const app = express();

// READ ALL
app.get("/foods", async (req, res) => {
  try {
    const foods = await foodModel.find({});
    res.send(foods);
  } catch (error) {
    res.status(500).send({ message: "Error fetching foods", error: error.message });
  }
});

// READ ONE
app.get("/food/:id", async (req, res) => {
  try {
    const food = await foodModel.findById(req.params.id);
    if (!food) {
      return res.status(404).send({ message: "Food not found" });
    }
    res.send(food);
  } catch (error) {
    res.status(500).send({ message: "Error fetching food", error: error.message });
  }
});

// CREATE
app.post("/food", async (req, res) => {
  try {
    const food = new foodModel(req.body);
    const savedFood = await food.save();
    res.status(201).send({
      message: "Food created successfully",
      food: savedFood
    });
  } catch (error) {
    res.status(400).send({
      message: "Error creating food",
      error: error.message
    });
  }
});

// UPDATE
app.patch("/food/:id", async (req, res) => {
  try {
    const food = await foodModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!food) {
      return res.status(404).send({ message: "Food not found" });
    }
    res.send({
      message: "Food updated successfully",
      food: food
    });
  } catch (error) {
    res.status(400).send({
      message: "Error updating food",
      error: error.message
    });
  }
});

// DELETE
app.delete("/food/:id", async (req, res) => {
  try {
    const food = await foodModel.findByIdAndDelete(req.params.id);
    if (!food) {
      return res.status(404).send({ message: "Food not found" });
    }
    res.send({
      message: "Food deleted successfully",
      food: food
    });
  } catch (error) {
    res.status(500).send({
      message: "Error deleting food",
      error: error.message
    });
  }
});

module.exports = app;
