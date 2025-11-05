const mongoose = require("mongoose");


const recipeSchema = new mongoose.Schema({
   name: { type: String, required: true },
  isDelicious: { type: Boolean, default: false },
  ingredients: [String], 
  prepTime: String,      
  cookTime: String

});

const recipe = mongoose.model("recipe", recipeSchema);  


module.exports = mongoose.model("Recipe", recipeSchema);

