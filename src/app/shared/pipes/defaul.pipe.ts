import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'defaul'
})
export class DefaulPipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
