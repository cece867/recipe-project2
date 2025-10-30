const express = require('express');
const mongoose = require('mongoose');
const morgan = require ('morgan');
const path = require('path');
const app = express();
const port = 3000;


app.use(morgan('dev'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set('view engine', 'ejs');


app.set('views', path.join(__dirname, 'views'));

app.get('/greetings/:username', (req, res) => {
    const username = req.params.username;
    res.render('index.ejs');

//     app.post('/recipes', (req, res) => {
//   res.send('Creating a new recipe...');
// });
// app.get('/recipes', (req, res) => {
//   res.send('Viewing all recipes...');
// });
// app.get('/recipes/:id', (req, res) => {
//   const recipeId = req.params.id;
//   res.send(`Viewing recipe with ID: ${recipeId}`);
// });

    
});


// Name: MyRecipeBook	
// name: string	Name of the recipe
// Ingredients:Array of strings	List of ingredients
const recipes = require('./recipe-app/models/recipe');

app.get('/pancakes', (req, res) => {
    res.render('index', { recipe: recipes[0] });
     
})
// Instructions: string	Cooking instructions
// Servings:number	How many people it will serve
// Date Created: number	Will show when the recipe was added
// This project will store all recipes	Routes to be used: create, view, update, and delete recipes in the app


// users routes to set up 
// users can view recipes on site 

console.log ("Hello and welcome to the Recipe Site")
// users can add a recipe name 
app.post('/recipe', (req, res) => {
    res.send('creating new recipe name');

})
// users can view recipes

app.get('/recipes', async (req,res) => {
    const recipes = await recipe.find ();
    res.render('recipes/index', {recipes});
});
// users can add recipe ingredients 
// users can add recipe instructions
// users can add difficultly of recipe
// users can add time needed for prep and cooking 
// users can add amount of people recipe will Serve
app.get('/recipes/new', (req, res) => {
    res.render('recipes/new');
});
// users can create new recipe
app.post('/recipes', async (req, res) => {
    const recipe = new Recipe(register.body.recipe);
     })
// user can share recipe
app.get('/recipes/:id', async (req, res) => {
    const recipe = Recipe.findById(req.params.id);
    res.render('recipe/show');
})
// users can go on and edit recipes
app.get('/recipes/edit, async(req, res) => {
    const recipe = Recipe.findById(req.params.id);
    res.render('recipes/edit');
});
// users can share recipes

app.put('/recipes/:id", async (req, res) => {
    Recipe.fidByIdAndUpdate(recipe.params.id);
    res.render('/recipes/${req.params.id}');
});

// users can delete recipes or parts of the recipe 
app.delete('/recipes/:id', async (req, res) => {
    Recipe.findByIdAndDelete(req.params.id);
    res.render('/recipes");

})
//system will automatically date when recipes were added







app.get('/', (req, res) => {
    res.render('index', { siteTitle: 'My Recipe Book', currentUser: 'guest' });

    });
app.listen(3000, () => {
    console.log('listening on port3000');

})