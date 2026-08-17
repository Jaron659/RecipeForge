import { Component, inject, OnInit, signal } from '@angular/core';
import { RecipeService } from '../../core/service/recipe-service';
import { Recipe } from '../../models/recipe.model';
import { RouterLink } from "@angular/router";
import { PipeTime } from '../../pipe/pipe-time-pipe';
import { DirectiveTime } from '../../directives/directive-time';

@Component({

  selector: 'app-recipe-list',
  imports: [RouterLink,PipeTime,DirectiveTime],
  templateUrl: './recipe-list.html',
  styleUrl: './recipe-list.css',

})
export class RecipeList implements OnInit {

  private recipesService = inject(RecipeService);
  recipes = signal<Recipe[]>([]);
  
  ngOnInit(): void {
      const result = this.recipesService.getRecipes();
      this.recipes.set(result);
  }
  search(){


  }
  deleteRecipe(id:number){

    const result = confirm('Are You Sure Want To Delete ?');
    
    if(result){
        this.recipesService.deleteRecipe(id);
    }

    return true;
  }

}
