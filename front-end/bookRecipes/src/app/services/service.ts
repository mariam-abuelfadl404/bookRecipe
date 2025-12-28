import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Recipe {
  _id?: string;
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  prepTime: number;
  cookTime: number;
  servings: number;
  category: string;
  difficulty: string;
  isFavorite?: boolean;
  imageUrl?: string;
  createdAt?: Date;
}

export interface ApiResponse {
  success: boolean;
  data?: Recipe | Recipe[];
  count?: number;
  message?: string;
}

export interface RecipeFilters {
  search?: string;
  category?: string;
  difficulty?: string;
  favorites?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class RecipeService {
  private apiUrl = 'http://localhost:3000/api/recipes';

  constructor(private http: HttpClient) { }

  getAllRecipes(filters?: RecipeFilters): Observable<ApiResponse> {
    let params = new HttpParams();

    if (filters) {
      if (filters.search) params = params.set('search', filters.search);
      if (filters.category) params = params.set('category', filters.category);
      if (filters.difficulty) params = params.set('difficulty', filters.difficulty);
      if (filters.favorites) params = params.set('favorites', 'true');
    }

    return this.http.get<ApiResponse>(this.apiUrl, { params });
  }

  getRecipeById(id: string): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(`${this.apiUrl}/${id}`);
  }

  createRecipe(recipe: Recipe): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(this.apiUrl, recipe);
  }

  toggleFavorite(id: string): Observable<ApiResponse> {
    return this.http.patch<ApiResponse>(`${this.apiUrl}/${id}/favorite`, {});
  }

  getStats(): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(`${this.apiUrl}/stats`);
  }
}
