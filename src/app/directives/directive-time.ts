import { Directive, ElementRef, Input } from '@angular/core';

@Directive({
  selector: '[appDirectiveTime]',
})
export class DirectiveTime {
  constructor(private element:ElementRef){}

  @Input() set appTime(cookTime:string){

    this.element.nativeElement.style.color="orange"

  }

}
