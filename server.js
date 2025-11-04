const dotenv = require("dotenv"); 
dotenv.config(); 
const express = require("express");
const mongoose = require("mongoose"); 
const methodOverride = require("method-override");
const morgan = require("morgan");



const app = express();


mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});


const recipe = require("./models/recipe.js");
module.exports = recipe;

app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method"));
app.use(morgan("dev")); 


app.get("/", async (req, res) => {
   res.render("index.ejs");
});

app.get("/recipes", async (req, res) => {
  const allrecipes = await recipe.find();
  console.log(allrecipes);
  // res.send("Welcome to the index page!");
    res.render("recipes/index.ejs", { recipes: allrecipes });
    
});


app.get("/recipes/new", (req, res) => {
  res.render("recipes/new.ejs");
  
});
app.get("/recipes/:recipeId", async (req, res) => {
  const foundRecipe = await recipe.findById(req.params.recipeId);
  res.render("recipes/show.ejs", {recipe: foundRecipe});
  
// });app.get("/recipe/:recipeId/edit", async (req, res) => {
//   const foundrecipe = await reco[e].findById(req.params.recipeId);
//   res.render("recipe/edit.ejs", {
//     recipe: foundRecipe,
//   });
});



app.post("/recipes", async (req, res) => {

  if (req.body.isDelicious === "on") {
    req.body.isDelicious = true;
  } else {
    req.body.isDelicious = false;
  }
  await recipe.create(req.body);
  res.redirect("/recipes");

  console.log(req.body);
  res.redirect("/recipes/new");
});
app.delete("/recipes/:recipeId", async(req, res) => {
  res.send("This is the delete route");
  await recipe.findByIdAndDelete(req.params.recipeId);
  res.redirect("/recipe");
});





app.get("/recipes/:recipeId/edit", async (req, res) => {
  const foundRecipe = await recipe.findById(req.params.recipeId);
  console.log(foundRecipe);
  res.render("recipes/edit.ejs", {
    recipe: foundRecipe,
  });
});

app.put("/recipe/:recipeId", async (req, res) => {
  if (req.body.isDelicious === "on") {
    req.body.isDelicious = true;
  } else {
    req.body.isDelicious = false;
  }
  
  await recipe.findByIdAndUpdate(req.params.recipeId, req.body);

  res.redirect(`/recipes/${req.params.recipeId}`);
});

app.listen(3000, () => {
  console.log('Listening on port 3000');
});       




