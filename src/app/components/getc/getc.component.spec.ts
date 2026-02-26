import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetcComponent } from './getc.component';

describe('GetcComponent', () => {
  let component: GetcComponent;
  let fixture: ComponentFixture<GetcComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GetcComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetcComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
