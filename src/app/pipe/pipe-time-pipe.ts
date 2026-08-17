import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'pipeTime',
})
export class PipeTime implements PipeTransform {
  transform(cookTime:number):string{
    const hour = Math.floor(cookTime/60);
    const min = cookTime%60;
    if(hour > 0 && min > 0){
      return `${hour}hr ${min}min`;
    }
    if(hour > 0){
      return `${hour}hr`
    }
    return `${min}min`
  }
}
