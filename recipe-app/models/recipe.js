

const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  ingredients: [String],
  instructions: String,
  servings: Number,
  dateCreated: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Recipe', recipeSchema);

// const recipes = [ 
// {
//   name: "Pancakes",
//   ingredients: ["1 cup flour", "2 eggs", "1 cup milk", "butter", "2 tbsp sugar", "baking powder"],
//   instructions: "Mix everything and cook on a skillet until golden brown.",
//   servings: 4,
//   dateCreated: "10-29-25 10:42am"
// }
// ];
// module.exports = recipes;