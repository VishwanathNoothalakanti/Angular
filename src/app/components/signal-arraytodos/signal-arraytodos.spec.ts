import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignalArraytodos } from './signal-arraytodos';

describe('SignalArraytodos', () => {
  let component: SignalArraytodos;
  let fixture: ComponentFixture<SignalArraytodos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalArraytodos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignalArraytodos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
