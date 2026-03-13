import { Component, inject } from '@angular/core';
import { Modal } from '../../../../../libs/shared/component/modal/modal';
import { ModalService } from '../../../../../libs/shared/service/modal/modal';

@Component({
  selector: 'enterprise-created-modal',
  imports: [Modal],
  templateUrl: './enterprise-created-modal.html',
  styleUrl: './enterprise-created-modal.css',
})
export class EnterpriseCreatedModal {
  modalService = inject(ModalService);
  // constructor(
  //   readonly modalService: ModalService
  // ) { }
}
