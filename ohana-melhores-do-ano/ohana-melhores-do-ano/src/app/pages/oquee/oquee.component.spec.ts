import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OqueeComponent } from './oquee.component';

describe('OqueeComponent', () => {
  let component: OqueeComponent;
  let fixture: ComponentFixture<OqueeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OqueeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OqueeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
