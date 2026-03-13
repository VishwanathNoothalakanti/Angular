import { HttpInterceptorFn } from '@angular/common/http';
import Snackbar from 'awesome-snackbar';
import { error } from 'console';
import { catchError } from 'rxjs';

// export const errorInterceptor: HttpInterceptorFn = (req, next) => {
//   return next(req).pipe(catchError((error) => {
//     new Snackbar
//   }))
// };
