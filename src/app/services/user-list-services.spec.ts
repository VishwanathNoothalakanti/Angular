import { TestBed } from '@angular/core/testing';

import { UserListServices } from './user-list-services';

describe('UserListServices', () => {
  let service: UserListServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserListServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
