import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Arraytodos } from './arraytodos';

describe('Arraytodos', () => {
  let component: Arraytodos;
  let fixture: ComponentFixture<Arraytodos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Arraytodos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Arraytodos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
