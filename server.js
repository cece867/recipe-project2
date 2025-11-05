const dotenv = require("dotenv"); 
dotenv.config(); 
const express = require("express");
const mongoose = require("mongoose"); 
const methodOverride = require("method-override");
const morgan = require("morgan");



const app = express();
app.set('view engine', 'ejs');

mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});


const recipe = require("./models/recipe.js");


app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method"));
app.use(morgan("dev")); 


app.get("/", async (req, res) => {
   res.render("index");
});

app.get("/recipes", async (req, res) => {
  const allrecipes = await recipe.find();
  // res.send("Welcome to the index page!");
    res.render("recipes/index", { recipes: allrecipes });
    
});
app.get("/recipes/new", (req, res) => {
  res.render("recipes/new");
  
});

app.get("/recipes/:recipeId", async (req, res) => {
  const foundRecipe = await recipe.findById(req.params.recipeId);
  res.render("recipes/show", {recipe: foundRecipe});
});

// });app.get("/recipe/:recipeId/edit", async (req, res) => {
//   const foundrecipe = await reco[e].findById(req.params.recipeId);
//   res.render("recipe/edit.ejs", {
//     recipe: foundRecipe,
//   });
// });


app.get("/recipes/:recipeId/edit", async (req, res) => {
  const foundRecipe = await recipe.findById(req.params.recipeId);
  console.log(foundRecipe);
  res.render("recipes/edit", { recipe: foundRecipe });
});

app.post("/recipes", async (req, res) => {
  try{
  req.body.isDelicious = req.body.isDelicious === "on";


    if (!req.body.ingredients) {
      req.body.ingredients = "";
    }
  
  await recipe.create(req.body);
   console.log(req.body);
  res.redirect("/recipes");
  } catch (err) {
    console.error(err);
    res.send("Error creating recipe.");
  }

});

app.put("/recipes/:recipeId", async (req, res) => {
  if (req.body.isDelicious === "on") {
    req.body.isDelicious = true;
  } else {
    req.body.isDelicious = false;
  }
  
  await recipe.findByIdAndUpdate(req.params.recipeId, req.body);

  res.redirect(`/recipes/${req.params.recipeId}`);
});

app.delete("/recipes/:recipeId", async(req, res) => {
  // res.send("This is the delete route");
  await recipe.findByIdAndDelete(req.params.recipeId);
  res.redirect("/recipes");
});





app.listen(3000, () => {
  console.log('Listening on port 3000');
});       