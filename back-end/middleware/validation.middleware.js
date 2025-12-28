// Middleware to validate recipe data
exports.validateRecipeData = (req, res, next) => {
  const { title, description, ingredients, instructions, prepTime, cookTime, servings, category, difficulty } = req.body;
  
  // Check required fields
  if (!title || title.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Recipe title is required'
    });
  }
  
  if (!description || description.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Recipe description is required'
    });
  }
  
  // Validate ingredients
  if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'At least one ingredient is required'
    });
  }
  
  // Validate instructions
  if (!instructions || !Array.isArray(instructions) || instructions.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'At least one instruction step is required'
    });
  }
  
  // Validate numeric fields
  if (!prepTime || prepTime < 1) {
    return res.status(400).json({
      success: false,
      message: 'Valid preparation time is required (minimum 1 minute)'
    });
  }
  
  if (!cookTime || cookTime < 1) {
    return res.status(400).json({
      success: false,
      message: 'Valid cooking time is required (minimum 1 minute)'
    });
  }
  
  if (!servings || servings < 1) {
    return res.status(400).json({
      success: false,
      message: 'Valid number of servings is required (minimum 1)'
    });
  }
  
  // Validate category
  const validCategories = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snacks', 'Beverages'];
  if (category && !validCategories.includes(category)) {
    return res.status(400).json({
      success: false,
      message: `Invalid category. Must be one of: ${validCategories.join(', ')}`
    });
  }
  
  // Validate difficulty
  const validDifficulties = ['Easy', 'Medium', 'Hard'];
  if (difficulty && !validDifficulties.includes(difficulty)) {
    return res.status(400).json({
      success: false,
      message: `Invalid difficulty. Must be one of: ${validDifficulties.join(', ')}`
    });
  }
  
  next();
};