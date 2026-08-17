import { Component, inject, OnInit, signal } from '@angular/core';
import { ReactiveFormsModule,FormBuilder, Validators } from '@angular/forms';
import { RecipeService } from '../../core/service/recipe-service';
import { ActivatedRoute,Router, RouterLink } from '@angular/router';
import { CanDeactivateComponent } from '../../core/guard/can-deactivate-guard';
import { WholeNumberValidator } from '../../validators/whole-number-validator';
@Component({
  selector: 'app-recipe-form',
  imports: [ReactiveFormsModule],
  templateUrl: './recipe-form.html',
  styleUrl: './recipe-form.css',
})
export class RecipeForm implements OnInit,CanDeactivateComponent{
  private fb = inject(FormBuilder)
  private recipeService = inject(RecipeService)
  private router = inject(Router)
  private route = inject(ActivatedRoute)
  isEditMode=signal(false);

  recipeForm = this.fb.nonNullable.group({
    recipeName:[
      '',
      Validators.required,
      Validators.minLength(3)
    ],
    servings:[
      '',
      Validators.required,
      WholeNumberValidator,
    ],
    cookTime:[
      '',
      Validators.required,
      WholeNumberValidator
    ],


  });
  ngOnInit(): void {
    
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.isEditMode.set(true);
    if(id){
      const recipe = this.recipeService.getRecipeById(id);


    }
    if(this.recipe){
      this.recipeForm.patchValue(this.recipe);
    }
    

  }

  save(){
    const recipes = this.recipeService.getRecipes();



  }

canDeactivate(): boolean | Promise<boolean> {
  
    if(this.recipeForm.dirty){

      return confirm('Are You Sure Want To Leave Without Saving ?');
    
    }

    return true;
  
  }

}
