import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserDetails1 } from './user-details1';

describe('UserDetails1', () => {
  let component: UserDetails1;
  let fixture: ComponentFixture<UserDetails1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserDetails1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserDetails1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
