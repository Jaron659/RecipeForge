import {
  Component,
  inject,
  OnInit,
  signal
} from '@angular/core';

import {
  FormArray,
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import { RecipeService }
  from '../../core/service/recipe-service';

import {
  CanDeactivateComponent
} from '../../core/guard/can-deactivate-guard';

import {
  WholeNumberValidator
} from '../../validators/whole-number-validator';

import {
  GreaterThanZeroValidator
} from '../../validators/greaterThanZero';

import { PipeTime }
  from '../../pipe/pipe-time-pipe';

import { Recipe }
  from '../../models/recipe.model';


@Component({

  selector: 'app-recipe-form',

  imports: [
    ReactiveFormsModule,
    PipeTime
  ],

  templateUrl: './recipe-form.html',

  styleUrl: './recipe-form.css'

})
export class RecipeForm
  implements OnInit, CanDeactivateComponent {


  private fb =
    inject(FormBuilder);


  private recipeService =
    inject(RecipeService);


  private router =
    inject(Router);


  private route =
    inject(ActivatedRoute);


  isEditMode =
    signal(false);


  recipeId: number | null = null;


  recipeForm = this.fb.group({

    recipeName: [
      '',
      [
        Validators.required,
        Validators.minLength(3)
      ]
    ],


    serving: [
      null as number | null,
      [
        Validators.required,
        WholeNumberValidator,
        Validators.min(1),
        Validators.max(20)
      ]
    ],


    cookTime: [
      null as number | null,
      [
        Validators.required,
        WholeNumberValidator,
        Validators.min(1),
        Validators.max(600)
      ]
    ],


    ingredients: this.fb.array([
      this.createIngredient()
    ]),


    steps: this.fb.array([
      this.createStep()
    ])

  });




  get ingredients(): FormArray {

    return this.recipeForm.get(
      'ingredients'
    ) as FormArray;

  }




  get steps(): FormArray {

    return this.recipeForm.get(
      'steps'
    ) as FormArray;

  }




  ngOnInit(): void {

    const id =
      this.route.snapshot.paramMap.get('id');


    if (id) {

      this.recipeId =
        Number(id);

      this.isEditMode.set(true);

      this.loadRecipe(
        this.recipeId
      );

    }

  }


  createIngredient() {

    return this.fb.group({

      ingredientName: [
        '',
        [
          Validators.required,
          Validators.minLength(2)
        ]
      ],


      quantity: [
        null as number | null,
        [
          Validators.required,
          GreaterThanZeroValidator
        ]
      ],


      unit: [
        '',
        Validators.required
      ]

    });

  }




  createStep() {

    return this.fb.control(

      '',

      [
        Validators.required,
        Validators.minLength(5)
      ]

    );

  }




  addIngredient() {

    this.ingredients.push(
      this.createIngredient()
    );

  }




  removeIngredient(
    index: number
  ) {

    if (
      this.ingredients.length > 1
    ) {

      this.ingredients.removeAt(
        index
      );

    }

  }



  addStep() {

    this.steps.push(
      this.createStep()
    );

  }


  removeStep(
    index: number
  ) {

    if (
      this.steps.length > 1
    ) {

      this.steps.removeAt(
        index
      );

    }

  }




  loadRecipe(id: number) {

    const recipe =
      this.recipeService
        .getRecipeById(id);


    if (!recipe) {

      return;

    }


    

    this.recipeForm.patchValue({

      recipeName:
        recipe.recipeName,

      serving:
        recipe.serving,

      cookTime:
        recipe.cookTime

    });


    

    this.ingredients.clear();


    

    recipe.ingredients.forEach(
      ingredient => {

        this.ingredients.push(

          this.fb.group({

            ingredientName: [

              ingredient.ingredientName,

              [
                Validators.required,
                Validators.minLength(2)
              ]

            ],


            quantity: [

              ingredient.quantity,

              [
                Validators.required,
                GreaterThanZeroValidator
              ]

            ],


            unit: [

              ingredient.unit,

              Validators.required

            ]

          })

        );

      }
    );


    

    this.steps.clear();


    

    recipe.steps.forEach(
      step => {

        this.steps.push(

          this.fb.control(

            step,

            [
              Validators.required,
              Validators.minLength(5)
            ]

          )

        );

      }
    );


    this.recipeForm.markAsPristine();

  }




  save() {

    

    if (
      this.recipeForm.invalid
    ) {

      this.recipeForm.markAllAsTouched();

      return;

    }


    const value =
      this.recipeForm.getRawValue();


  

    const recipe: Recipe = {

      id: this.recipeId ?? Date.now(),


      recipeName:
        value.recipeName!,


      serving:
        value.serving!,


      cookTime:
        value.cookTime!,


      ingredients:
        value.ingredients.map(
          ingredient => ({

            ingredientName:
              ingredient.ingredientName!,


            quantity:
              ingredient.quantity!,


            unit:
              ingredient.unit!

          })
        ),


      steps:
        value.steps.map(
      step => step!
    )

    };


    if (
      this.isEditMode() &&
      this.recipeId !== null
    ) {

      this.recipeService
        .updateRecipe(recipe);

    } else {

      this.recipeService
        .addRecipe(recipe);

    }


    

    this.recipeForm.markAsPristine();


    

    this.router.navigate([
      '/dashboard/recipes'
    ]);

  }


  

  cancel() {

    this.router.navigate([
      '/dashboard/recipes'
    ]);

  }


  

  canDeactivate():
    boolean |
    Promise<boolean> {


    if (
      this.recipeForm.dirty
    ) {

      return confirm(
        'Are You Sure Want To Leave Without Saving?'
      );

    }


    return true;

  }

}