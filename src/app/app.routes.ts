import { Routes } from '@angular/router';

import {
  Dashboard
} from './components/dashboard/dashboard';

import {
  RecipeList
} from './components/recipe-list/recipe-list';

import {
  RecipeForm
} from './components/recipe-form/recipe-form';

import {
  canDeactivateGuard
} from './core/guard/can-deactivate-guard';


export const routes: Routes = [

  {
    path: 'dashboard',

    component: Dashboard,

    children: [

      {
        path: '',

        redirectTo: 'recipes',

        pathMatch: 'full'
      },


      {
        path: 'recipes',

        component: RecipeList
      },


      {
        path: 'recipes/add',

        component: RecipeForm,

        canDeactivate: [
          canDeactivateGuard
        ]
      },


      {
        path: 'recipes/edit/:id',

        component: RecipeForm,

        canDeactivate: [
          canDeactivateGuard
        ]
      }

    ]

  },


  {
    path: '',

    redirectTo: 'dashboard',

    pathMatch: 'full'
  },


  {
    path: '**',

    redirectTo: 'dashboard'
  }

];