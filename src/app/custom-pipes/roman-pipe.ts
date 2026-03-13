import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'roman',
})
export class RomanPipe implements PipeTransform {

  // create a custom pipe(Roman) which takes a number as input and returns its equivalent roman value
  //  input :  4    8     9   
  //  output : IV  VIII   IX 

  transform(value: any, ...args: any[]) {
  
    let num = Number(value);

    const map_roman = [
      { value: 1000, symbol: 'M' },
      { value: 900, symbol: 'CM' },
      { value: 500, symbol: 'D' },
      { value: 400, symbol: 'CD' },
      { value: 100, symbol: 'C' },
      { value: 90, symbol: 'XC' },
      { value: 50, symbol: 'L' },
      { value: 40, symbol: 'XL' },
      { value: 10, symbol: 'X' },
      { value: 9, symbol: 'IX' },
      { value: 5, symbol: 'V' },
      { value: 4, symbol: 'IV' },
      { value: 1, symbol: 'I' }
    ];
  
    let roman_res = '';

    for (let i = 0; i < map_roman.length; i++) {
  
      while (num >= map_roman[i].value) {
        roman_res += map_roman[i].symbol;
        num = num - map_roman[i].value;
      }
  
    }

    return roman_res;
  }

}
