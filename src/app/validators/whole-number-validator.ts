import {
  AbstractControl,
  ValidationErrors
} from '@angular/forms';


export function WholeNumberValidator(
  control: AbstractControl
): ValidationErrors | null {

  const value = control.value;


  if (
    value === null ||
    value === ''
  ) {

    return null;

  }


  if (
    !Number.isInteger(Number(value))
  ) {

    return {
      WholeNumberValidator: true
    };

  }


  return null;

}