import { CanActivateFn } from '@angular/router';

export const trainerGuard: CanActivateFn = (route, state) => {
  //let user type = sessionStorage.getItem('user')
  
  const userRole = 'trainer';

  if(false) {
    return true;
  } else {
    alert('Not allowed')
  return false;
  }
};
