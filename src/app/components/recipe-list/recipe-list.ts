import { Component,inject,signal } from '@angular/core';

import { RouterLink } from '@angular/router';

import { RecipeService } from '../../core/service/recipe-service';

import { PipeTime } from '../../pipe/pipe-time-pipe';

import { DirectiveTime } from '../../directives/directive-time';
@Component({

  selector: 'app-recipe-list',
  imports: [
    RouterLink,
    PipeTime,
    DirectiveTime
  ],
  templateUrl: './recipe-list.html',
  styleUrl: './recipe-list.css'

})
export class RecipeList {

  private recipesService = inject(RecipeService);

  recipes = this.recipesService.getRecipes();
 
  filteredRecipes = signal(this.recipes());

  searchText = signal('');

  search(event: Event) {

    const value = ( event.target as HTMLInputElement ).value.toLowerCase().trim();

    this.searchText.set(value);

    const result = this.recipes().filter(recipe =>

        recipe.recipeName.toLowerCase().includes(value)

      );

    this.filteredRecipes.set(result);

  }

  deleteRecipe(id: number) {

    const result = confirm( 'Are You Sure Want To Delete?' );

    if (result) {

      this.recipesService.deleteRecipe(id);
   
      const value = this.searchText().toLowerCase().trim();

      const result =
        this.recipes().filter(recipe =>

          recipe.recipeName.toLowerCase().includes(value)

        );

      this.filteredRecipes.set(result);

    }

  }

}