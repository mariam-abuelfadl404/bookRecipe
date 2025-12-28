import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RecipeService, Recipe } from './services/service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  providers: [RecipeService]
})
export class App implements OnInit {
  // View states
  currentView: 'list' | 'add' | 'detail' = 'list';

  // Recipe data
  recipes: Recipe[] = [];
  selectedRecipe: Recipe | null = null;

  // New recipe form
  newRecipe: Recipe = this.getEmptyRecipe();

  // Form helpers
  currentIngredient: string = '';
  currentInstruction: string = '';

  // Filters
  searchQuery: string = '';
  selectedCategory: string = '';
  selectedDifficulty: string = '';
  showFavoritesOnly: boolean = false;

  // UI state
  loading: boolean = false;
  error: string = '';
  success: string = '';

  // Constants
  categories: string[] = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snacks', 'Beverages'];
  difficulties: string[] = ['Easy', 'Medium', 'Hard'];

  constructor(private recipeService: RecipeService) {}

  ngOnInit(): void {
    this.loadRecipes();
  }

  getEmptyRecipe(): Recipe {
    return {
      title: '',
      description: '',
      ingredients: [],
      instructions: [],
      prepTime: 15,
      cookTime: 30,
      servings: 4,
      category: 'Dinner',
      difficulty: 'Medium',
      imageUrl: ''
    };
  }

  loadRecipes(): void {
    this.loading = true;
    this.error = '';

    const filters = {
      search: this.searchQuery,
      category: this.selectedCategory,
      difficulty: this.selectedDifficulty,
      favorites: this.showFavoritesOnly
    };

    this.recipeService.getAllRecipes(filters).subscribe({
      next: (response) => {
        if (response.success && Array.isArray(response.data)) {
          this.recipes = response.data;
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load recipes';
        this.loading = false;
        console.error('Error:', err);
      }
    });
  }

  viewRecipeDetail(recipe: Recipe): void {
    this.selectedRecipe = recipe;
    this.currentView = 'detail';
  }

  showAddRecipeForm(): void {
    this.currentView = 'add';
    this.newRecipe = this.getEmptyRecipe();
  }

  showRecipeList(): void {
    this.currentView = 'list';
    this.selectedRecipe = null;
    this.clearMessages();
  }

  addIngredient(): void {
    if (this.currentIngredient.trim()) {
      this.newRecipe.ingredients.push(this.currentIngredient.trim());
      this.currentIngredient = '';
    }
  }

  removeIngredient(index: number): void {
    this.newRecipe.ingredients.splice(index, 1);
  }

  addInstruction(): void {
    if (this.currentInstruction.trim()) {
      this.newRecipe.instructions.push(this.currentInstruction.trim());
      this.currentInstruction = '';
    }
  }

  removeInstruction(index: number): void {
    this.newRecipe.instructions.splice(index, 1);
  }

  submitRecipe(): void {
    if (!this.validateRecipe()) {
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = '';

    this.recipeService.createRecipe(this.newRecipe).subscribe({
      next: (response) => {
        if (response.success) {
          this.success = 'Recipe added successfully!';
          setTimeout(() => {
            this.showRecipeList();
            this.loadRecipes();
          }, 1500);
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to add recipe. Please try again.';
        this.loading = false;
        console.error('Error:', err);
      }
    });
  }

  validateRecipe(): boolean {
    if (!this.newRecipe.title.trim()) {
      this.error = 'Recipe title is required';
      return false;
    }
    if (!this.newRecipe.description.trim()) {
      this.error = 'Recipe description is required';
      return false;
    }
    if (this.newRecipe.ingredients.length === 0) {
      this.error = 'Add at least one ingredient';
      return false;
    }
    if (this.newRecipe.instructions.length === 0) {
      this.error = 'Add at least one instruction step';
      return false;
    }
    return true;
  }

  toggleFavorite(recipe: Recipe, event: Event): void {
    event.stopPropagation();

    if (!recipe._id) return;

    this.recipeService.toggleFavorite(recipe._id).subscribe({
      next: (response) => {
        if (response.success) {
          recipe.isFavorite = !recipe.isFavorite;
        }
      },
      error: (err) => {
        console.error('Error toggling favorite:', err);
      }
    });
  }

  applyFilters(): void {
    this.loadRecipes();
  }

  clearFilters(): void {
    this.searchQuery = '';
    this.selectedCategory = '';
    this.selectedDifficulty = '';
    this.showFavoritesOnly = false;
    this.loadRecipes();
  }

  clearMessages(): void {
    this.error = '';
    this.success = '';
  }

  getTotalTime(recipe: Recipe): number {
    return recipe.prepTime + recipe.cookTime;
  }
}
