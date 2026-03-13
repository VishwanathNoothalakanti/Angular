import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MathService {
 
  average(numbers: number[]): number {
    if (!numbers || numbers.length === 0) return 0;

    const sum = numbers.reduce((acc, val) => acc + val, 0);
    return sum / numbers.length;
  }

  // 2️⃣ Percentage
  percentage(part: number, total: number): number {
    if (total === 0) return 0;
    return (part / total) * 100;
  }

  // 3️⃣ Round to decimal places
  round(value: number, decimals: number): number {
    return Number(value.toFixed(decimals));
  }

  
}
