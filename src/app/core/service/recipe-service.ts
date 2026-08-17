import { Injectable, signal } from '@angular/core';
import { Recipe } from '../../models/recipe.model';

@Injectable({
  providedIn: 'root'
})
export class RecipeService {
    private recipes = signal<Recipe[]>([
    
    {
        id:1,
        recipeName:"Chettinadu Pepper Chicken",
        serving:4,
        cookTime:95,
        ingredients:[{
            ingredientName:"Chicken",
            quantity:750,
            unit:"g"
        },
        {
         ingredientName:"Black Pepper",
         quantity:2,
         unit:"tbsp"  
        },
        {
          ingredientName:"White Pepper",
          quantity:2,
          unit:"tsp"    
        }
        ],
        steps:[
            'Marinate The Chicken With Turmeric and Salt',
            'Roast and Grind The Peppercorns'
        ]
    },
    {
        id:2,
        recipeName:"Tomato Rasam",
        serving:9,
        cookTime:35,
        ingredients:[{
            ingredientName:"Tomato",
            quantity:750,
            unit:"g"
        },
        {
         ingredientName:"Curry Leave",
         quantity:2,
         unit:"g"  
        },
        {
          ingredientName:"Coriander",
          quantity:5,
          unit:"tsp"    
        }
        ],
        steps:[
            'Marinate The Tomato With Water and Salt',
            'Roast and Grind The Peppercorns'
        ]
    },
    {
        id:3,
        recipeName:"Kothu Parotta",
        serving:4,
        cookTime:95,
        ingredients:[{
            ingredientName:"Parotta",
            quantity:750,
            unit:"g"
        },
        {
         ingredientName:"Salna",
         quantity:2,
         unit:"tbsp"  
        },
        {
          ingredientName:"Gravy",
          quantity:2,
          unit:"tsp"    
        }
        ],
        steps:[
            'Marinate The Chicken With Turmeric and Salt',
            'Roast and Grind The Peppercorns'
        ]
    },
    ]);

    getRecipes() {

        return this.recipes;
  
    }

    getRecipeById(id: number) {

        return this.recipes().find(
        recipe => recipe.id === id
        );
    
    }



    addRecipe(recipe: Recipe) {

        this.recipes.update(list => [
        ...list,
        recipe
        ]);
    }

    updateRecipe(recipe: Recipe) {

        this.recipes.update(list =>
        list.map(item =>
            item.id === recipe.id
            ? recipe
            : item
        )
        );

    }

    deleteRecipe(id: number) {

        this.recipes.update(list =>
        list.filter(recipe => recipe.id !== id)
        );

        
    }
}
