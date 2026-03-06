import { Component } from '@angular/core';
import { Modal } from '../../../../component/modal/modal';
import { ModalService } from '../../../../service/modal/modal';

@Component({
  selector: 'enterprise-created-modal',
  imports: [Modal],
  templateUrl: './enterprise-created-modal.html',
  styleUrl: './enterprise-created-modal.css',
})
export class EnterpriseCreatedModal {
  constructor(
    readonly modalService: ModalService
  ) { }
}
