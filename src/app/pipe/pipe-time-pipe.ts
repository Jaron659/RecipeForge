import {
  Pipe,
  PipeTransform
} from '@angular/core';


@Pipe({
  name: 'pipeTime',
  standalone: true
})
export class PipeTime
  implements PipeTransform {

  transform(cookTime: number): string {
    if(cookTime === null){
      return '';
    }

    const hour =
      Math.floor(cookTime / 60);

    const min =
      cookTime % 60;


    if (
      hour > 0 &&
      min > 0
    ) {

      return `${hour} hr ${min} min`;

    }


    if (hour > 0) {

      return `${hour} hr`;

    }


    return `${min} min`;

  }

}