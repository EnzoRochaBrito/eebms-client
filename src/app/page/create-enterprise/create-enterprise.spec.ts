import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEnterprise } from './create-enterprise';

describe('CreateEnterprise', () => {
  let component: CreateEnterprise;
  let fixture: ComponentFixture<CreateEnterprise>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateEnterprise]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateEnterprise);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
