const mongoose = require("mongoose");


const recipeSchema = new mongoose.Schema({
   name: String,
   isDelicious: Boolean,
   ingredients: String,
   totalCookTime: Number,
});

const recipe = mongoose.model("recipe", recipeSchema);  



module.exports = recipe;

