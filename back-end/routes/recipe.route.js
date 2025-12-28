const express = require('express');
const router = express.Router();
const recipeController = require('../controllers/recipe.controller');
const { validateRecipeData } = require('../middleware/validation.middleware');

// GET /api/recipes - Get all recipes (with optional filters)
router.get('/', recipeController.getAllRecipes);

// GET /api/recipes/stats - Get recipe statistics
router.get('/stats', recipeController.getStats);

// GET /api/recipes/:id - Get single recipe by ID
router.get('/:id', recipeController.getRecipeById);

// POST /api/recipes - Create a new recipe
router.post('/', validateRecipeData, recipeController.createRecipe);

// PATCH /api/recipes/:id/favorite - Toggle favorite status
router.patch('/:id/favorite', recipeController.toggleFavorite);

module.exports = router;