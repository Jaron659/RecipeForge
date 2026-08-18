import {
  AbstractControl,
  ValidationErrors
} from '@angular/forms';


export function GreaterThanZeroValidator(
  control: AbstractControl
): ValidationErrors | null {

  const value = Number(control.value);


  if (value === null ||value <= 0 ) {

    return {
      GreaterThanZeroValidator: true
    };

  }


  return null;

}