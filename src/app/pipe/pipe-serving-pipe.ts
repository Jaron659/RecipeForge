import {
  Pipe,
  PipeTransform
} from '@angular/core';


@Pipe({
  name: 'pipeServing',
  standalone: true
})
export class PipeServing
  implements PipeTransform {

  transform(serving: number): string {

    if (serving === 1) {

      return '1 serving';

    }

    return `${serving} servings`;

  }

}