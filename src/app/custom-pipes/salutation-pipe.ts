import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'salutation',
})
export class SalutationPipe implements PipeTransform {

  transform(value: any, ...args: any[]){

    if(value === 'Male') {
      return 'mr.'
    } else {
      return 'miss.'
    }
  }

}
