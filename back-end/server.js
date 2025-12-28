require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const connectDB = require('./config/database.config');
const recipeRoutes = require('./routes/recipe.route');
const { errorHandler, notFound } = require('./middleware/errorHandler.middleware');

// Initialize express app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to Recipe Book API',
    version: '1.0.0',
    endpoints: {
      recipes: '/api/recipes',
      stats: '/api/recipes/stats'
    }
  });
});

app.use('/api/recipes', recipeRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📚 Recipe Book API is ready!`);
});