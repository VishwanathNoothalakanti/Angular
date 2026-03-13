import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'searchBox',
})
export class SearchBoxPipe implements PipeTransform {

  transform(employees: any[], searchText : String) {

return employees.filter(emp => emp.name.toLowerCase().includes(searchText.toLowerCase()));

}
}