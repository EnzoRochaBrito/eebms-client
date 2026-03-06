import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnterpriseCreatedModal } from './enterprise-created-modal';

describe('EnterpriseCreatedModal', () => {
  let component: EnterpriseCreatedModal;
  let fixture: ComponentFixture<EnterpriseCreatedModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnterpriseCreatedModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EnterpriseCreatedModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
