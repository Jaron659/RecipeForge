import { Directive,ElementRef,Input } from '@angular/core';
@Directive({ selector: '[appDirectiveTime]', standalone: true })
export class DirectiveTime {

  constructor( private element: ElementRef ) {}


  @Input()
  set appDirectiveTime( cookTime: number ) {

    this.element.nativeElement.style.color = 'orangered';

    this.element.nativeElement.style.fontWeight = 'bold';

  }

}