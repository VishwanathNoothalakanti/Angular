import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'age',
})
export class AgePipe implements PipeTransform {

  // 3. create a custom pipe called 'age' which takes a date as input and returns the age in years.
  //  input : 04-06-2020
  //  output : 5 years old

  transform(value: any, ...args: any[]) {
    let date = new Date(value);
    console.log(date);

    let currentDate = new Date();

    let result = currentDate.getFullYear()- date.getFullYear();

    return result;
  }

}
