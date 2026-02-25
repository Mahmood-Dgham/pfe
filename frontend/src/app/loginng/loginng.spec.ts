import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Loginng } from './loginng';

describe('Loginng', () => {
  let component: Loginng;
  let fixture: ComponentFixture<Loginng>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Loginng]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Loginng);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
