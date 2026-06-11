import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'uppercaseNombre',
})
export class UppercaseNombrePipe implements PipeTransform {
  transform(value: string): string {
    return value.toUpperCase();
  }
}
